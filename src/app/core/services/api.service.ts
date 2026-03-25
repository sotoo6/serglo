/**
 * API Service
 * Este servicvio se utiliza para encapsular la lógica de comunicación con el backend.
 * Este servicio servirá de base para otros servicios más específicos (por ejemplo, cliente.service.ts, producto.service.ts)
 * que inyectarán ApiService y reutilizaránm su lógica de requests, manejo de errores, cabeceras comunes, etc.
 */

import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { environment } from '@env/environment';
import { ApiResponse } from '@core/models/api-response.model';
import { UTILS } from '@shared/utils/utils';

@Injectable({
   providedIn: 'root'
})

export class ApiService {

   private baseUrl = environment.URL_SERVICIOS; // Ajustar según tu entorno o usar environment
   private UTILS = new UTILS();

   constructor(private http: HttpClient) { }

   /**
    * GET genérico
    * @param endpoint Ruta para la petición GET
    * @returns Observable con la respuesta
    */
   get<T>(endpoint: string): Observable<T> {
      return this.http
         .get<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`)
         .pipe(
            map(response => this.ajustaTipoDatos(response.data)), // Ajustamos los tipos de datos
            catchError(this.handleError)
         );
   }

   /**
    * POST genérico
    * Convierte el body a application/x-www-form-urlencoded para compatibilidad con backend PHP
    * @param endpoint Ruta para la petición POST
    * @param body Datos a enviar en el cuerpo
    * @returns Observable con la respuesta
    */
   post<T>(endpoint: string, body: any): Observable<T> {
      // Convertir body a URLSearchParams para application/x-www-form-urlencoded
      const formBody = this.convertToFormData(body);

      return this.http
         .post<any>(`${this.baseUrl}/${endpoint}`, formBody, {
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
         })
         .pipe(
            map(response => {
               // El backend puede devolver:
               // 1. Con wrapper: { data: [...], error: false, mensaje: "OK" }
               // 2. Sin wrapper: [...] o {...}

               let extractedData = response;

               // Si tiene estructura ApiResponse, extraer data
               if (response && typeof response === 'object' && 'data' in response) {
                  extractedData = response.data;

                  // Si hay token, añadirlo a data
                  if (response.token && extractedData && typeof extractedData === 'object') {
                     (extractedData as { [key: string]: any })['token'] = response.token;
                  }
               }

               return this.ajustaTipoDatos(extractedData); // Ajustamos los tipos de datos
            }),
            catchError(this.handleError)
         );
   }

   /**
    * PUT genérico
    * @param endpoint Ruta para la petición PUT
    * @param body Datos a enviar en el cuerpo
    * @returns Observable con la respuesta
    */
   put<T>(endpoint: string, body: any): Observable<T> {
      return this.http
         .put<ApiResponse<T>>(`${this.baseUrl}/${endpoint}`, body)
         .pipe(
            map(response => response.data),
            catchError(this.handleError)
         );
   }

   /**
    * PATCH genérico
    * @param endpoint Ruta para la petición PATCH
    * @param body Datos parciales a actualizar
    * @returns Observable con la respuesta
    */
   patch<T>(endpoint: string, body: any): Observable<T> {
      const fullUrl = `${this.baseUrl}/${endpoint}`;
      return this.http
         .patch<ApiResponse<T>>(fullUrl, body)
         .pipe(
            map(response => {
               return response.data;
            }),
            catchError((error) => {
               return this.handleError(error);
            })
         );
   }

   /**
    * DELETE genérico
    * @param endpoint Ruta para la petición DELETE
    * @returns Observable con la respuesta
    */
   delete<T>(endpoint: string): Observable<T> {
      const fullUrl = `${this.baseUrl}/${endpoint}`;

      return this.http
         .delete<ApiResponse<T>>(fullUrl)
         .pipe(
            map(response => {
               // Para DELETE, el backend puede devolver null, lo cual es válido
               // Si response es null, devolvemos un objeto vacío como T
               if (response === null || response === undefined) {
                  return {} as T;
               }
               // Si response tiene la estructura ApiResponse, extraemos data
               if (response && typeof response === 'object' && 'data' in response) {
                  return response.data;
               }
               // Si response es cualquier otra cosa, la devolvemos directamente
               return response as T;
            }),
            catchError((error) => {
               return this.handleError(error);
            })
         );
   }

   /**
    * Manejador de errores
    * @param error Objeto de error devuelto por HttpClient
    * @returns Lanza el error para que el componente consumidor lo maneje
    * TODO: Ajustar esto a errores devueltos por el backend
    */
   private handleError(error: HttpErrorResponse) {
      if (error.error instanceof ErrorEvent) {
         // Error del lado del cliente o de red
         console.error('Ocurrió un error:', error.error.message);
      } else {
         // Error devuelto por el servidor
         // Si error.error es un objeto, mostramos el objeto entero. Si es un string, mostramos el string.
         const status = error.status || 'Desconocido';
         const statusText = error.statusText || '';
         const url = error.url || 'URL no disponible';

         if (typeof error.error === 'string') {
            console.error(`Error devuelto por el servidor: ${status}\nBody: ${error.error}`);
         } else {
            console.error(`Error devuelto por el servidor: ${status} ${statusText}\nURL: ${url}`, error.error);
         }
      }
      // return throwError(() => new Error('Error al realizar la petición HTTP. Intente más tarde.'));
      return throwError(() => error);
   }

   /**
    * Convierte un objeto a URLSearchParams para application/x-www-form-urlencoded
    * Maneja objetos anidados y arrays (ej: lineas[0][campo])
    * @param obj Objeto a convertir
    * @param parentKey Clave padre para recursión
    * @returns string con formato URLencoded
    */
   private convertToFormData(obj: any, parentKey: string = ''): string {
      const params = new URLSearchParams();

      const buildParams = (data: any, prefix: string = '') => {
         if (data === null || data === undefined) {
            return;
         }

         if (typeof data === 'object' && !(data instanceof Date)) {
            if (Array.isArray(data)) {
               // Array: lineas[0][campo]
               data.forEach((item, index) => {
                  const key = prefix ? `${prefix}[${index}]` : `${index}`;
                  buildParams(item, key);
               });
            } else {
               // Objeto: campo1, campo2, etc.
               Object.keys(data).forEach(key => {
                  const value = data[key];
                  const newKey = prefix ? `${prefix}[${key}]` : key;
                  buildParams(value, newKey);
               });
            }
         } else {
            // Valor primitivo o Date
            let value = data;
            if (data instanceof Date) {
               // Convertir Date a YYYY-MM-DD
               value = data.toISOString().split('T')[0];
            }
            params.append(prefix, String(value));
         }
      };

      buildParams(obj);
      return params.toString();
   }


   /**
    * Función de que recorre la data de tipo genérico T y ajusta los tipos de datos.
    * Los datos que vienen del backend pueden venir en formato string y necesitamos convertirlos a los tipos de datos correctos.
    * Por ejemplo, si el backend devuelve una fecha en formato string, la convertimos a Date.
    * Los tipo de datos que se pueden convertir son: number, boolean, Date, array y object. (array y object se convierten recursivamente)
    * Cualquier otro tipo de dato se devuelve tal cual, como string quer viene del backend.
    * La información que tenemos que convertir y devolver vienen en response.data
    * @param data Respuesta del backend. La parte de datos.
    * @returns Objeto de tipo T con los tipos de datos ajustados
    */
   private ajustaTipoDatos<T>(data: T): T {
      if (!data) { // FIX: era "if (data)" lo cual siempre devolvía data sin procesar
         return data;
      }

      const convertValue = (value: any): any => {
         // Si es null o undefined, retornamos el valor tal cual
         if (value === null || value === undefined) {
            return value;
         }

         // Si es una cadena, intentamos convertirla
         if (typeof value === 'string') {

            // si es una IP, devolverla tal cual, no convertir a número
            if (this.UTILS.esIP(value)) {
               return value;
            }

            // Intentar convertir a fecha
            if (this.UTILS.esFechaEN(value)) {
               return this.UTILS.fechaStr2Date(value);
            }

            // NO convertir strings vacíos a número (evita "" → 0)
            if (value.trim() === '') {
               return value;
            }

            // NO convertir a número si el string empieza con 0 (códigos postales, teléfonos)
            // Ejemplo: "00225" debe mantenerse como string
            if (value.startsWith('0') && value.length > 1) {
               return value;
            }

            // Intentar convertir a número (solo si NO empieza con 0 y NO está vacío)
            if (!isNaN(Number(value))) {
               return Number(value);
            }

            // Intentar convertir a booleano. Si no es convertible a
            const posibleBoolean = this.UTILS.getBoolean(value); // Si no es convertible a booleano devuelve la cadena
            if (posibleBoolean !== value) {
               return posibleBoolean;
            }

            // Si no es ninguno de los anteriores, devolver la cadena
            return value;
         }

         // Si es un array, convertir cada elemento
         if (Array.isArray(value)) {
            return value.map(item => convertValue(item));
         }

         // Si es un objeto, convertir cada propiedad
         if (typeof value === 'object') {
            const convertedObj: any = {};
            for (const key in value) {
               if (Object.prototype.hasOwnProperty.call(value, key)) {
                  const convertedValue = convertValue(value[key]);
                  // IMPORTANTE: Incluir propiedades null/undefined para mantener estructura del objeto
                  convertedObj[key] = convertedValue;
               }
            }
            return convertedObj;
         }

         return value;
      };

      // Convertir el objeto data completo
      const result = convertValue(data);
      return result;
   }
}
