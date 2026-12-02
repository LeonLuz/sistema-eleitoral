import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { Perfil } from '../models/models';
import { AuthService } from '../services/auth.service';

export const autenticadoGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.logado() ? true : inject(Router).createUrlTree(['/login']);
};

export const visitanteGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  return auth.logado() ? inject(Router).createUrlTree(['/inicio']) : true;
};

export const perfilGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const permitidos = (route.data['perfis'] ?? []) as Perfil[];
  if (!auth.logado()) {
    return inject(Router).createUrlTree(['/login']);
  }
  return auth.possuiAlgum(permitidos) ? true : inject(Router).createUrlTree(['/inicio']);
};
