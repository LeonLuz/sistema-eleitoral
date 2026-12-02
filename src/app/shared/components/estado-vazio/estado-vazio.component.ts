import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon, IonText } from '@ionic/angular';

@Component({
  selector: 'app-estado-vazio',
  template: `
    <div class="estado-vazio">
      <ion-icon [name]="icone()"></ion-icon>
      <ion-text color="medium">
        <p>{{ mensagem() }}</p>
      </ion-text>
      @if (textoAcao()) {
        <ion-button fill="outline" (click)="acao.emit()">{{ textoAcao() }}</ion-button>
      }
    </div>
  `,
  imports: [IonIcon, IonText, IonButton],
})
export class EstadoVazioComponent {
  readonly mensagem = input.required<string>();
  readonly icone = input('information-circle-outline');
  readonly textoAcao = input<string>();
  readonly acao = output<void>();
}
