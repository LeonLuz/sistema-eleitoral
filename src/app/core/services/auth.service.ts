import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

import { LoginRequest, LoginResponse, Perfil, Sessao } from '../models/models';
import { ConfigService } from './config.service';

const CHAVE_SESSAO = 'eleicao.sessao';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);
  private readonly router = inject(Router);

  private readonly sessaoAtual = signal<Sessao | null>(this.carregar());

  readonly sessao = this.sessaoAtual.asReadonly();
  readonly logado = computed(() => this.sessaoAtual() !== null);
  readonly perfis = computed(() => this.sessaoAtual()?.perfis ?? []);
  readonly ehChefe = computed(() => this.possui('CHEFE_SECAO'));
  readonly ehEleitor = computed(() => this.possui('ELEITOR'));
  readonly ehCandidato = computed(() => this.possui('CANDIDATO'));

  login(dados: LoginRequest): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(this.config.url('/auth/login'), dados).pipe(
      tap((resposta) => {
        const sessao: Sessao = {
          token: resposta.token,
          nome: resposta.nome,
          username: dados.username,
          perfis: resposta.perfis,
        };
        localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao));
        this.sessaoAtual.set(sessao);
      }),
    );
  }

  atualizarNome(nome: string): void {
    const atual = this.sessaoAtual();
    if (!atual || atual.nome === nome) {
      return;
    }
    const atualizada: Sessao = { ...atual, nome };
    localStorage.setItem(CHAVE_SESSAO, JSON.stringify(atualizada));
    this.sessaoAtual.set(atualizada);
  }

  logout(): void {
    localStorage.removeItem(CHAVE_SESSAO);
    this.sessaoAtual.set(null);
    this.router.navigateByUrl('/login', { replaceUrl: true });
  }

  token(): string | null {
    return this.sessaoAtual()?.token ?? null;
  }

  possui(perfil: Perfil): boolean {
    return this.perfis().includes(perfil);
  }

  possuiAlgum(perfis: Perfil[]): boolean {
    return perfis.some((perfil) => this.possui(perfil));
  }

  private carregar(): Sessao | null {
    const salvo = localStorage.getItem(CHAVE_SESSAO);
    if (!salvo) {
      return null;
    }
    try {
      return JSON.parse(salvo) as Sessao;
    } catch {
      localStorage.removeItem(CHAVE_SESSAO);
      return null;
    }
  }
}
