import { Component, OnInit, computed, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular';
import {
  IonButton,
  IonContent,
  IonInput,
  IonItem,
  IonList,
  IonListHeader,
  IonSelect,
  IonSelectOption,
  IonText,
} from '@ionic/angular';
import { forkJoin } from 'rxjs';

import { Cargo, Eleicao, Partido } from '../../../core/models/models';
import { CandidatoService } from '../../../core/services/candidato.service';
import { CargoService } from '../../../core/services/cargo.service';
import { EleicaoService } from '../../../core/services/eleicao.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { PartidoService } from '../../../core/services/partido.service';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-candidato-form',
  templateUrl: 'candidato-form.page.html',
  imports: [
    ReactiveFormsModule,
    IonContent,
    IonList,
    IonListHeader,
    IonItem,
    IonInput,
    IonSelect,
    IonSelectOption,
    IonButton,
    IonText,
    CabecalhoComponent,
  ],
})
export class CandidatoFormPage implements OnInit {
  private readonly candidatoService = inject(CandidatoService);
  private readonly eleicaoService = inject(EleicaoService);
  private readonly partidoService = inject(PartidoService);
  private readonly cargoService = inject(CargoService);
  private readonly feedback = inject(FeedbackService);
  private readonly nav = inject(NavController);

  readonly id = input<string>();
  readonly editando = signal(false);
  private readonly idEleicaoAtual = signal<number | null>(null);

  readonly eleicoes = signal<Eleicao[]>([]);
  readonly partidos = signal<Partido[]>([]);
  readonly cargos = signal<Cargo[]>([]);
  readonly eleicoesAgendadas = computed(() =>
    this.eleicoes().filter((e) => e.status === 'AGENDADA' || e.id === this.idEleicaoAtual()),
  );

  readonly form = inject(FormBuilder).group({
    nome: ['', [Validators.required, Validators.maxLength(150)]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/)]],
    username: ['', [Validators.required, Validators.maxLength(150)]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
    numeroEleitoral: [null as number | null, [Validators.required, Validators.min(1)]],
    idPartido: [null as number | null, Validators.required],
    idCargo: [null as number | null, Validators.required],
    idEleicao: [null as number | null, Validators.required],
  });

  ngOnInit(): void {
    const id = Number(this.id());
    if (id) {
      this.editando.set(true);
      this.form.controls.senha.setValidators(Validators.minLength(6));
      this.form.controls.senha.updateValueAndValidity();
      this.carregarCandidato(id);
    }
    forkJoin({
      eleicoes: this.eleicaoService.listar(),
      partidos: this.partidoService.listar(),
      cargos: this.cargoService.listar(),
    }).subscribe({
      next: ({ eleicoes, partidos, cargos }) => {
        this.eleicoes.set(eleicoes);
        this.partidos.set(partidos);
        this.cargos.set(cargos);
      },
      error: (erro) => this.feedback.erro(erro, 'Erro ao carregar dados'),
    });
  }

  private carregarCandidato(id: number): void {
    this.candidatoService.buscar(id).subscribe({
      next: (candidato) => {
        this.idEleicaoAtual.set(candidato.idEleicao);
        this.form.reset({
          nome: candidato.nome,
          cpf: candidato.cpf,
          username: candidato.username,
          senha: '',
          numeroEleitoral: candidato.numeroEleitoral,
          idPartido: candidato.idPartido,
          idCargo: candidato.idCargo,
          idEleicao: candidato.idEleicao,
        });
      },
      error: async (erro) => {
        await this.feedback.erro(erro, 'Candidato não encontrado');
        this.nav.navigateBack('/chefe/candidatos');
      },
    });
  }

  async salvar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.feedback.aviso(
        'Dados incompletos',
        'Preencha todos os campos. A senha deve ter no mínimo 6 caracteres.',
      );
      return;
    }
    const valor = this.form.getRawValue();
    const dados = {
      nome: valor.nome ?? '',
      cpf: valor.cpf ?? '',
      username: valor.username ?? '',
      senha: valor.senha ?? '',
      numeroEleitoral: Number(valor.numeroEleitoral),
      idPartido: Number(valor.idPartido),
      idCargo: Number(valor.idCargo),
      idEleicao: Number(valor.idEleicao),
    };
    const loading = await this.feedback.carregando('Salvando...');
    const requisicao = this.editando()
      ? this.candidatoService.atualizar(Number(this.id()), dados)
      : this.candidatoService.cadastrar(dados);
    requisicao.subscribe({
      next: async () => {
        await loading.dismiss();
        await this.feedback.sucesso(this.editando() ? 'Candidato atualizado.' : 'Candidato cadastrado.');
        this.nav.navigateBack('/chefe/candidatos');
      },
      error: async (erro) => {
        await loading.dismiss();
        await this.feedback.erro(erro);
      },
    });
  }
}
