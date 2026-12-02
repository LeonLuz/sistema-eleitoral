import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

import { Cargo } from '../models/models';
import { ConfigService } from './config.service';

@Injectable({ providedIn: 'root' })
export class CargoService {
  private readonly http = inject(HttpClient);
  private readonly config = inject(ConfigService);

  listar(): Observable<Cargo[]> {
    return this.http.get<Cargo[]>(this.config.url('/api/cargos'));
  }
}
