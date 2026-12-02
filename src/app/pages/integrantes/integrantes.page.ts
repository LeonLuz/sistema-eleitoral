import { Component, inject } from '@angular/core';
import { IonAvatar, IonContent, IonItem, IonLabel, IonList, IonListHeader } from '@ionic/angular';

import { AuthService } from '../../core/services/auth.service';
import { CabecalhoComponent } from '../../shared/components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-integrantes',
  templateUrl: 'integrantes.page.html',
  imports: [IonContent, IonList, IonListHeader, IonItem, IonLabel, IonAvatar, CabecalhoComponent],
})
export class IntegrantesPage {
  readonly auth = inject(AuthService);

  readonly integrantes = ['Isabel Marinho', 'Leon Luz', 'Lucas Casé', 'Maria Eduarda Guedes'];

  iniciais(nome: string): string {
    return nome
      .split(' ')
      .map((parte) => parte[0])
      .slice(0, 2)
      .join('');
  }
}
