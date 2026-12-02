import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import {
  IonButton,
  IonContent,
  IonIcon,
  IonInput,
  IonInputPasswordToggle,
  IonItem,
  IonList,
  IonSpinner,
  IonText,
} from '@ionic/angular';

import { AuthService } from '../../core/services/auth.service';
import { ConfigService } from '../../core/services/config.service';
import { mensagemErro } from '../../core/utils/mensagem-erro';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-login',
  templateUrl: 'login.page.html',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IonContent,
    IonList,
    IonItem,
    IonInput,
    IonInputPasswordToggle,
    IonButton,
    IonIcon,
    IonText,
    IonSpinner,
  ],
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  readonly config = inject(ConfigService);

  readonly enviando = signal(false);
  readonly erro = signal<string | null>(null);
  readonly mostrarServidor = signal(false);

  readonly form = inject(FormBuilder).nonNullable.group({
    username: ['', Validators.required],
    senha: ['', Validators.required],
  });

  readonly servidor = signal(this.config.servidor());

  entrar(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.erro.set('Informe usuário e senha.');
      return;
    }
    this.enviando.set(true);
    this.erro.set(null);
    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.enviando.set(false);
        this.form.reset();
        this.router.navigateByUrl('/inicio', { replaceUrl: true });
      },
      error: (erro: unknown) => {
        this.enviando.set(false);
        if (erro instanceof HttpErrorResponse && (erro.status === 401 || erro.status === 400)) {
          this.erro.set('Usuário ou senha inválidos.');
        } else {
          this.erro.set(mensagemErro(erro));
        }
      },
    });
  }

  salvarServidor(endereco: string | number | null | undefined): void {
    this.config.definirServidor(String(endereco ?? ''));
    this.servidor.set(this.config.servidor());
  }
}
