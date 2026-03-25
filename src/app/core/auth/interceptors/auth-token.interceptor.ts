import { Injectable } from '@angular/core';
import {
   HttpInterceptor,
   HttpRequest,
   HttpHandler,
   HttpEvent
} from '@angular/common/http';
import { Observable } from 'rxjs';

import { AuthService } from '../services/auth.service';          // Ajustar ruta según tu proyecto
import { ExternalConfService } from '@core/services/external-conf.service';// Ajustar ruta según tu proyecto

@Injectable({
   providedIn: 'root'
})
export class AuthTokenInterceptor implements HttpInterceptor {

   constructor(
      private authService: AuthService,
      private externalConfService: ExternalConfService
   ) { }

   intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {

      console.warn('🟡 AuthTokenInterceptor - URL:', request.url);
      console.warn('🟡 AuthTokenInterceptor - Method:', request.method);
      
      // Verificar si debemos o no inyectar el token
      if (!this.shouldIntercept(request)) {
         console.warn('🟡 AuthTokenInterceptor - SKIP (shouldIntercept = false)');
         return next.handle(request);
      }

      // Obtener el token del AuthService
      const token = this.authService.getToken();
      console.warn('🟡 AuthTokenInterceptor - Token:', token ? 'EXISTS' : 'MISSING');
      
      let modifiedRequest = request;

      // El backend espera el token en el BODY, NO en headers
      // Por eso NO añadimos Authorization header
      
      // Procesar para POST - añadir token al body
      if (request.method.toUpperCase() === 'POST' && token) {
         console.warn('🟡 AuthTokenInterceptor - Llamando handlePostRequest');
         modifiedRequest = this.handlePostRequest(request, token);
      }

      // SOLO SE MUESTRAN DURANTE EL DESARROLLO. En producción DEBUG_HTTP está forzado a false (ver external-conf.service.ts)
      if (this.externalConfService.DEBUG_HTTP) {
         console.warn('==== Interceptor Debug: AuthTokenInterceptor ====');
         console.warn('URL:', modifiedRequest.url);
         console.warn('Method:', modifiedRequest.method);
         console.warn('Should Intercept:', this.shouldIntercept(request));
         console.warn('Token:', token ? 'Present' : 'Missing');
         console.warn('Params:', modifiedRequest.params?.toString());

         const sanitizedBody = this.sanitizeBody(modifiedRequest.body);

         if (sanitizedBody instanceof FormData) {
            console.warn('Body: [FormData]');
            sanitizedBody.forEach((value, key) => {
               console.warn(`   ${key} -> `, value);
            });
         } else {
            console.warn('Body:', sanitizedBody);
         }
      }

      return next.handle(modifiedRequest);
   }

   /**
    * Sanitiza el body de la petición para evitar exponer información sensible en los logs.
    * Actualmente solo maneja FormData y objetos JSON simples. Y solo oculta el campo 'password'.
    */
   private sanitizeBody(body: any): any {
      if (body instanceof FormData) {
         const clonedFormData = new FormData();
         body.forEach((value, key) => {
            if (key === 'password') {
               clonedFormData.append(key, '****');
            } else {
               clonedFormData.append(key, value);
            }
         });
         return clonedFormData;
      } else if (typeof body === 'object' && body !== null) {
         // Para objetos JSON, clona y oculta campos sensibles
         const clonedBody = { ...body };
         if ('password' in clonedBody) {
            clonedBody.password = '****';
         }
         return clonedBody;
      }
      return body;
   }


   /**
    * Decide si interceptar la petición:
    * - Si el request contiene el header 'X-Skip-Token', se salta el token
    * - Si la URL apunta a un fichero, se salta el token
    * - Si la URL es una ruta pública (/public/*), se salta el token
    * - Si la URL es de login/auth, se salta el token
    */
   private shouldIntercept(request: HttpRequest<any>): boolean {
      // 1) Verificar si se ha añadido un header que fuerza el salto del token
      if (request.headers.has('X-Skip-Token')) {
         return false;
      }

      // 2) Verificar si es una ruta pública (sin autenticación)
      const url = request.url.toLowerCase();

      // Rutas públicas genéricas (personaliza según necesidad)
      if (url.includes('/public/')) {
         return false;
      }

      // Rutas de autenticación (no requieren token)
      if (url.includes('/auth/')) {
         return false;
      }

      // 3) Verificar si la URL apunta a un tipo de archivo que exima el uso de token
      const excludedExtensions = ['.pdf', '.jpg', '.jpeg', '.png', '.gif', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.zip', '.rar', '.tar', '.gz', '.7z'];
      const lowerUrl = request.url.toLowerCase();

      if (excludedExtensions.some(ext => lowerUrl.endsWith(ext))) {
         return false;
      }

      return true;
   }

   /**
    * Maneja las peticiones GET añadiendo un nuevo query param 'token'
    */
   private handleGetRequest(request: HttpRequest<any>, token: string): HttpRequest<any> {
      // Agregar param ?token=xxxx
      const updatedParams = request.params.set('token', token);
      return request.clone({
         params: updatedParams
      });
   }

   /**
    * Maneja las peticiones POST añadiendo 'token' al body
    * Soporta FormData y URLSearchParams (application/x-www-form-urlencoded)
    */
   private handlePostRequest(request: HttpRequest<any>, token: string): HttpRequest<any> {
      console.warn('🔵 handlePostRequest - Body type:', typeof request.body);
      console.warn('🔵 handlePostRequest - Body value:', request.body);
      
      // Si el body es FormData
      if (request.body instanceof FormData) {
         const formData = request.body;
         formData.append('token', token);
         console.warn('🔵 FormData - Token añadido');
         return request.clone({ body: formData });
      }
      
      // Si el body es string (URLSearchParams convertido a string)
      if (typeof request.body === 'string') {
         const params = new URLSearchParams(request.body);
         params.set('token', token);
         const newBody = params.toString();
         console.warn('🔵 String body - Nuevo body:', newBody);
         return request.clone({ body: newBody });
      }
      
      // Si no es ninguno de los anteriores, devuelve el request sin modificar
      console.warn('🔴 handlePostRequest - Body NO es FormData ni string, no se añade token');
      return request;
   }
}
