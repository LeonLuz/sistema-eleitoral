import { Component, input } from '@angular/core';
import { IonBackButton, IonButtons, IonHeader, IonMenuButton, IonTitle, IonToolbar } from '@ionic/angular';

@Component({
  selector: 'app-cabecalho',
  template: `
    <ion-header>
      <ion-toolbar color="primary">
        <ion-buttons slot="start">
          @if (voltarPara()) {
            <ion-back-button [defaultHref]="voltarPara()" text=""></ion-back-button>
          } @else {
            <ion-menu-button></ion-menu-button>
          }
        </ion-buttons>
        <ion-title>{{ titulo() }}</ion-title>
        <ion-buttons slot="end">
          <ng-content></ng-content>
        </ion-buttons>
      </ion-toolbar>
    </ion-header>
  `,
  imports: [IonHeader, IonToolbar, IonButtons, IonMenuButton, IonBackButton, IonTitle],
})
export class CabecalhoComponent {
  readonly titulo = input.required<string>();
  readonly voltarPara = input<string>();
}
