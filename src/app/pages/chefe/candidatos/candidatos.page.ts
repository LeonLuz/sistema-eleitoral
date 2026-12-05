import { Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonItem,
  IonItemOption,
  IonItemOptions,
  IonItemSliding,
  IonLabel,
  IonList,
  IonSelect,
  IonSelectOption,
} from '@ionic/angular';
import { forkJoin } from 'rxjs';

import { Candidato, Cargo, Eleicao } from '../../../core/models/models';
import { CandidatoService } from '../../../core/services/candidato.service';
import { CargoService } from '../../../core/services/cargo.service';
import { EleicaoService } from '../../../core/services/eleicao.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { EstadoVazioComponent } from '../../../shared/components/estado-vazio/estado-vazio.component';

@Component({
  selector: 'app-candidatos',
  templateUrl: 'candidatos.page.html',
  imports: [
    IonContent,
    IonList,
    IonItem,
    IonItemSliding,
    IonItemOptions,
    IonItemOption,
    IonLabel,
    IonIcon,
    IonFab,
    IonFabButton,
    IonSelect,
    IonSelectOption,
    CabecalhoComponent,
    EstadoVazioComponent,
  ],
})
export class CandidatosPage {
  private readonly candidatoService = inject(CandidatoService);
  private readonly eleicaoService = inject(EleicaoService);
  private readonly cargoService = inject(CargoService);
  private readonly feedback = inject(FeedbackService);
  private readonly router = inject(Router);

  readonly eleicao = input<string>();

  readonly candidatos = signal<Candidato[]>([]);
  readonly eleicoes = signal<Eleicao[]>([]);
  readonly cargos = signal<Cargo[]>([]);
  readonly idEleicao = signal<number | null>(null);
  readonly idCargo = signal<number | null>(null);
  readonly carregado = signal(false);

  readonly nomeEleicao = computed(() => {
    const mapa = new Map(this.eleicoes().map((e) => [e.id, e.descricao]));
    return (id: number) => mapa.get(id) ?? `Eleição ${id}`;
  });

  readonly filtrados = computed(() => {
    const idEleicao = this.idEleicao();
    return idEleicao ? this.candidatos().filter((c) => c.idEleicao === idEleicao) : this.candidatos();
  });

  ionViewWillEnter(): void {
    const daRota = Number(this.eleicao());
    if (daRota) {
      this.idEleicao.set(daRota);
    }
    forkJoin({ eleicoes: this.eleicaoService.listar(), cargos: this.cargoService.listar() }).subscribe({
      next: ({ eleicoes, cargos }) => {
        this.eleicoes.set(eleicoes);
        this.cargos.set(cargos);
        this.carregarCandidatos();
      },
      error: (erro) => this.feedback.erro(erro, 'Erro ao carregar dados'),
    });
  }

  filtrarEleicao(valor: number | null): void {
    this.idEleicao.set(valor);
    this.carregarCandidatos();
  }

  filtrarCargo(valor: number | null): void {
    this.idCargo.set(valor);
    this.carregarCandidatos();
  }

  carregarCandidatos(): void {
    const idEleicao = this.idEleicao();
    const idCargo = this.idCargo();
    const requisicao =
      idEleicao && idCargo
        ? this.candidatoService.listarPorEleicaoECargo(idEleicao, idCargo)
        : this.candidatoService.listar();
    requisicao.subscribe({
      next: (candidatos) => {
        const nomeCargo = this.cargos().find((c) => c.id === idCargo)?.nome;
        this.candidatos.set(nomeCargo ? candidatos.filter((c) => c.cargoNome === nomeCargo) : candidatos);
        this.carregado.set(true);
      },
      error: (erro) => this.feedback.erro(erro, 'Erro ao carregar candidatos'),
    });
  }

  novo(): void {
    this.router.navigate(['/chefe/candidatos/novo']);
  }

  editar(candidato: Candidato): void {
    this.router.navigate(['/chefe/candidatos', candidato.idUsuario]);
  }

  async excluir(candidato: Candidato, deslizante: IonItemSliding): Promise<void> {
    await deslizante.close();
    const confirmado = await this.feedback.confirmar(
      'Excluir candidato',
      `Deseja excluir ${candidato.nome}?`,
      'Excluir',
    );
    if (!confirmado) {
      return;
    }
    this.candidatoService.excluir(candidato.idUsuario).subscribe({
      next: () => {
        this.candidatos.update((lista) => lista.filter((c) => c.idUsuario !== candidato.idUsuario));
        this.feedback.sucesso('Candidato excluído.');
      },
      error: (erro) => this.feedback.erro(erro),
    });
  }
}
