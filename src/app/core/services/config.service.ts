import { Injectable, signal } from '@angular/core';

import { environment } from '../../../environments/environment';

const CHAVE_SERVIDOR = 'eleicao.servidor';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private readonly servidorAtual = signal(this.carregar());

  readonly servidor = this.servidorAtual.asReadonly();

  url(caminho: string): string {
    const base = this.servidorAtual().replace(/\/+$/, '');
    const rota = caminho.startsWith('/') ? caminho : `/${caminho}`;

    return `${base}${rota}`;
  }

  definirServidor(endereco: string): void {
    let normalizado = endereco.trim().replace(/\/+$/, '');

    if (normalizado && !/^https?:\/\//i.test(normalizado)) {
      normalizado = `http://${normalizado}`;
    }

    localStorage.setItem(CHAVE_SERVIDOR, normalizado);
    this.servidorAtual.set(normalizado);
  }

  private carregar(): string {
    const salvo = localStorage.getItem(CHAVE_SERVIDOR);

    if (!salvo) {
      return environment.apiUrl.replace(/\/+$/, '');
    }

    if (!/^https?:\/\//i.test(salvo)) {
      return `http://${salvo}`;
    }

    return salvo.replace(/\/+$/, '');
  }
}
