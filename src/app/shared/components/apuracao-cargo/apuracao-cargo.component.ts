import { Component, computed, input } from '@angular/core';
import {
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardSubtitle,
  IonCardTitle,
  IonProgressBar,
  IonText,
} from '@ionic/angular';

import { ApuracaoCandidato } from '../../../core/models/models';

@Component({
  selector: 'app-apuracao-cargo',
  template: `
    <ion-card>
      <ion-card-header>
        <ion-card-title>{{ nomeCargo() }}</ion-card-title>
        <ion-card-subtitle>{{ totalVotos() }} voto(s)</ion-card-subtitle>
      </ion-card-header>
      <ion-card-content>
        <ng-content></ng-content>
        @for (candidato of ordenados(); track candidato.idCandidato) {
          <div class="candidato-apuracao">
            <div class="linha">
              <span
                >{{ candidato.numeroEleitoral }} · {{ candidato.nomeCandidato }} ({{ candidato.partidoSigla }})</span
              >
              <strong>{{ candidato.totalVotos }} · {{ percentual(candidato) }}%</strong>
            </div>
            <ion-progress-bar [value]="proporcao(candidato)"></ion-progress-bar>
          </div>
        } @empty {
          <ion-text color="medium"><p>Nenhum candidato neste cargo.</p></ion-text>
        }
      </ion-card-content>
    </ion-card>
  `,
  imports: [IonCard, IonCardHeader, IonCardTitle, IonCardSubtitle, IonCardContent, IonProgressBar, IonText],
})
export class ApuracaoCargoComponent {
  readonly nomeCargo = input.required<string>();
  readonly candidatos = input.required<ApuracaoCandidato[]>();

  readonly totalVotos = computed(() => this.candidatos().reduce((soma, c) => soma + c.totalVotos, 0));
  readonly ordenados = computed(() => [...this.candidatos()].sort((a, b) => b.totalVotos - a.totalVotos));

  proporcao(candidato: ApuracaoCandidato): number {
    const total = this.totalVotos();
    return total === 0 ? 0 : candidato.totalVotos / total;
  }

  percentual(candidato: ApuracaoCandidato): string {
    return (this.proporcao(candidato) * 100).toFixed(1);
  }
}
