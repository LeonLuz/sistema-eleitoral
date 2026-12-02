import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
  IonChip,
  IonContent,
  IonIcon,
  IonItem,
  IonLabel,
  IonRadio,
  IonRadioGroup,
  IonText,
} from '@ionic/angular';
import { forkJoin, map, switchMap } from 'rxjs';

import { Candidato, Cargo, Eleicao } from '../../../core/models/models';
import { CandidatoService } from '../../../core/services/candidato.service';
import { CargoService } from '../../../core/services/cargo.service';
import { EleicaoService } from '../../../core/services/eleicao.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { VotacaoService } from '../../../core/services/votacao.service';
import { mensagemErro } from '../../../core/utils/mensagem-erro';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { EleicaoItemComponent } from '../../../shared/components/eleicao-item/eleicao-item.component';
import { EstadoVazioComponent } from '../../../shared/components/estado-vazio/estado-vazio.component';

interface CedulaCargo {
  cargo: Cargo;
  candidatos: Candidato[];
}

@Component({
  selector: 'app-votar',
  templateUrl: 'votar.page.html',
  imports: [
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonRadioGroup,
    IonRadio,
    IonItem,
    IonLabel,
    IonButton,
    IonChip,
    IonIcon,
    IonText,
    CabecalhoComponent,
    EleicaoItemComponent,
    EstadoVazioComponent,
  ],
})
export class VotarPage implements OnInit {
  private readonly eleicaoService = inject(EleicaoService);
  private readonly cargoService = inject(CargoService);
  private readonly candidatoService = inject(CandidatoService);
  private readonly votacaoService = inject(VotacaoService);
  private readonly feedback = inject(FeedbackService);

  readonly id = input.required<string>();

  readonly eleicao = signal<Eleicao | null>(null);
  readonly cedulas = signal<CedulaCargo[]>([]);
  readonly selecionados = signal<Record<number, number>>({});
  readonly votados = signal<Record<number, boolean>>({});
  readonly enviando = signal<number | null>(null);
  readonly erro = signal<string | null>(null);
  readonly carregado = signal(false);

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    const idEleicao = Number(this.id());
    this.erro.set(null);
    forkJoin({ eleicao: this.eleicaoService.buscar(idEleicao), cargos: this.cargoService.listar() })
      .pipe(
        switchMap(({ eleicao, cargos }) =>
          forkJoin(
            cargos.map((cargo) =>
              this.candidatoService
                .listarPorEleicaoECargo(idEleicao, cargo.id)
                .pipe(map((candidatos) => ({ cargo, candidatos }) as CedulaCargo)),
            ),
          ).pipe(map((cedulas) => ({ eleicao, cedulas }))),
        ),
      )
      .subscribe({
        next: ({ eleicao, cedulas }) => {
          this.eleicao.set(eleicao);
          this.cedulas.set(cedulas.filter((c) => c.candidatos.length > 0));
          this.carregado.set(true);
        },
        error: (erro) => {
          this.erro.set(mensagemErro(erro));
          this.carregado.set(true);
        },
      });
  }

  selecionar(idCargo: number, idCandidato: number): void {
    this.selecionados.update((atual) => ({ ...atual, [idCargo]: idCandidato }));
  }

  async votar(cedula: CedulaCargo): Promise<void> {
    const idCandidato = this.selecionados()[cedula.cargo.id];
    const candidato = cedula.candidatos.find((c) => c.idUsuario === idCandidato);
    const eleicao = this.eleicao();
    if (!candidato || !eleicao) {
      return;
    }
    const confirmado = await this.feedback.confirmar(
      'Confirmar voto',
      `${cedula.cargo.nome}: ${candidato.numeroEleitoral} · ${candidato.nome} (${candidato.partidoSigla}). O voto não poderá ser alterado.`,
      'Votar',
    );
    if (!confirmado) {
      return;
    }
    this.enviando.set(cedula.cargo.id);
    this.votacaoService
      .votar({ idEleicao: eleicao.id, idCargo: cedula.cargo.id, idCandidato: candidato.idUsuario })
      .subscribe({
        next: (confirmacao) => {
          this.enviando.set(null);
          this.marcarVotado(cedula.cargo.id);
          this.feedback.sucesso(`${confirmacao.mensagem} (${confirmacao.cargo})`);
        },
        error: (erro: unknown) => {
          this.enviando.set(null);
          if (erro instanceof HttpErrorResponse && erro.status === 409 && mensagemErro(erro).includes('já votou')) {
            this.marcarVotado(cedula.cargo.id);
            this.feedback.erro(erro, 'Voto já registrado');
            return;
          }
          this.feedback.erro(erro, 'Voto não registrado');
        },
      });
  }

  private marcarVotado(idCargo: number): void {
    this.votados.update((atual) => ({ ...atual, [idCargo]: true }));
  }
}
