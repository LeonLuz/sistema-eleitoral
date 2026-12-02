import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonContent, IonInput, IonItem, IonList, IonListHeader } from '@ionic/angular';

import { FeedbackService } from '../../../core/services/feedback.service';
import { UsuarioService } from '../../../core/services/usuario.service';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-novo-chefe',
  templateUrl: 'novo-chefe.page.html',
  imports: [ReactiveFormsModule, IonContent, IonList, IonListHeader, IonItem, IonInput, IonButton, CabecalhoComponent],
})
export class NovoChefePage {
  private readonly usuarioService = inject(UsuarioService);
  private readonly feedback = inject(FeedbackService);

  readonly form = inject(FormBuilder).nonNullable.group({
    nome: ['', [Validators.required, Validators.maxLength(150)]],
    cpf: ['', [Validators.required, Validators.pattern(/^\d{3}\.?\d{3}\.?\d{3}-?\d{2}$/)]],
    username: ['', [Validators.required, Validators.maxLength(150)]],
    senha: ['', [Validators.required, Validators.minLength(6)]],
  });

  async salvar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.feedback.aviso(
        'Dados inválidos',
        'Preencha todos os campos. A senha deve ter no mínimo 6 caracteres.',
      );
      return;
    }
    const loading = await this.feedback.carregando('Salvando...');
    this.usuarioService.cadastrarChefe(this.form.getRawValue()).subscribe({
      next: async (usuario) => {
        await loading.dismiss();
        this.form.reset();
        await this.feedback.sucesso(`${usuario.nome} agora é chefe de seção.`);
      },
      error: async (erro) => {
        await loading.dismiss();
        await this.feedback.erro(erro);
      },
    });
  }
}
