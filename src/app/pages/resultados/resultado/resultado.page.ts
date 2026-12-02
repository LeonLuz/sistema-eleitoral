import { Component, OnInit, inject, input, signal } from '@angular/core';
import { IonChip, IonContent, IonIcon, IonLabel, IonText } from '@ionic/angular';
import { forkJoin } from 'rxjs';

import { Eleicao, ResultadoFinalCargo } from '../../../core/models/models';
import { EleicaoService } from '../../../core/services/eleicao.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { mensagemErro } from '../../../core/utils/mensagem-erro';
import { ApuracaoCargoComponent } from '../../../shared/components/apuracao-cargo/apuracao-cargo.component';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { EleicaoItemComponent } from '../../../shared/components/eleicao-item/eleicao-item.component';
import { EstadoVazioComponent } from '../../../shared/components/estado-vazio/estado-vazio.component';

@Component({
  selector: 'app-resultado',
  templateUrl: 'resultado.page.html',
  imports: [
    IonContent,
    IonChip,
    IonIcon,
    IonLabel,
    IonText,
    CabecalhoComponent,
    EleicaoItemComponent,
    ApuracaoCargoComponent,
    EstadoVazioComponent,
  ],
})
export class ResultadoPage implements OnInit {
  private readonly votacaoService = inject(VotacaoService);
  private readonly eleicaoService = inject(EleicaoService);

  readonly id = input.required<string>();

  readonly eleicao = signal<Eleicao | null>(null);
  readonly resultado = signal<ResultadoFinalCargo[]>([]);
  readonly erro = signal<string | null>(null);
  readonly carregado = signal(false);

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    const idEleicao = Number(this.id());
    this.erro.set(null);
    forkJoin({
      eleicao: this.eleicaoService.buscar(idEleicao),
      resultado: this.votacaoService.resultadoFinal(idEleicao),
    }).subscribe({
      next: ({ eleicao, resultado }) => {
        this.eleicao.set(eleicao);
        this.resultado.set(resultado.filter((cargo) => cargo.candidatos.length > 0));
        this.carregado.set(true);
      },
      error: (erro) => {
        this.erro.set(mensagemErro(erro));
        this.carregado.set(true);
      },
    });
  }

  nomesEmpatados(cargo: ResultadoFinalCargo): string {
    return cargo.empatados.map((c) => c.nomeCandidato).join(', ');
  }
}
