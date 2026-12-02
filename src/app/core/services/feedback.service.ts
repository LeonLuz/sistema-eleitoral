import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { AlertController, LoadingController, ToastController } from '@ionic/angular';

import { mensagemErro } from '../utils/mensagem-erro';

@Injectable({ providedIn: 'root' })
export class FeedbackService {
  private readonly toastCtrl = inject(ToastController);
  private readonly alertCtrl = inject(AlertController);
  private readonly loadingCtrl = inject(LoadingController);

  async sucesso(mensagem: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message: mensagem,
      duration: 2500,
      color: 'success',
      position: 'bottom',
    });
    await toast.present();
  }

  async erro(erro: unknown, titulo = 'Não foi possível concluir'): Promise<void> {
    if (erro instanceof HttpErrorResponse && erro.status === 401 && !erro.url?.endsWith('/auth/login')) {
      return;
    }
    const alerta = await this.alertCtrl.create({
      header: titulo,
      message: mensagemErro(erro),
      buttons: ['OK'],
    });
    await alerta.present();
  }

  async aviso(titulo: string, mensagem: string): Promise<void> {
    const alerta = await this.alertCtrl.create({
      header: titulo,
      message: mensagem,
      buttons: ['OK'],
    });
    await alerta.present();
  }

  async confirmar(titulo: string, mensagem: string, textoConfirmar = 'Confirmar'): Promise<boolean> {
    const alerta = await this.alertCtrl.create({
      header: titulo,
      message: mensagem,
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        { text: textoConfirmar, role: 'confirm' },
      ],
    });
    await alerta.present();
    const { role } = await alerta.onDidDismiss();
    return role === 'confirm';
  }

  async carregando(mensagem = 'Aguarde...'): Promise<Awaited<ReturnType<LoadingController['create']>>> {
    const loading = await this.loadingCtrl.create({ message: mensagem });
    await loading.present();
    return loading;
  }
}
