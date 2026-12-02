import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonCard, IonCardContent, IonChip, IonContent, IonIcon, IonLabel, IonText } from '@ionic/angular';

import { ITENS_MENU, NOMES_PERFIS } from '../../core/navegacao';
import { AuthService } from '../../core/services/auth.service';
import { CabecalhoComponent } from '../../shared/components/cabecalho/cabecalho.component';

@Component({
  selector: 'app-inicio',
  templateUrl: 'inicio.page.html',
  imports: [RouterLink, IonContent, IonCard, IonCardContent, IonIcon, IonLabel, IonChip, IonText, CabecalhoComponent],
})
export class InicioPage {
  readonly auth = inject(AuthService);
  readonly nomesPerfis = NOMES_PERFIS;

  readonly atalhos = computed(() => ITENS_MENU.filter((item) => item.descricao && this.auth.possuiAlgum(item.perfis)));
}
