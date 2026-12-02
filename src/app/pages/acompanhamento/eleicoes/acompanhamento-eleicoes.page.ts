import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonRefresher, IonRefresherContent } from '@ionic/angular';

import { Eleicao, StatusEleicao } from '../../../core/models/models';
import { completarRefresher } from '../../../core/utils/refresher';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { ListaEleicoesComponent } from '../../../shared/components/lista-eleicoes/lista-eleicoes.component';

@Component({
  selector: 'app-acompanhamento-eleicoes',
  template: `
    <app-cabecalho titulo="Acompanhar votação"></app-cabecalho>
    <ion-content>
      <ion-refresher slot="fixed" (ionRefresh)="atualizar($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>
      <app-lista-eleicoes
        [status]="abertas"
        mensagemVazia="Nenhuma eleição aberta no momento."
        (selecionada)="abrir($event)"
      ></app-lista-eleicoes>
    </ion-content>
  `,
  imports: [IonContent, IonRefresher, IonRefresherContent, CabecalhoComponent, ListaEleicoesComponent],
})
export class AcompanhamentoEleicoesPage {
  private readonly router = inject(Router);
  readonly abertas: StatusEleicao[] = ['ABERTA'];
  private readonly lista = viewChild(ListaEleicoesComponent);

  ionViewWillEnter(): void {
    const lista = this.lista();
    if (lista?.carregado()) {
      lista.carregar();
    }
  }

  atualizar(evento: Event): void {
    this.lista()?.carregar(() => completarRefresher(evento));
  }

  abrir(eleicao: Eleicao): void {
    this.router.navigate(['/acompanhamento', eleicao.id]);
  }
}
