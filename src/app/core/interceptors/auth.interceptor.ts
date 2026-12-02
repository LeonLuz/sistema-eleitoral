import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';

import { AuthService } from '../services/auth.service';
import { FeedbackService } from '../services/feedback.service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const feedback = inject(FeedbackService);
  const ehLogin = req.url.endsWith('/auth/login');
  const token = auth.token();

  const requisicao = token && !ehLogin ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(requisicao).pipe(
    catchError((erro: unknown) => {
      if (erro instanceof HttpErrorResponse && erro.status === 401 && !ehLogin && auth.logado()) {
        auth.logout();
        feedback.aviso('Sessão encerrada', 'Sua sessão expirou. Faça login novamente.');
      }
      return throwError(() => erro);
    }),
  );
};
