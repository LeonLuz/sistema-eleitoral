import { Component, computed, input } from '@angular/core';
import { IonBadge } from '@ionic/angular';

import { StatusEleicao } from '../../../core/models/models';

@Component({
  selector: 'app-status-eleicao',
  template: `<ion-badge [color]="cor()">{{ rotulo() }}</ion-badge>`,
  imports: [IonBadge],
})
export class StatusEleicaoComponent {
  readonly status = input.required<StatusEleicao>();

  readonly cor = computed(() => {
    switch (this.status()) {
      case 'ABERTA':
        return 'success';
      case 'ENCERRADA':
        return 'medium';
      default:
        return 'warning';
    }
  });

  readonly rotulo = computed(() => {
    switch (this.status()) {
      case 'ABERTA':
        return 'Aberta';
      case 'ENCERRADA':
        return 'Encerrada';
      default:
        return 'Agendada';
    }
  });
}
