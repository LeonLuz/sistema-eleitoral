import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Partido, PartidoRequest } from '../models/models';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class PartidoService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  listar(): Observable<Partido[]> {
    return this.http.get<Partido[]>(this.config.url('/api/partidos'));
  }

  cadastrar(dados: PartidoRequest): Observable<Partido> {
    return this.http.post<Partido>(this.config.url('/api/partidos'), dados);
  }
}
