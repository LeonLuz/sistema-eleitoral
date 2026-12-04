import type { HttpInterceptorFn } from '@angular/common/http';

export const ngrokInterceptor: HttpInterceptorFn = (req, next) => {
  const reqComHeader = req.clone({
    setHeaders: {
      'ngrok-skip-browser-warning': 'true',
    },
  });

  return next(reqComHeader);
};
