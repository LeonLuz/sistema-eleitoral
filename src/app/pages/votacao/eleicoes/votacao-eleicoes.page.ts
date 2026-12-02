import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonRefresher, IonRefresherContent, IonText } from '@ionic/angular';

import { Eleicao } from '../../../core/models/models';
import { completarRefresher } from '../../../core/utils/refresher';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { ListaEleicoesComponent } from '../../../shared/components/lista-eleicoes/lista-eleicoes.component';

@Component({
  selector: 'app-votacao-eleicoes',
  template: `
    <app-cabecalho titulo="Votar"></app-cabecalho>
    <ion-content>
      <ion-refresher slot="fixed" (ionRefresh)="atualizar($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>
      <ion-text color="medium">
        <p class="ion-padding-horizontal">
          Escolha a eleição em que deseja votar. A votação só é aceita em eleições abertas.
        </p>
      </ion-text>
      <app-lista-eleicoes
        mensagemVazia="Nenhuma eleição cadastrada."
        (selecionada)="abrir($event)"
      ></app-lista-eleicoes>
    </ion-content>
  `,
  imports: [IonContent, IonRefresher, IonRefresherContent, IonText, CabecalhoComponent, ListaEleicoesComponent],
})
export class VotacaoEleicoesPage {
  private readonly router = inject(Router);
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
    this.router.navigate(['/votacao', eleicao.id]);
  }
}
