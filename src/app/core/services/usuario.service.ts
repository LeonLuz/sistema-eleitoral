import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import {
  ChefeUpdateSelfRequest,
  CriarChefeSecaoRequest,
  Usuario,
  UsuarioUpdateSelfRequest,
} from '../models/models';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class UsuarioService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  meuPerfil(): Observable<Usuario> {
    return this.http.get<Usuario>(this.config.url('/api/usuarios/me'));
  }

  atualizarMeusDados(dados: UsuarioUpdateSelfRequest): Observable<Usuario> {
    return this.http.put<Usuario>(this.config.url('/api/usuarios/me'), dados);
  }

  atualizarMeusDadosChefe(dados: ChefeUpdateSelfRequest): Observable<Usuario> {
    return this.http.put<Usuario>(this.config.url('/api/usuarios/chefe/me'), dados);
  }

  cadastrarChefe(dados: CriarChefeSecaoRequest): Observable<Usuario> {
    return this.http.post<Usuario>(this.config.url('/api/usuarios/chefe-secao'), dados);
  }
}
