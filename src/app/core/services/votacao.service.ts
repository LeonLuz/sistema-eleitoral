import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { ApuracaoCargo, ResultadoFinalCargo, VotoConfirmacao, VotoRequest } from '../models/models';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class VotacaoService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  votar(dados: VotoRequest): Observable<VotoConfirmacao> {
    return this.http.post<VotoConfirmacao>(this.config.url('/api/votacao/votar'), dados);
  }

  acompanhar(idEleicao: number): Observable<ApuracaoCargo[]> {
    return this.http.get<ApuracaoCargo[]>(this.config.url(`/api/votacao/eleicao/${idEleicao}/acompanhamento`));
  }

  resultadoFinal(idEleicao: number): Observable<ResultadoFinalCargo[]> {
    return this.http.get<ResultadoFinalCargo[]>(this.config.url(`/api/votacao/eleicao/${idEleicao}/resultado-final`));
  }
}
