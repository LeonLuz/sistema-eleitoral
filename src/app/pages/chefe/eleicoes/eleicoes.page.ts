import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import {
  ActionSheetController,
  IonContent,
  IonFab,
  IonFabButton,
  IonIcon,
  IonList,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular';
import { finalize, Observable } from 'rxjs';

import { Eleicao } from '../../../core/models/models';
import { completarRefresher } from '../../../core/utils/refresher';
import { EleicaoService } from '../../../core/services/eleicao.service';
import { FeedbackService } from '../../../core/services/feedback.service';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { EleicaoItemComponent } from '../../../shared/components/eleicao-item/eleicao-item.component';
import { EstadoVazioComponent } from '../../../shared/components/estado-vazio/estado-vazio.component';

@Component({
  selector: 'app-eleicoes',
  templateUrl: 'eleicoes.page.html',
  imports: [
    IonContent,
    IonList,
    IonFab,
    IonFabButton,
    IonIcon,
    IonRefresher,
    IonRefresherContent,
    CabecalhoComponent,
    EleicaoItemComponent,
    EstadoVazioComponent,
  ],
})
export class EleicoesPage {
  private readonly eleicaoService = inject(EleicaoService);
  private readonly feedback = inject(FeedbackService);
  private readonly actionSheetCtrl = inject(ActionSheetController);
  private readonly router = inject(Router);

  readonly eleicoes = signal<Eleicao[]>([]);
  readonly carregado = signal(false);
  readonly falhou = signal(false);

  ionViewWillEnter(): void {
    this.carregar();
  }

  carregar(evento?: Event): void {
    this.eleicaoService
      .listar()
      .pipe(finalize(() => completarRefresher(evento)))
      .subscribe({
        next: (eleicoes) => {
          this.eleicoes.set(eleicoes);
          this.carregado.set(true);
          this.falhou.set(false);
        },
        error: (erro) => {
          this.falhou.set(true);
          this.feedback.erro(erro, 'Erro ao carregar eleições');
        },
      });
  }

  async opcoes(eleicao: Eleicao): Promise<void> {
    const botoes = [];
    if (eleicao.status === 'AGENDADA') {
      botoes.push({
        text: 'Abrir eleição',
        icon: 'lock-open-outline',
        handler: () => this.alterarStatus(eleicao, 'abrir'),
      });
    }
    if (eleicao.status === 'ABERTA') {
      botoes.push({
        text: 'Encerrar eleição',
        icon: 'lock-closed-outline',
        handler: () => this.alterarStatus(eleicao, 'encerrar'),
      });
      botoes.push({
        text: 'Acompanhar votação',
        icon: 'stats-chart-outline',
        handler: () => this.router.navigate(['/acompanhamento', eleicao.id]),
      });
    }
    if (eleicao.status === 'ENCERRADA') {
      botoes.push({
        text: 'Ver resultado final',
        icon: 'trophy-outline',
        handler: () => this.router.navigate(['/resultados', eleicao.id]),
      });
    }
    botoes.push({
      text: 'Ver candidatos',
      icon: 'ribbon-outline',
      handler: () => this.router.navigate(['/chefe/candidatos'], { queryParams: { eleicao: eleicao.id } }),
    });
    botoes.push({ text: 'Cancelar', role: 'cancel', icon: 'close-outline' });

    const sheet = await this.actionSheetCtrl.create({ header: eleicao.descricao, buttons: botoes });
    await sheet.present();
  }

  private async alterarStatus(eleicao: Eleicao, acao: 'abrir' | 'encerrar'): Promise<void> {
    const confirmado = await this.feedback.confirmar(
      acao === 'abrir' ? 'Abrir eleição' : 'Encerrar eleição',
      acao === 'abrir'
        ? `Deseja abrir a votação de "${eleicao.descricao}"?`
        : `Deseja encerrar a votação de "${eleicao.descricao}"? Depois disso ninguém poderá votar.`,
    );
    if (!confirmado) {
      return;
    }
    const requisicao: Observable<Eleicao> =
      acao === 'abrir' ? this.eleicaoService.abrir(eleicao.id) : this.eleicaoService.encerrar(eleicao.id);
    requisicao.subscribe({
      next: (atualizada) => {
        this.eleicoes.update((lista) => lista.map((e) => (e.id === atualizada.id ? atualizada : e)));
        this.feedback.sucesso(acao === 'abrir' ? 'Eleição aberta.' : 'Eleição encerrada.');
      },
      error: (erro) => this.feedback.erro(erro),
    });
  }

  nova(): void {
    this.router.navigate(['/chefe/eleicoes/nova']);
  }
}
