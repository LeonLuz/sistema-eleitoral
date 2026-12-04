import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import {
  IonContent,
  IonFooter,
  IonIcon,
  IonItem,
  IonLabel,
  IonList,
  IonMenu,
  IonMenuToggle,
  IonNote,
} from '@ionic/angular';

import { ITENS_MENU, NOMES_PERFIS } from '../../../core/navegacao';
import { AuthService } from '../../../core/services/auth.service';


@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
  imports: [
    RouterLink,
    RouterLinkActive,
    IonMenu,
    IonContent,
    IonList,
    IonItem,
    IonIcon,
    IonLabel,
    IonNote,
    IonMenuToggle,
    IonFooter,],
})
export class NavComponent {
  readonly auth = inject(AuthService);

  readonly itens = computed(() => ITENS_MENU.filter((item) => this.auth.possuiAlgum(item.perfis)));

  readonly perfisTexto = computed(() =>
    this.auth
      .perfis()
      .map((perfil) => NOMES_PERFIS[perfil])
      .join(' · '),
  );
}
