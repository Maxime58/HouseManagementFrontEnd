import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { ErrorService } from '../services/error.service';
import { AuthService } from '../services/auth.service';
import { AuthStateService } from '../services/auth-state.service';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private errors: ErrorService,
    private auth: AuthService,
    private authState: AuthStateService,
    private router: Router
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    return next.handle(req).pipe(
      catchError((err: HttpErrorResponse) => {
        const isAuthEndpoint = req.url.includes('/api/auth/');
        if (!isAuthEndpoint && (err.status === 401 || err.status === 403)) {
          this.auth.logout();
          this.authState.setLoggedIn(false);
          this.errors.set('Session expirée. Veuillez vous reconnecter.');
          this.router.navigate(['/login']);
          return throwError(() => err);
        }

        const message = err?.error?.message || err?.statusText || 'Une erreur est survenue.';
        this.errors.set(message);
        return throwError(() => err);
      })
    );
  }
}
