import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Eleitor, EleitorRequest } from '../models/models';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class EleitorService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  listar(): Observable<Eleitor[]> {
    return this.http.get<Eleitor[]>(this.config.url('/api/eleitores'));
  }

  buscar(id: number): Observable<Eleitor> {
    return this.http.get<Eleitor>(this.config.url(`/api/eleitores/${id}`));
  }

  cadastrar(dados: EleitorRequest): Observable<Eleitor> {
    return this.http.post<Eleitor>(this.config.url('/api/eleitores'), dados);
  }

  atualizar(id: number, dados: EleitorRequest): Observable<Eleitor> {
    return this.http.put<Eleitor>(this.config.url(`/api/eleitores/${id}`), dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(this.config.url(`/api/eleitores/${id}`));
  }
}
