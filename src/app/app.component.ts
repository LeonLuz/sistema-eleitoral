import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonApp,
  IonContent,
  IonFooter,
  IonHeader,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonNote,
  IonRouterOutlet,
  IonTitle,
  IonToolbar,
} from '@ionic/angular';

import { ITENS_MENU, NOMES_PERFIS } from './core/navegacao';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [
    RouterLink,
    RouterLinkActive,
    IonApp,
    IonRouterOutlet,
    IonMenu,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonLabel,
    IonNote,
    IonMenuToggle,
    IonFooter,
  ],
})
export class AppComponent {
  readonly auth = inject(AuthService);

  readonly itens = computed(() => ITENS_MENU.filter((item) => this.auth.possuiAlgum(item.perfis)));

  readonly perfisTexto = computed(() =>
    this.auth
      .perfis()
      .map((perfil) => NOMES_PERFIS[perfil])
      .join(' · '),
  );
}
