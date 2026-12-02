import { Injectable, signal } from '@angular/core';

import { environment } from '../../../environments/environment';

const CHAVE_SERVIDOR = 'eleicao.servidor';

@Injectable({ providedIn: 'root' })
export class ConfigService {
  private readonly servidorAtual = signal(this.carregar());

  readonly servidor = this.servidorAtual.asReadonly();

  url(caminho: string): string {
    return `${this.servidorAtual()}${caminho}`;
  }

  definirServidor(endereco: string): void {
    const normalizado = endereco.trim().replace(/\/+$/, '');
    localStorage.setItem(CHAVE_SERVIDOR, normalizado);
    this.servidorAtual.set(normalizado);
  }

  private carregar(): string {
    return localStorage.getItem(CHAVE_SERVIDOR) ?? environment.apiUrl;
  }
}
