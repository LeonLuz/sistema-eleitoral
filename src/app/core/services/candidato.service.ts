import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Candidato, CandidatoRequest } from '../models/models';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class CandidatoService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  listar(): Observable<Candidato[]> {
    return this.http.get<Candidato[]>(this.config.url('/api/candidatos'));
  }

  listarPorEleicaoECargo(idEleicao: number, idCargo: number): Observable<Candidato[]> {
    return this.http.get<Candidato[]>(this.config.url(`/api/candidatos/eleicao/${idEleicao}/cargo/${idCargo}`));
  }

  buscar(id: number): Observable<Candidato> {
    return this.http.get<Candidato>(this.config.url(`/api/candidatos/${id}`));
  }

  cadastrar(dados: CandidatoRequest): Observable<Candidato> {
    return this.http.post<Candidato>(this.config.url('/api/candidatos'), dados);
  }

  atualizar(id: number, dados: CandidatoRequest): Observable<Candidato> {
    return this.http.put<Candidato>(this.config.url(`/api/candidatos/${id}`), dados);
  }

  excluir(id: number): Observable<void> {
    return this.http.delete<void>(this.config.url(`/api/candidatos/${id}`));
  }
}
