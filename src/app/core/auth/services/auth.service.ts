import { environment } from '@env/environment';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { tap, delay } from 'rxjs/operators';
import { StorageService } from '../../services/storage.service';
import { ApiService } from '../../services/api.service';
import { Usuario } from '../models/usuario.model';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';


export interface LoginResponse {
   token?: string;           // Backend puede devolver 'token'
   access_token?: string;    // Alternativa estándar
   user: Usuario;
}

export interface SolicitarRecuperacionResponse {
   userId: string;
}

export interface CambiarPasswordRequest {
   userId: string;
   password: string;
   code: string;
}

@Injectable({
   providedIn: 'root',
})
export class AuthService {
   private isLoggedInSubject: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);
   private userSubject: BehaviorSubject<Usuario | null> = new BehaviorSubject<Usuario | null>(null);

   constructor(private storageService: StorageService, private apiService: ApiService, private router: Router, private http: HttpClient) {
      // Al iniciar, verificamos si hay datos en localStorage
      const savedUser = this.storageService.getItem('usuario', true);
      if (savedUser) {
         const user: Usuario = savedUser;
         this.userSubject.next(user);
         this.isLoggedInSubject.next(true);
      }
   }

   /**
    * Realiza el login de un usuario.
    * Compatible con cualquier API REST que devuelva JWT (tanto 'token' como 'access_token')
    *
    * La respuesta esperada del backend es:
    * {
    *   error: boolean,
    *   token: string,
    *   data: {
    *     id: number,
    *     nombre: string,
    *     email: string,
    *     esadmin: boolean,
    *     activo: string|number|boolean,
    *     ...otros campos
    *   }
    * }
    *
    * @param usuario - Usuario o email para login
    * @param password - Contraseña
    * @returns Observable con la respuesta del backend
    */
   login(usuario: string, password: string): Observable<any> {
      // En desarrollo sin backend, usar login mock
      if (!environment.production && !environment.demo) {
         return this.mockLogin(usuario, password);
      }

      return this.realLogin(usuario, password);
   }

   /**
    * Login mock para desarrollo sin backend.
    * Solo acepta las credenciales hardcodeadas: emerxente / Desarrollo
    * Eliminar o desactivar cuando el backend esté disponible.
    */
   private mockLogin(usuario: string, password: string): Observable<any> {
      console.warn('⚠️ LOGIN MOCK — Sin backend, usando datos simulados');

      // Credenciales hardcodeadas para desarrollo
      if (usuario !== 'emerxente' || password !== 'Desarrollo') {
         return throwError(() => ({ status: 401, error: { message: 'Usuario o contraseña incorrectos' } })).pipe(
            delay(300)
         );
      }

      const mockResponse = {
         token: 'mock-jwt-token-serglo-dev-' + Date.now(),
         data: {
            id: 1,
            nombre: 'Emerxente',
            email: 'admin@serglo.dev',
            esadmin: true,
            activo: true
         }
      };

      return of(mockResponse).pipe(
         delay(500),
         tap(response => this.processLoginResponse(response))
      );
   }

   /**
    * Login real contra el backend.
    */
   private realLogin(usuario: string, password: string): Observable<any> {
      const body = new URLSearchParams();
      body.set('login', usuario);
      body.set('password', password);

      const httpOptions = {
         headers: new HttpHeaders({
            'Content-Type': 'application/x-www-form-urlencoded'
         }),
      };

      return this.http.post<any>(`${environment.URL_SERVICIOS}/Auth/login`, body.toString(), httpOptions).pipe(
         tap(response => this.processLoginResponse(response))
      );
   }

   /**
    * Procesa la respuesta de login (tanto real como mock) y almacena usuario + token.
    */
   private processLoginResponse(response: any): void {
      const tokenValue = response.token || response.access_token;

      if (!tokenValue) {
         console.error('🔴 LOGIN - No hay token en la respuesta');
         throw new Error('No token received from backend');
      }

      const userData: Usuario = {
         id: typeof response.data.id === 'string' ? parseInt(response.data.id) : response.data.id,
         login: response.data.email || response.data.admemail || '',
         nombre: response.data.nombre,
         perfil: response.data.esadmin ? 'ADMIN' : 'USER',
         email: response.data.email || response.data.admemail || '',
         observaciones: '',
         activo: response.data.activo === '1' || response.data.activo === 1 || response.data.activo === true
      };

      this.storageService.setItem('usuario', userData, true);
      this.storageService.setItem('access_token', tokenValue, true);

      this.userSubject.next(userData);
      this.isLoggedInSubject.next(true);
   }

   /**
    * Maneja la lógica cuando una sesión expira: limpia datos y redirige a login con un indicador.
    */
   handleSessionExpiration(): void {
      this.storageService.removeItem('usuario');
      this.storageService.removeItem('access_token');
      this.userSubject.next(null);
      this.isLoggedInSubject.next(false);
      this.router.navigate(['/auth/login'], { state: { sessionExpired: true } });
   }

   /**
    * Cierra la sesión. Se borra el token y la información de usuario del localStorage.
    */
   logout(): void {
      this.storageService.removeItem('usuario');
      this.storageService.removeItem('access_token');
      this.userSubject.next(null);
      this.isLoggedInSubject.next(false);
      this.router.navigate(['/auth/login']);
   }

   /**
    * Devuelve el estado de autenticación como booleano, vía BehaviorSubject
    */
   estaLogeadoAsync(): Observable<boolean> {
      return this.isLoggedInSubject.asObservable();
   }

   /**
    * Devuelve el usuario actual como Observable
    */
   getUsuarioAsync(): Observable<Usuario | null> {
      return this.userSubject.asObservable();
   }

   /**
    * Utilidad: permite obtener el token actual de forma directa (sin Observable)
    */
   getToken(): string | null {
      return this.storageService.getItem('access_token', true);
   }

   /**
   * Utilidad: Devuelve el estado de autenticación como booleano de forma directa (sin Observable)
   */
   estaLogeado(): boolean {
      return this.isLoggedInSubject.getValue();
   }

   /**
    * Utilidad: Devuelve el usuario actual de forma directa (sin Observable)
    */
   getUsuario(): Usuario | null {
      return this.userSubject.getValue();
   }

   /**
    * Solicita la recuperación de contraseña enviando un código al email
    */
   solicitarRecuperacion(email: string): Observable<SolicitarRecuperacionResponse> {
      const httpOptions = {
         headers: new HttpHeaders({
            'Content-Type': 'application/json',
         }),
      };

      return this.http.post<SolicitarRecuperacionResponse>(
         `${environment.URL_SERVICIOS}/auth/solicitar-recuperacion`,
         { email },
         httpOptions
      );
   }

   /**
    * Cambia la contraseña de un usuario autenticado
    * Endpoint: Usuario/password
    * El token se incluye automáticamente via AuthTokenInterceptor
    */
   cambiarPasswordConToken(nuevaPassword: string): Observable<any> {
      const body = new URLSearchParams();
      body.set('password', nuevaPassword);

      const httpOptions = {
         headers: new HttpHeaders({
            'Content-Type': 'application/x-www-form-urlencoded'
         }),
      };

      return this.http.post<any>(
         `${environment.URL_SERVICIOS}/Usuario/password`,
         body.toString(),
         httpOptions
      );
   }
}
