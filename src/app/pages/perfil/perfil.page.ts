import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonButton, IonContent, IonInput, IonItem, IonLabel, IonList, IonListHeader, IonNote } from '@ionic/angular';

import { NOMES_PERFIS } from '../../core/navegacao';
import { Usuario } from '../../core/models/models';
import { AuthService } from '../../core/services/auth.service';
import { FeedbackService } from '../../core/services/feedback.service';
import { UsuarioService } from '../../core/services/usuario.service';
import { CabecalhoComponent } from '../../shared/components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-perfil',
  templateUrl: 'perfil.page.html',
  imports: [
    ReactiveFormsModule,
    IonContent,
    IonList,
    IonListHeader,
    IonItem,
    IonLabel,
    IonInput,
    IonNote,
    IonButton,
    CabecalhoComponent,
  ],
})
export class PerfilPage {
  private readonly usuarioService = inject(UsuarioService);
  private readonly auth = inject(AuthService);
  private readonly feedback = inject(FeedbackService);

  readonly usuario = signal<Usuario | null>(null);
  readonly nomesPerfis = NOMES_PERFIS;

  readonly form = inject(FormBuilder).nonNullable.group({
    username: ['', [Validators.required, Validators.maxLength(150)]],
    novaSenha: ['', Validators.minLength(6)],
  });

  ionViewWillEnter(): void {
    this.usuarioService.meuPerfil().subscribe({
      next: (usuario) => {
        this.usuario.set(usuario);
        this.form.reset({ username: usuario.username, novaSenha: '' });
      },
      error: (erro) => this.feedback.erro(erro, 'Erro ao carregar o perfil'),
    });
  }

  perfisTexto(usuario: Usuario): string {
    return usuario.perfis.map((perfil) => this.nomesPerfis[perfil]).join(', ');
  }

  async salvar(): Promise<void> {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      await this.feedback.aviso(
        'Dados inválidos',
        'O usuário é obrigatório e a nova senha deve ter no mínimo 6 caracteres.',
      );
      return;
    }
    const dados = this.form.getRawValue();
    const mudouUsuario = dados.username !== this.usuario()?.username;
    const loading = await this.feedback.carregando('Salvando...');
    this.usuarioService.atualizarMeusDados(dados).subscribe({
      next: async (usuario) => {
        await loading.dismiss();
        this.usuario.set(usuario);
        if (mudouUsuario) {
          await this.feedback.aviso('Usuário alterado', 'Faça login novamente com o novo usuário.');
          this.auth.logout();
          return;
        }
        this.form.controls.novaSenha.reset('');
        await this.feedback.sucesso('Dados atualizados.');
      },
      error: async (erro) => {
        await loading.dismiss();
        await this.feedback.erro(erro);
      },
    });
  }
}
