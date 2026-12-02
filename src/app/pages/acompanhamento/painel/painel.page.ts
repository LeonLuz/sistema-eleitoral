import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonIcon, IonItem, IonLabel, IonNote, IonRefresher, IonRefresherContent } from '@ionic/angular';
import { finalize } from 'rxjs';

import { ApuracaoCargo, Eleicao } from '../../../core/models/models';
import { EleicaoService } from '../../../core/services/eleicao.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { mensagemErro } from '../../../core/utils/mensagem-erro';
import { completarRefresher } from '../../../core/utils/refresher';
import { ApuracaoCargoComponent } from '../../../shared/components/apuracao-cargo/apuracao-cargo.component';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { EleicaoItemComponent } from '../../../shared/components/eleicao-item/eleicao-item.component';
import { EstadoVazioComponent } from '../../../shared/components/estado-vazio/estado-vazio.component';

const INTERVALO_ATUALIZACAO = 5000;

@Component({
  selector: 'app-painel',
  templateUrl: 'painel.page.html',
  imports: [
    IonContent,
    IonRefresher,
    IonRefresherContent,
    IonItem,
    IonLabel,
    IonNote,
    IonIcon,
    CabecalhoComponent,
    EleicaoItemComponent,
    ApuracaoCargoComponent,
    EstadoVazioComponent,
  ],
})
export class PainelPage implements OnDestroy {
  private readonly votacaoService = inject(VotacaoService);
  private readonly eleicaoService = inject(EleicaoService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly eleicao = signal<Eleicao | null>(null);
  readonly apuracao = signal<ApuracaoCargo[]>([]);
  readonly atualizadoEm = signal<Date | null>(null);
  readonly erro = signal<string | null>(null);
  readonly encerrada = signal(false);

  private temporizador: ReturnType<typeof setInterval> | null = null;

  ionViewDidEnter(): void {
    this.eleicaoService.buscar(Number(this.id())).subscribe({
      next: (eleicao) => this.eleicao.set(eleicao),
      error: (erro) => this.erro.set(mensagemErro(erro)),
    });
    this.atualizar();
    this.temporizador = setInterval(() => this.atualizar(), INTERVALO_ATUALIZACAO);
  }

  ionViewWillLeave(): void {
    this.parar();
  }

  ngOnDestroy(): void {
    this.parar();
  }

  atualizar(evento?: Event): void {
    this.votacaoService
      .acompanhar(Number(this.id()))
      .pipe(finalize(() => completarRefresher(evento)))
      .subscribe({
        next: (apuracao) => {
          this.apuracao.set(apuracao.filter((cargo) => cargo.candidatos.length > 0));
          this.atualizadoEm.set(new Date());
          this.erro.set(null);
        },
        error: (erro: unknown) => {
          this.parar();
          this.erro.set(mensagemErro(erro));
          this.encerrada.set(erro instanceof HttpErrorResponse && mensagemErro(erro).includes('encerrada'));
        },
      });
  }

  verResultado(): void {
    this.router.navigate(['/resultados', this.id()]);
  }

  horaAtualizacao(): string {
    return this.atualizadoEm()?.toLocaleTimeString('pt-BR') ?? '';
  }

  private parar(): void {
    if (this.temporizador) {
      clearInterval(this.temporizador);
      this.temporizador = null;
    }
  }
}
