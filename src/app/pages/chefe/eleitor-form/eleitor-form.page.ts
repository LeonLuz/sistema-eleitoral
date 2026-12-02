import { Component, OnInit, inject, input, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { NavController } from '@ionic/angular';
import { IonButton, IonContent, IonInput, IonItem, IonList, IonListHeader } from '@ionic/angular';

import { EleitorService } from '../../../core/services/eleitor.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-eleitor-form',
  templateUrl: 'eleitor-form.page.html',
  imports: [ReactiveFormsModule, IonContent, IonList, IonListHeader, IonItem, IonInput, IonButton, CabecalhoComponent],
})
export class EleitorFormPage implements OnInit {
  private readonly eleitorService = inject(EleitorService);
  private readonly feedback = inject(FeedbackService);
  private readonly nav = inject(NavController);

  readonly id = input<string>();
  readonly editando = signal(false);

  readonly form = inject(FormBuilder).nonNullable.group({
    nome: ['', [Validators.required, Validators.maxLength(150)]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/)]],
    username: ['', [Validators.required, Validators.maxLength(150)]],
    senha: [''],
    tituloEleitor: ['', [Validators.required, Validators.pattern(/^\d{12}$/)]],
    zona: ['', [Validators.required, Validators.pattern(/^\d{3}$/)]],
    secao: ['', [Validators.required, Validators.pattern(/^\d{4}$/)]],
  });

  ngOnInit(): void {
    const id = Number(this.id());
    if (!id) {
      this.form.controls.senha.setValidators([Validators.required, Validators.minLength(6)]);
      return;
    }
    this.editando.set(true);
    this.form.controls.senha.setValidators(Validators.minLength(6));
    this.eleitorService.buscar(id).subscribe({
      next: (eleitor) =>
        this.form.reset({
          nome: eleitor.nome,
          cpf: eleitor.cpf,
          username: eleitor.username,
          senha: '',
          tituloEleitor: eleitor.tituloEleitor,
          zona: eleitor.zona,
          secao: eleitor.secao,
        }),
      error: async (erro) => {
        await this.feedback.erro(erro, 'Eleitor não encontrado');
        this.nav.navigateBack('/chefe/eleitores');
      },
    });
  }

  async salvar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.feedback.aviso(
        'Dados inválidos',
        'Confira os campos: título com 12 dígitos, zona com 3, seção com 4 e senha com no mínimo 6 caracteres.',
      );
      return;
    }
    const dados = this.form.getRawValue();
    const loading = await this.feedback.carregando('Salvando...');
    const requisicao = this.editando()
      ? this.eleitorService.atualizar(Number(this.id()), dados)
      : this.eleitorService.cadastrar(dados);
    requisicao.subscribe({
      next: async () => {
        await loading.dismiss();
        await this.feedback.sucesso(this.editando() ? 'Eleitor atualizado.' : 'Eleitor cadastrado.');
        this.nav.navigateBack('/chefe/eleitores');
      },
      error: async (erro) => {
        await loading.dismiss();
        await this.feedback.erro(erro);
      },
    });
  }
}
