import { Component, inject, signal } from '@angular/core';
import {
  AlertController,
  IonBadge,
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
} from '@ionic/angular';

import { Partido } from '../../../core/models/models';
import { FeedbackService } from '../../../core/services/feedback.service';
import { PartidoService } from '../../../core/services/partido.service';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { EstadoVazioComponent } from '../../../shared/components/estado-vazio/estado-vazio.component';

@Component({
  selector: 'app-partidos',
  templateUrl: 'partidos.page.html',
  imports: [
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonBadge,
    IonFab,
    IonFabButton,
    IonIcon,
    CabecalhoComponent,
    EstadoVazioComponent,
  ],
})
export class PartidosPage {
  private readonly partidoService = inject(PartidoService);
  private readonly feedback = inject(FeedbackService);
  private readonly alertCtrl = inject(AlertController);

  readonly partidos = signal<Partido[]>([]);
  readonly carregado = signal(false);

  ionViewWillEnter(): void {
    this.carregar();
  }

  carregar(): void {
    this.partidoService.listar().subscribe({
      next: (partidos) => {
        this.partidos.set(partidos);
        this.carregado.set(true);
      },
      error: (erro) => this.feedback.erro(erro, 'Erro ao carregar partidos'),
    });
  }

  async novo(): Promise<void> {
    const alerta = await this.alertCtrl.create({
      header: 'Novo partido',
      inputs: [
        { name: 'nome', placeholder: 'Nome', attributes: { maxlength: 100 } },
        { name: 'sigla', placeholder: 'Sigla', attributes: { maxlength: 20 } },
        { name: 'numero', type: 'number', placeholder: 'Número', min: 1 },
      ],
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Cadastrar',
          handler: (dados: { nome: string; sigla: string; numero: string }) => {
            if (!dados.nome?.trim() || !dados.sigla?.trim() || !Number(dados.numero)) {
              this.feedback.aviso('Dados incompletos', 'Informe nome, sigla e número do partido.');
              return false;
            }
            this.cadastrar(dados.nome.trim(), dados.sigla.trim(), Number(dados.numero));
            return true;
          },
        },
      ],
    });
    await alerta.present();
  }

  private cadastrar(nome: string, sigla: string, numero: number): void {
    this.partidoService.cadastrar({ nome, sigla, numero }).subscribe({
      next: (partido) => {
        this.partidos.update((lista) => [...lista, partido]);
        this.feedback.sucesso('Partido cadastrado.');
      },
      error: (erro) => this.feedback.erro(erro),
    });
  }
}
