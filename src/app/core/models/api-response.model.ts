export interface ApiResponse<T> {
   error: boolean;
   nerror: number;
   mensaje: string;
   errores: any; // o un tipo más concreto si lo conoces
   registros: number;
   server: string;
   version: string;
   caducidadToken: number;
   controller: string;
   method: string;
   token?: string;
   data: T;  // puede ser T = objeto o T = objeto[]
   dataarray: boolean;
 }
