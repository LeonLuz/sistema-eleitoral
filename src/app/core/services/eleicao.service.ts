import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Eleicao, EleicaoRequest } from '../models/models';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class EleicaoService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  listar(): Observable<Eleicao[]> {
    return this.http.get<Eleicao[]>(this.config.url('/api/eleicoes'));
  }

  buscar(id: number): Observable<Eleicao> {
    return this.http.get<Eleicao>(this.config.url(`/api/eleicoes/${id}`));
  }

  cadastrar(dados: EleicaoRequest): Observable<Eleicao> {
    return this.http.post<Eleicao>(this.config.url('/api/eleicoes'), dados);
  }

  abrir(id: number): Observable<Eleicao> {
    return this.http.patch<Eleicao>(this.config.url(`/api/eleicoes/${id}/abrir`), {});
  }

  encerrar(id: number): Observable<Eleicao> {
    return this.http.patch<Eleicao>(this.config.url(`/api/eleicoes/${id}/encerrar`), {});
  }
}
