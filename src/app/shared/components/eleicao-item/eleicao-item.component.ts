import { Component, input } from '@angular/core';
import { IonItem, IonLabel } from '@ionic/angular';

import { Eleicao } from '../../../core/models/models';
import { DataBrPipe } from '../../pipes/data-br.pipe';
import { HoraPipe } from '../../pipes/hora.pipe';
import { StatusEleicaoComponent } from '../status-eleicao/status-eleicao.component';

@Component({
  selector: 'app-eleicao-item',
  template: `
    <ion-item [button]="clicavel()" [detail]="clicavel()">
      <ion-label>
        <h2>{{ eleicao().descricao }}</h2>
        <p>{{ eleicao().dataEleicao | dataBr }} · {{ eleicao().turno }}º turno</p>
        <p>{{ eleicao().horarioAbertura | hora }} às {{ eleicao().horarioEncerramento | hora }}</p>
      </ion-label>
      <app-status-eleicao slot="end" [status]="eleicao().status"></app-status-eleicao>
    </ion-item>
  `,
  imports: [IonItem, IonLabel, StatusEleicaoComponent, DataBrPipe, HoraPipe],
})
export class EleicaoItemComponent {
  readonly eleicao = input.required<Eleicao>();
  readonly clicavel = input(true);
}
