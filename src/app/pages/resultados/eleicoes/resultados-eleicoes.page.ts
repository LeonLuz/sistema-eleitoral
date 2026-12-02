import { Component, inject, viewChild } from '@angular/core';
import { Router } from '@angular/router';
import { IonContent, IonRefresher, IonRefresherContent } from '@ionic/angular';

import { Eleicao, StatusEleicao } from '../../../core/models/models';
import { completarRefresher } from '../../../core/utils/refresher';
import { CabecalhoComponent } from '../../../shared/components/cabecalho/cabecalho.component';
import { ListaEleicoesComponent } from '../../../shared/components/lista-eleicoes/lista-eleicoes.component';

@Component({
  selector: 'app-resultados-eleicoes',
  template: `
    <app-cabecalho titulo="Resultados"></app-cabecalho>
    <ion-content>
      <ion-refresher slot="fixed" (ionRefresh)="atualizar($event)">
        <ion-refresher-content></ion-refresher-content>
      </ion-refresher>
      <app-lista-eleicoes
        [status]="encerradas"
        mensagemVazia="Nenhuma eleição encerrada ainda."
        (selecionada)="abrir($event)"
      ></app-lista-eleicoes>
    </ion-content>
  `,
  imports: [IonContent, IonRefresher, IonRefresherContent, CabecalhoComponent, ListaEleicoesComponent],
})
export class ResultadosEleicoesPage {
  private readonly router = inject(Router);
  readonly encerradas: StatusEleicao[] = ['ENCERRADA'];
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
    this.router.navigate(['/resultados', eleicao.id]);
  }
}
