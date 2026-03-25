import { Injectable } from '@angular/core';
import {
    HttpEvent,
    HttpInterceptor,
    HttpHandler,
    HttpRequest,
    HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthErrorInterceptor implements HttpInterceptor {

    constructor(private authService: AuthService) {}

    intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
        return next.handle(req).pipe(
            catchError((error: HttpErrorResponse) => {

                // No redirigir en intentos de login/recuperar (donde el 401 es esperado como error de credenciales)
                const isLoginAttempt = req.url.includes('/auth/login') ||
                                      req.url.includes('/Auth/login') ||
                                      req.url.includes('/auth/recuperar');

                if (error.status === 401 && !isLoginAttempt) {
                    this.authService.handleSessionExpiration();
                }
                return throwError(() => error);
            })
        );
    }
}
