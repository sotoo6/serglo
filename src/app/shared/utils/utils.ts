// TERCEROS
declare var $: any; // llamar a funciones jQuery
import { concatMap, filter, from, map, Observable, Observer, ReplaySubject, toArray } from 'rxjs';
import swal, { SweetAlertCustomClass, SweetAlertIcon, SweetAlertResult } from 'sweetalert2';

export class UTILS {
   public EFECTO_CSS_APARICION_CONTENEDORES = 'animated fadeIn fast';

   constructor() {}

   /**
    * @description Convierte un valor dado en un booleano si es posible. Acepta booleanos, números y ciertas cadenas de texto que representan valores verdaderos o falsos.
    *              Los valores de cadena se manejan sin distinción de mayúsculas y minúsculas y se reconocen varias representaciones comunes de verdadero y falso.
    * @param value El valor a convertir en booleano. Puede ser de cualquier tipo, y se intenta interpretar como booleano si es una cadena o número.
    * @returns Devuelve true o false si el valor se puede interpretar claramente como tal. Si el valor no coincide con ninguna interpretación conocida, devuelve el valor original.
    */
   public getBoolean(value: any): boolean | any {
      let valor = value;
      if (typeof value === 'string') valor = valor.toLowerCase();
      switch (valor) {
         case true:
         case 'true':
         case 1:
         case '1':
         case 'on':
         case 'yes':
         case 'si':
            return true;
         case false:
         case 'false':
         case 0:
         case '0':
         case 'off':
         case 'no':
            return false;
         default:
            return value;
      }
   }

   /**
    * @description Convierte un valor a su representación numérica SQL para verdadero o falso.
    * @param value El valor a evaluar, acepta booleanos, números y cadenas representativas de verdadero.
    * @returns Devuelve 1 para valores que representan verdadero; 0 en cualquier otro caso.
    */
   public getBooleanSQL(value: any): number {
      switch (value) {
         case true:
         case 'true':
         case 1:
         case '1':
         case 'on':
         case 'yes':
            return 1;
         default:
            return 0;
      }
   }

   // // funcion auxiliar convertir model en data envio api
   // public convertirEnFormData(obj: any): any {
   //    const formData: any = new FormData();
   //    for (const key in obj) {
   //       if (obj.hasOwnProperty(key)) {
   //          if (typeof obj[key] === 'boolean') {
   //             // formData.append(key, this.getBooleanSQL(obj[key]));
   //             formData.append(key, obj[key] * 1);
   //          } else {
   //             formData.append(key, obj[key]);
   //          }
   //       }
   //    }
   //    return formData;
   // }

   /**
    * @description Convierte un objeto JavaScript en un objeto FormData para su uso en solicitudes HTTP.
    *              Nota PabloG: Función desarrollada por ChatGPT para convertir un objeto en un FormData.
    *                           Realizada en base a la función original más ariba comentada y pasandole los errores que recogí en logs.
    * @param obj El objeto a convertir, que puede contener propiedades de cualquier tipo, incluyendo arrays.
    * @returns Retorna un objeto FormData que representa las propiedades del objeto original. Las propiedades de tipo array se manejan agregando '[]' al nombre de la clave.
    *
    */
   public convertirEnFormData(obj: any): FormData {
      const formData: FormData = new FormData();
      for (const key in obj) {
         if (obj.hasOwnProperty(key)) {
            if (Array.isArray(obj[key])) {
               // Tratar cada elemento del array de forma individual
               obj[key].forEach((item: any) => {
                  formData.append(key + '[]', item);
               });
            } else {
               // Manejo normal para propiedades no array
               formData.append(key, obj[key]);
            }
         }
      }
      return formData;
   }

   /**
    * @description Convierte un objeto en un objeto FormData, adecuado para peticiones HTTP.
    *              Soporta anidación, arrays, y exclusión opcional de cadenas vacías.
    * @param obj El objeto origen que se convertirá en FormData.
    * @param form El objeto FormData existente al cual se añadirán datos, si se pasa; de lo contrario, se crea uno nuevo.
    * @param namespace Un prefijo opcional para los nombres de las claves que ayuda a gestionar la estructura de datos anidados.
    * @param anadirStringVacios Si es true, se incluirán cadenas vacías en el FormData; de lo contrario, se omitirán.
    * @returns Retorna un objeto FormData con las propiedades del objeto original convertidas según sus tipos y estructuras.
    */
   public objectToFormData(obj: any, form: FormData | null = null, namespace: string = '', anadirStringVacios: boolean = false): FormData {
      const fd = form || new FormData();
      let formKey;
      for (const property in obj) {
         if (obj.hasOwnProperty(property)) {
            if (namespace) {
               formKey = namespace + '[' + property + ']';
            } else {
               formKey = property;
            }

            if (obj[property] instanceof Date) {
               // si es una fecha
               fd.append(formKey, this.dateToMysqlFormat(obj[property]));
            } else if (Array.isArray(obj[property])) {
               // si es un array usamos finción arrayObjectsToFormData
               this.arrayObjectsToFormData(obj[property], fd, formKey, anadirStringVacios);
            } else if (typeof obj[property] === 'object' && obj[property] !== null && !(obj[property] instanceof File)) {
               // if the property is an object, but not a File, ni una fecha, use recursivity.
               this.objectToFormData(obj[property], fd, formKey, anadirStringVacios);
            } else if (typeof obj[property] === 'boolean') {
               fd.append(formKey, this.getBooleanSQL(obj[property]).toString());
            } else {
               // si es un string, number, boolean, etc
               // si es null, undefined o string vacío no lo añadimos al formData
               if (obj[property] !== null && obj[property] !== undefined && obj[property] !== '') {
                  fd.append(formKey, obj[property]);
               }
               // si es un string vacío y anadirStringVacios es true, lo añadimos al formData
               if (obj[property] === '' && anadirStringVacios) {
                  fd.append(formKey, obj[property]);
               }
            }
         }
      }
      return fd;
   }

   /**
    * @description Función a la que se le pasa un array de objetos y los mete en el formData, que también
    * se le pasa, en el formato namespace[index][propiedad]
    * @param arrobj Array de objetos a añadir al formData
    * @param formdata FormData preexistente en el que se añadirá cada propiedad de cada objeto del array arrobj
    * @param namespace nombre que se usará al meter las propiedades el objeto en el formData
    * @param anadirStringVacios Si es true, añade al formData las propiedades que sean string vacío
    * @returns Devuevle FormData con todos las propiedades del objeto asñadidas
    */
   public arrayObjectsToFormData(arrobj: any[], formdata: FormData, namespace: string, anadirStringVacios: boolean = false): FormData {
      let fd = formdata || new FormData();
      if (arrobj) {
         arrobj.forEach((item, index) => {
            if (typeof item === 'object') {
               fd = this.objectToFormData(item, fd, `${namespace}[${index}]`, anadirStringVacios);
            } else {
               fd.append(`${namespace}[${index}]`, item);
            }
         });
      }
      return fd;
   }

   /**
    * @description Convierte una cadena de texto en un número si es posible. Devuelve null si la cadena no es convertible.
    * @param input La cadena de texto a convertir en número.
    * @returns Retorna el número convertido si la cadena es un número válido, de lo contrario retorna null.
    */
   public convertStringToNumber(input: string): number | null {
      return input ? (!isNaN(Number(input)) ? Number(input) : null) : null;
   }

   /**
    * @description Convierte un objeto Date a formato de fecha y hora de MySQL.
    * @param d La fecha a convertir.
    * @returns Retorna la fecha en formato 'YYYY-MM-DD HH:MM:SS', adecuado para almacenar en bases de datos MySQL.
    */
   public dateToMysqlFormat(d: Date): string {
      return d.getFullYear() + '-' + this.numberTwoDigits(1 + d.getMonth()) + '-' + this.numberTwoDigits(d.getDate()) + ' ' + this.numberTwoDigits(d.getHours()) + ':' + this.numberTwoDigits(d.getMinutes()) + ':' + this.numberTwoDigits(d.getSeconds());
   }

   /**
    * @description Convierte una fecha en formato 'YYYY-MM-DD HH:MM:SS' a 'DD/MM/YYYY', con opción de incluir la hora.
    * @param cad La cadena de fecha en formato 'YYYY-MM-DD HH:MM:SS'.
    * @param incluirHora Si es true, incluye la hora en el formato de salida 'DD/MM/YYYY HH:MM:SS'.
    * @returns Retorna la fecha en el nuevo formato. Si la cadena original está vacía, retorna una cadena vacía.
    */
   public convertDateFormat(cad: string, incluirHora = false): string {
      let resultado = '';
      if (cad) {
         const dia = cad.split(' ')[0];
         resultado = dia.split('-').reverse().join('/');
         if (incluirHora) {
            const hora = cad.split(' ')[1];
            resultado += ' ' + hora;
         }
      }
      return resultado;
   }

   /**
    * @description Formatea una fecha a partir de un objeto Date o una cadena a los formatos 'DD-MM-YYYY' o 'YYYY-MM-DD',
    *              con opciones adicionales para incluir hora y segundos.
    * @param fecha La fecha a formatear, que puede ser un objeto Date o una cadena.
    * @param formatoSalida El formato de salida deseado, puede ser 'DD-MM-YYYY' o 'YYYY-MM-DD'. Por defecto es 'YYYY-MM-DD'.
    * @param incluirHora Booleano que indica si se debe incluir la hora en el formato de salida. Por defecto es false.
    * @param incluirSegundos Booleano que indica si se deben incluir los segundos en la hora. Por defecto es false.
    * @param separadorFecha Carácter o cadena que se usa como separador en la fecha. Por defecto es '-'.
    * @param separadorHora Carácter o cadena que se usa como separador en la hora. Por defecto es ':'.
    * @returns Retorna la fecha formateada según los parámetros especificados.
    */
   public formateaFecha(fecha: Date | string, formatoSalida: 'DD-MM-YYYY' | 'YYYY-MM-DD' = 'YYYY-MM-DD', incluirHora: boolean = false, incluirSegundos: boolean = false, separadorFecha: string = '-', separadorHora: string = ':'): string {
      if (formatoSalida === 'YYYY-MM-DD') {
         return this.formateaFechaYYYYMMDDHHMM(fecha, incluirHora, incluirSegundos, separadorFecha, separadorHora);
      } else {
         return this.formateaFechaDDMMYYYYHHMM(fecha, incluirHora, incluirSegundos, separadorFecha, separadorHora);
      }
   }

   /**
    * @description Formatea una fecha desde un objeto Date o una cadena a 'YYYY-MM-DD', con opciones para incluir hora y segundos.
    *              La fecha de entrada puede estar en formato inglés o español, y se convierte a inglés antes de procesar.
    * @param fecha La fecha a formatear, acepta tanto objeto Date como cadena. Si es cadena y está en formato español, se convierte a formato inglés antes de procesar.
    * @param incluirHora Si es true, incluye la hora en el formato de salida. Por defecto es false.
    * @param incluirSegundos Si es true y se incluye hora, también incluye los segundos. Por defecto es false.
    * @param separadorFecha Carácter o cadena que se usa para separar los componentes de la fecha. Por defecto es '-'.
    * @param separadorHora Carácter o cadena que se usa para separar los componentes de la hora. Por defecto es ':'.
    * @returns Retorna la fecha formateada en el formato 'YYYY-MM-DD', con hora opcional, según los parámetros.
    */
   public formateaFechaYYYYMMDDHHMM(fecha: Date | string, incluirHora: boolean = false, incluirSegundos: boolean = false, separadorFecha: string = '-', separadorHora: string = ':'): string {
      if (!fecha) {
         return '';
      }
      if (typeof fecha === 'string') {
         if (this.esFechaES(fecha)) {
            fecha = this.fechaEStoEN(fecha);
         }
         fecha = new Date(fecha);
      }
      const separacionEntreFechaYhora = separadorFecha.length > 0 || separadorHora.length > 0 ? ' ' : '';
      return fecha.getFullYear() + separadorFecha + this.padLeft(fecha.getMonth() + 1, 2) + separadorFecha + this.padLeft(fecha.getDate(), 2) + (incluirHora ? separacionEntreFechaYhora + this.padLeft(fecha.getHours(), 2) + separadorHora + this.padLeft(fecha.getMinutes(), 2) + (incluirSegundos ? separadorHora + this.padLeft(fecha.getSeconds(), 2) : '') : '');
   }

   /**
    * @description Formatea una fecha desde un objeto Date o una cadena a 'DD/MM/YYYY', con opciones para incluir hora y segundos.
    *              La fecha de entrada puede estar en formato inglés o español, y se convierte a español antes de procesar.
    * @param fecha La fecha a formatear, acepta tanto objeto Date como cadena. Si es cadena y está en formato inglés, se convierte a formato español antes de procesar.
    * @param incluirHora Si es true, incluye la hora en el formato de salida. Por defecto es false.
    * @param incluirSegundos Si es true y se incluye hora, también incluye los segundos. Por defecto es false.
    * @param separadorFecha Carácter o cadena que se usa para separar los componentes de la fecha. Por defecto es '/'.
    * @param separadorHora Carácter o cadena que se usa para separar los componentes de la hora. Por defecto es ':'.
    * @returns Retorna la fecha formateada en el formato 'DD/MM/YYYY', con hora opcional, según los parámetros.
    */
   public formateaFechaDDMMYYYYHHMM(fecha: Date | string, incluirHora: boolean = false, incluirSegundos: boolean = false, separadorFecha: string = '/', separadorHora: string = ':'): string {
      if (!fecha) {
         return '';
      }
      if (typeof fecha === 'string') {
         if (this.esFechaES(fecha)) {
            fecha = this.fechaEStoEN(fecha);
         }
         fecha = new Date(fecha);
      }
      const separacionEntreFechaYhora = separadorFecha.length > 0 || separadorHora.length > 0 ? ' ' : '';
      return this.padLeft(fecha.getDate(), 2) + separadorFecha + this.padLeft(fecha.getMonth() + 1, 2) + separadorFecha + fecha.getFullYear() + (incluirHora ? separacionEntreFechaYhora + this.padLeft(fecha.getHours(), 2) + separadorHora + this.padLeft(fecha.getMinutes(), 2) + (incluirSegundos ? separadorHora + this.padLeft(fecha.getSeconds(), 2) : '') : '');
   }

   /**
    * @description Verifica si una cadena de texto corresponde a uno de los formatos de fecha estándar en inglés.
    * @param fecha La cadena que contiene la fecha a verificar.
    * @returns Retorna true si la cadena cumple con los formatos "yyyy-mm-dd hh:mm:ss", "yyyy/mm/dd hh:mm:ss", "yyyy-mm-dd" o "yyyy/mm/dd"; false en caso contrario.
    * @example this.utilidadesFechas.esFechaEN('2019-31-12 12:34:56') devuelve true
    * @example this.utilidadesFechas.esFechaEN('2021-12-31 23:59:59') devuelve false
    */
   public esFechaEN(fecha: string): boolean {
      // const regex: RegExp = /^(\d{4})([-\/])(\d{2})\2(\d{2})(\s(\d{2}):(\d{2}):(\d{2}))?$/;
      const regex: RegExp = /^([([12]\d{3}[\/|-](0[1-9]|1[0-2])[\/|-](0[1-9]|[12]\d|3[01])(\s(0[0-9]|1[0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]))?)$/;
      return regex.test(fecha);
   }

   // Devuelve true si fecha está en uno de estos formatos: "dd-mm-yyyy hh:mm:ss", "dd/mm/yyyy hh:mm:ss". "dd-mm-yyyy" y "dd/mm/yyyy"
   /**
    * @description Verifica si una cadena de texto corresponde a uno de los formatos de fecha estándar en español.
    * @param fecha La cadena que contiene la fecha a verificar.
    * @returns Retorna true si la cadena cumple con los formatos "dd-mm-yyyy hh:mm:ss", "dd/mm/yyyy hh:mm:ss", "dd-mm-yyyy" o "dd/mm/yyyy"; false en caso contrario.
    * @example this.utilidadesFechas.esFechaES('01/02/2019 12:34:56') devuelve true
    * @example this.utilidadesFechas.esFechaES('12/31/2021 23:59:59') devuelve false
    */
   public esFechaES(fecha: string): boolean {
      // const regex: RegExp = /((0[1-9]|[12]\d|3[01])[//|-](0[1-9]|1[0-2])[//|-][12]\d{3})$/; // rula pero sin las horas es sin las horas
      const regex: RegExp = /^((0[1-9]|[12]\d|3[01])[\/|-](0[1-9]|1[0-2])[\/|-][12]\d{3}(\s(0[0-9]|1[0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9]))?)$/;
      // otra posible expresión regular par que tb sean validas fechas con año a dos dígitos. Sin probar a fondo.
      // const regex: RegExp = /((0[1-9]|[12]\d|3[01])[//|-](0[1-9]|1[0-2])[//|-]([12]\d{3}|[0-9]\d{1}))$/;
      return regex.test(fecha);
   }

   /**
    * @description Convierte una fecha en formato dd/mm/yyyy a yyyy/mm/dd. Los formatos admitidos de entrada son:
    *              dd/mm/yyyy hh:mm:ss, dd-mm-yyyy hh:mm:ss, dd/mm/yy hh:mm:ss, dd-mm-yy hh:mm:ss y los mismos sin la hora.
    *              Si separador es vacío utiliza el de la fecha de entrada, sino, utiliza el que venga.
    *              Si la fecha no tiene formato válido devuelve retornoSiFechaNoValida.
    * @param fecha Fecha en uno de los formatos admitidos.
    * @param separador Separador de la fecha de salida. Si es vacío utiliza el de la fecha de entrada.
    * @param retornoSiFechaNoValida Valor que devuelve si la fecha no tiene formato válido.
    * @returns Fecha en formato yyyy/mm/dd o yyyy-mm-dd. Con las horas si las tenía.
    * @memberof UtilidadesFechasService
    * @example this.utilidadesFechas.fechaEStoEN('01/02/2019 12:34:56', '-', 'Fecha no válida') devuelve '2019-02-01 12:34:56'
    * @example this.utilidadesFechas.fechaEStoEN('01/02/2019', '-', 'Fecha no válida') devuelve '2019-02-01'
    * @example this.utilidadesFechas.fechaEStoEN('01/02/2019', '', 'Fecha no válida') devuelve '2019/02/01'
    * @example this.utilidadesFechas.fechaEStoEN('2019/01/02', '', 'Fecha no válida') devuelve 'Fecha no válida'
    */
   public fechaEStoEN(fecha: string, separador: string = '', retornoSiFechaNoValida: string = ''): string {
      if (this.esFechaES(fecha)) {
         const partesFecha = fecha.split(/[\/-]/);
         const anio = partesFecha[2];
         const mes = partesFecha[1];
         const dia = partesFecha[0];
         const sep = separador || fecha[2];
         const partesHora = fecha.split(' ')[1] || '';
         return anio + sep + mes + sep + dia + (partesHora ? ' ' + partesHora : '');
      } else {
         return retornoSiFechaNoValida;
      }
   }

   /**
    * @description Convierte una fecha del formato inglés 'YYYY-MM-DD' o 'YYYY/MM/DD' al formato español 'DD/MM/YYYY' o 'DD-MM-YYYY'.
    * @param fecha La cadena que contiene la fecha en formato inglés a convertir.
    * @param separador Opcional. Define el separador a usar en el formato de salida; si está vacío, se usa el mismo separador de la fecha de entrada.
    * @param retornoSiFechaNoValida Opcional. Valor de retorno si la fecha no es válida según el formato inglés esperado. Por defecto, es una cadena vacía.
    * @returns Retorna la fecha convertida al formato español. Si la fecha no es válida, retorna el valor especificado en 'retornoSiFechaNoValida'.
    */
   public fechaENtoES(fecha: string, separador: string = '', retornoSiFechaNoValida: string = ''): string {
      if (this.esFechaEN(fecha)) {
         const dia = fecha.substring(8);
         const mes = fecha.substring(5, 7);
         const anio = fecha.substring(0, 4);
         const sep = separador === '' ? fecha.substring(4, 5) : separador;
         return dia + sep + mes + sep + anio;
      } else {
         return retornoSiFechaNoValida;
      }
   }

   /**
    * @description Función que convierte una cadena en formato "YYYY/MM/DD hh:mm:ss" o "YYYY-MM-DD hh:mm:ss" en un objeto Date válido.
    *              Si la cadena no tiene hora, se le asigna 00:00:00.
    *              Si el formato de la cadena no es válido, devuelve Invalid Date.
    * @param fechaStr Cadena con la fecha en formato "YYYY/MM/DD hh:mm:ss" o "YYYY-MM-DD hh:mm:ss".
    * @returns Objeto Date válido.
    */
   fechaStr2Date(fechaStr: string): Date {
      if (this.esFechaES(fechaStr)) {
         console.log('fechaStr2Date: la fecha es en formato ES');
         fechaStr = this.fechaEStoEN(fechaStr);
      }
      const partes = fechaStr.split(' ');
      const fecha = partes[0].split('/');
      if (fecha.length === 1) {
         fecha[1] = fechaStr.slice(5, 7);
         fecha[2] = fechaStr.slice(8, 10);
      }
      const hora = partes[1] ? partes[1].split(':') : ['00', '00', '00'];
      return new Date(parseInt(fecha[0]), parseInt(fecha[1]) - 1, parseInt(fecha[2]), parseInt(hora[0]), parseInt(hora[1]), parseInt(hora[2]));
   }

   /**
    * @description Función que calcula la diferencia entre dos fechas en segundos, minutos, horas o días. Por defecto lo hace en días.
    * El orden de las fechas es indiferente, pues devuelve valor absoluto.
    * @param fecha1 Una de las fechas de las dos entre las que queremos calcular la diferencia.
    * @param fecha2 La otra de las fechas de las dos entre las que queremos calcular la diferencia.
    * @param unidad Unidad en la que que queremos calcular la diferencia. Pueve valer 'segundos' | 'minutos' | 'horas' | 'dias'.
    * Si no se le pasa valdrá días por defecto
    * @returns Número entero con la diferencia pedida.
    */
   public dateDiff(fecha1: Date, fecha2: Date, unidad: 'segundos' | 'minutos' | 'horas' | 'dias' = 'dias'): number {
      let divisor = 1000; // segundos
      switch (unidad) {
         case 'minutos':
            divisor = 1000 * 60;
            break;
         case 'horas':
            divisor = 1000 * 60 * 60;
            break;
         case 'dias':
            divisor = 1000 * 60 * 60 * 24;
            break;
      }
      return Math.round(Math.abs(fecha2.getTime() - fecha1.getTime()) / divisor);
   }

   /**
    * @description Función que calcula la diferencia entre dos fechas y la devuelve como una cadena de X años, Y meses y Z dias.
    *              Si un parámetro incluirHoras lo indica, además añade H horas y M minutos. Y si otro parámetro incluirSegundos lo indica
    *              añade también S segundos.  Por defecto no incluye horas ni segundos.
    * @param fecha1 Una de las fechas de las dos entre las que queremos calcular la diferencia.
    * @param fecha2 La otra de las fechas de las dos entre las que queremos calcular la diferencia.
    * @param incluirHorasYMinutos Si es true, incluye horas y minutos en la cadena de salida.
    * @param incluirSegundos Si es true, incluye segundos en la cadena de salida.
    * @param formaCorta Si es true, devuelve la cadena de salida en forma corta. Para ello utiliza la función this.segundos2Str (formato: 1A 2M 3d 4h 5m)
    * @param retornoSiIguales Cadena de texto que se devuelve si las fechas son iguales.
    * @returns Cadena de texto con la diferencia pedida.
    * @example dateDiffStr(new Date(2020, 0, 1), new Date(2020, 0, 2)) -> '1 día'
    * @example dateDiffStr(new Date(2020, 0, 1), new Date(2020, 0, 1), false, false, 'Son iguales') -> 'Son iguales'
    */
   public dateDiffStr(fecha1: Date, fecha2: Date, incluirHorasYMinutos: boolean = false, incluirSegundos: boolean = false, formaCorta: boolean = false, retornoSiIguales: string = 'Misma fecha'): string {
      const diff = this.dateDiff(fecha1, fecha2, 'segundos');
      let str = '';
      let resto = diff;

      if (formaCorta) {
         str = this.segundos2Str(resto, true);
      } else {
         const anios = Math.floor(resto / (60 * 60 * 24 * 365));
         if (anios > 0) {
            resto = resto - anios * 60 * 60 * 24 * 365;
         }

         const meses = Math.floor(resto / (60 * 60 * 24 * 30));
         if (meses > 0) {
            resto = resto - meses * 60 * 60 * 24 * 30;
         }

         const dias = Math.floor(resto / (60 * 60 * 24));
         if (dias > 0) {
            resto = resto - dias * 60 * 60 * 24;
         }

         let horas = 0;
         let minutos = 0;
         if (incluirHorasYMinutos) {
            horas = Math.floor(resto / (60 * 60));
            if (horas > 0) {
               resto = resto - horas * 60 * 60;
            }

            minutos = Math.floor(resto / 60);
            if (minutos > 0) {
               resto = resto - minutos * 60;
            }
         }

         if (anios > 0) {
            str += anios + ' año' + (anios > 1 ? 's' : '') + ', ';
         }
         if (meses > 0) {
            if (dias === 0 && horas === 0 && minutos === 0 && resto === 0) {
               // si no hay más unidades, quitamos la última coma si había algo en la cadena y añadimos una 'y'
               str = str.length > 0 ? str.substring(0, str.length - 2) + ' y ' : '';
            }
            str += meses + ' mes' + (meses > 1 ? 'es' : '') + ', ';
         }
         if (dias > 0) {
            if (horas === 0 && minutos === 0 && resto === 0) {
               // si no hay más unidades, quitamos la última coma si había algo en la cadena y añadimos una 'y'
               str = str.length > 0 ? str.substring(0, str.length - 2) + ' y ' : '';
            }
            str += dias + ' día' + (dias > 1 ? 's' : '') + ', ';
         }
         if (horas > 0) {
            if (minutos === 0 && resto === 0 && !formaCorta) {
               // si no hay más unidades, quitamos la última coma si había algo en la cadena y añadimos una 'y'
               str = str.length > 0 ? str.substring(0, str.length - 2) + ' y ' : '';
            }
            str += horas + ' hora' + (horas > 1 ? 's' : '') + ', ';
         }
         if (minutos > 0) {
            if (resto === 0) {
               // si no hay más unidades, quitamos la última coma si había algo en la cadena y añadimos una 'y'
               str = str.length > 0 ? str.substring(0, str.length - 2) + ' y ' : '';
            }
            str += minutos + ' minuto' + (minutos > 1 ? 's' : '') + ', ';
         }
         if (resto > 0 && incluirSegundos) {
            // quitamos la última coma si había algo en la cadena y añadimos una 'y'
            str = str.length > 0 ? str.substring(0, str.length - 2) + ' y ' : '';
            str += resto + ' segundo' + (resto > 1 ? 's' : '') + ', ';
         }
         // quitamos la última coma si había algo en la cadena
         if (str.length > 0) {
            str = str.substring(0, str.length - 2);
         }
      }
      if (str.length === 0) {
         str = retornoSiIguales;
      }
      return str;
   }

   /**
    * @description Función que pasa una cantidad de minutos a una cadena de texto con el formato: 1A 2M 3d 4h 5m
    *              Si alguno de los valores es 0, no se incluye en la cadena de texto
    * @param minutos Cantidad de minutos a convertir
    * @param usarComillasParaMinutos Indica si se usan comillas para los minutos (true) o si se usa letra de minutos (false. Por defecto)
    * @returns Cadena de texto con el formato: 1A 2M 3d 4h 5m (o 1A 2M 3d 4h 5' si usarComillasParaMinutos es true)
    */
   public minutos2Str(minutos: number, usarComillasParaMinutos: boolean = false): string {
      let str = '';
      let resto = minutos;

      const anios = Math.floor(resto / (60 * 24 * 365));
      if (anios > 0) {
         resto = resto - anios * 60 * 24 * 365;
      }

      const meses = Math.floor(resto / (60 * 24 * 30));
      if (meses > 0) {
         resto = resto - meses * 60 * 24 * 30;
      }

      const dias = Math.floor(resto / (60 * 24));
      if (dias > 0) {
         resto = resto - dias * 60 * 24;
      }

      const horas = Math.floor(resto / 60);
      if (horas > 0) {
         resto = resto - horas * 60;
      }

      if (anios > 0) {
         str += anios + 'A ';
      }
      if (meses > 0) {
         str += meses + 'M ';
      }
      if (dias > 0) {
         str += dias + 'd ';
      }
      if (horas > 0) {
         str += horas + 'h ';
      }
      if (resto > 0) {
         str += usarComillasParaMinutos ? this.redondear(resto, 1) + "' " : this.redondear(resto, 1) + 'm ';
      }
      return str.trim();
   }

   /**
    * @description Función que pasa una cantidad de segundos a una cadena de texto con el formato: 1A 2M 3d 4h 5m 6s
    *              Si alguno de los valores es 0, no se incluye en la cadena de texto
    * @param segundos Cantidad de segundos a convertir
    * @param usarComillasParaMinutosYSegundos Indica si se usan comillas para los minutos y segundos (true, por defecto) o si se usa letra de minutos y segundos (false)
    * @returns Cadena de texto con el formato: 1A 2M 3d 4h 5m 6s (o 1A 2M 3d 4h 5' 6" si usarComillasParaMinutosYSegundos es true)
    */
   public segundos2Str(segundos: number, usarComillasParaMinutosYSegundos: boolean = true): string {
      let str = '';
      let resto = segundos;

      const anios = Math.floor(resto / (60 * 60 * 24 * 365));
      if (anios > 0) {
         resto = resto - anios * 60 * 60 * 24 * 365;
      }

      const meses = Math.floor(resto / (60 * 60 * 24 * 30));
      if (meses > 0) {
         resto = resto - meses * 60 * 60 * 24 * 30;
      }

      const dias = Math.floor(resto / (60 * 60 * 24));
      if (dias > 0) {
         resto = resto - dias * 60 * 60 * 24;
      }

      const horas = Math.floor(resto / (60 * 60));
      if (horas > 0) {
         resto = resto - horas * 60 * 60;
      }

      const minutos = Math.floor(resto / 60);
      if (minutos > 0) {
         resto = resto - minutos * 60;
      }

      if (anios > 0) {
         str += anios + 'A ';
      }
      if (meses > 0) {
         str += meses + 'M ';
      }
      if (dias > 0) {
         str += dias + 'd ';
      }
      if (horas > 0) {
         str += horas + 'h ';
      }

      if (minutos > 0) {
         str += usarComillasParaMinutosYSegundos ? minutos + "' " : minutos + 'm ';
      }
      if (resto > 0) {
         str += usarComillasParaMinutosYSegundos ? this.redondear(resto, 1) + '" ' : this.redondear(resto, 1) + 's ';
      }
      return str.trim();
   }

   /**
    * @description Función que devuelve una cadena de texto indicando el tiempo que ha pasado desde la fecha pasada como argumento hasta el momento actual.
    * @param fecha La fecha de la que queremos saber cuánto tiempo ha pasado.
    * @param strPrefijo Prefijo que se añade a la cadena de texto que se devuelve. Por defecto es 'hace ' (para sacar frases como 'hace casi 2 minutos')
    * @returns Cadena de texto indicando el tiempo que ha pasado desde la fecha pasada como argumento hasta el momento actual.
    */
   public haceCuantoTiempoStr(fecha: Date, strPrefijo: string = 'hace '): string {
      const now = new Date();
      const diff = this.dateDiff(fecha, now, 'segundos');
      if (diff < 0) {
         return 'en el futuro';
      } else if (diff < 60) {
         return strPrefijo + 'unos segundos';
      } else if (diff < 90) {
         return strPrefijo + 'algo más de un minuto';
      } else if (diff < 120) {
         return strPrefijo + 'casi 2 minutos';
      } else if (diff < 3600) {
         const minutos = Math.round(diff / 60);
         return strPrefijo + `unos ${minutos} minutos`;
      } else if (diff < 5400) {
         return strPrefijo + 'algo más de una hora';
      } else if (diff < 7200) {
         return strPrefijo + 'casi 2 horas';
      } else if (diff < 86400) {
         const horas = Math.round(diff / 3600);
         return strPrefijo + `unas ${horas} horas`;
      } else if (diff < 129600) {
         return strPrefijo + 'más de un día';
      } else if (diff < 172800) {
         return strPrefijo + 'casi dos días';
      } else if (diff < 2592000) {
         const dias = Math.round(diff / 86400);
         return strPrefijo + `unos ${dias} días`;
      } else if (diff < 3888000) {
         return strPrefijo + 'más de un mes';
      } else if (diff < 5184000) {
         return strPrefijo + 'casi dos meses';
      } else if (diff < 31536000) {
         const meses = Math.round(diff / 2592000);
         return strPrefijo + `unos ${meses} meses`;
      } else if (diff < 47304000) {
         return strPrefijo + 'más de un año';
      } else if (diff < 63158400) {
         return strPrefijo + 'casi dos años';
      } else {
         const anios = Math.round(diff / 31536000);
         return strPrefijo + `unos ${anios} años`;
      }
   }

   /**
    * @description Función que devuelve otra fecha partiendo de una dada a la que se le suma una cantidad de segundos, minutos, horas, días, meses, o años.
    * Por defecto lo hace en días.
    * @param fecha La fecha origen de la que partimos. NO se modifica.
    * @param cantidad Número entero de <unidades> que en la que vamos a incrementar la <fecha>. Puede ser negativo.
    * @param unidad Unidad en la que queremos trabajar para añadir <cantidad> a <fecha>.
    * Pueve valer 'segundos' | 'minutos' | 'horas' | 'dias' | 'meses' | 'años'. Si no se le pasa valdrá días por defecto
    * @returns Fecha resultados de sumar <cantidad> de <unidad> a <fecha>.
    */
   public dateAdd(fecha: Date, cantidad: number, unidad: 'segundos' | 'minutos' | 'horas' | 'dias' | 'meses' | 'años' = 'dias'): Date {
      let retorno = new Date();
      switch (unidad) {
         case 'minutos':
            retorno.setMinutes(fecha.getMinutes() + cantidad);
            break;
         case 'horas':
            retorno.setHours(fecha.getHours() + cantidad);
            break;
         case 'dias':
            retorno.setDate(fecha.getDate() + cantidad);
            break;
         case 'meses':
            retorno.setMonth(fecha.getMonth() + cantidad);
            break;
         case 'años':
            retorno.setFullYear(fecha.getFullYear() + cantidad);
            break;
      }
      return retorno;
   }

   /**
    * @description Devuelve el nombre del día de la semana de una fecha
    * @param fecha La fecha a para la que devolver el nombre del día de la semana
    * @returns String con el nombre del día de la semana
    */
   public diaSemanaFecha(fecha: Date): string {
      return ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'][fecha.getDay()];
   }

   /**
    * @description Devuelve la primeta letra del nombre del día de la semana de una fecha (X para Miércoles)
    * @param fecha La fecha a para la que devolver el nombre del día de la semana
    * @returns String con el nombre del día de la semana
    */
   public diaSemanaFechaAbreviado(fecha: Date): string {
      return ['D', 'L', 'M', 'X', 'J', 'V', 'S'][fecha.getDay()];
   }

   /**
    * @description Devuelve la fecha del primer día del año
    * @param ano Año para el que devolver el primer día
    * @returns Date con el primer día del año
    */
   public getPrimerDiaAno(ano: number): Date {
      return new Date(ano, 0, 1);
   }

   /**
    * @description Devuelve la fecha del último día del año
    * @param ano Año para el que devolver el último día
    * @returns Date con el último día del año
    */
   public getUltimoDiaAno(ano: number): Date {
      return new Date(ano, 11, 31);
   }

   /**
    * @description Devuelve la fecha del primer día del trimestre de una fecha
    * @param fecha Fecha para la que devolver el primer día del trimestre
    * @returns Date con el primer día del trimestre
    * @example getPrimerDiaTrimestre(new Date(2018, 0, 1)) // 1 de enero de 2018
    */
   public getPrimerDiaTrimestre(fecha: Date): Date {
      let mes = fecha.getMonth();
      let ano = fecha.getFullYear();
      if (mes < 3) {
         mes = 0;
      } else if (mes < 6) {
         mes = 3;
      } else if (mes < 9) {
         mes = 6;
      } else {
         mes = 9;
      }
      return new Date(ano, mes, 1);
   }

   /**
    * @description Devuelve la fecha del úlitmo día del trimestre de una fecha
    * @param fecha Fecha para la que devolver el úlitmo día del trimestre
    * @returns Date con el úlitmo día del trimestre
    * @example getUltimoDiaTrimestre(new Date(2018, 0, 1)) // 31 de marzo de 2018
    */
   public getUltimoDiaTrimestre(fecha: Date): Date {
      let mes = fecha.getMonth();
      let ano = fecha.getFullYear();
      if (mes < 3) {
         mes = 2;
      } else if (mes < 6) {
         mes = 5;
      } else if (mes < 9) {
         mes = 8;
      } else {
         mes = 11;
      }
      return new Date(ano, mes, this.getUltimoDiaMes(new Date(ano, mes, 1)).getDate());
   }

   /**
    * @description Devuelve la fecha del primer día del mes
    * @param fecha Fecha para la que devolver el primer día del mes de esa fecha (se ignora el día)
    * @returns Date con el primer día del mes
    * @example getPrimerDiaMes(new Date(2018, 11, 31)) devolverá 1 de diciembre de 2018
    */
   public getPrimerDiaMes(fecha: Date): Date {
      return new Date(fecha.getFullYear(), fecha.getMonth(), 1);
   }

   /**
    * @description Devuelve la fecha del último día del mes
    * @param fecha Fecha para la que devolver el último día del mes de esa fecha (se ignora el día)
    * @returns Date con el último día del mes
    * @example getUltimoDiaMes(new Date(2018, 11, 1)) devolverá 31 de diciembre de 2018
    */
   public getUltimoDiaMes(fecha: Date): Date {
      return new Date(fecha.getFullYear(), fecha.getMonth() + 1, 0);
   }

   /**
    * @description Devuelve la fecha del primer día de la semana de una fecha
    * @param fecha Fecha para la que devolver el primer día de la semana
    * @returns Date con el primer día de la semana
    * @example getPrimerDiaSemana(new Date(2023, 0, 31)) devolverá 30 de Enero de 2023
    */
   public getPrimerDiaSemana(fecha: Date): Date {
      let diaSemana = fecha.getDay() - 1;
      if (diaSemana === -1) {
         diaSemana = 0;
      }
      return this.dateAdd(fecha, -diaSemana, 'dias');
   }

   /**
    * @description Devuelve la fecha del último día de la semana de una fecha
    * @param fecha Fecha para la que devolver el último día de la semana
    * @returns Date con el último día de la semana
    * @example getUltimoDiaSemana(new Date(2023, 0, 31)) devolverá 5 de Febrero de 2023
    */
   public getUltimoDiaSemana(fecha: Date): Date {
      let diaSemana = fecha.getDay() - 1;
      if (diaSemana === -1) {
         diaSemana = 0;
      }
      return this.dateAdd(fecha, 6 - diaSemana, 'dias');
   }

   /**
    * @description Devuelve la fecha y hora local en formato ISO (yyyy-mm-ddThh:mm)
    * @returns String con la fecha y hora local en formato ISO (yyyy-mm-ddThh:mm)
    */
   public getFechaYHoraActual() {
      const fecha = new Date();
      // Obtenemos el desplazamiento de zona horaria en minutos y lo convertimos a milisegundos
      const tzOffset = fecha.getTimezoneOffset() * 60000;
      // Ajustamos la fecha a la zona horaria local sumando el desplazamiento. Nota: getTimezoneOffset() devuelve un valor negativo para zonas horarias por delante de UTC, por lo que sumarlo en realidad ajusta la fecha correctamente
      const fechaLocal = new Date(fecha.getTime() - tzOffset);
      // Convertimos a formato ISO y recortamos para ajustarnos al formato de datetime-local
      const fechaString = fechaLocal.toISOString().slice(0, 16);
      return fechaString;
   }

   /**
    * @description Devuelve la fecha de hoy en formato ISO (yyyy-mm-dd)
    * @returns String con la fecha de hoy en formato ISO (yyyy-mm-dd)
    */
   getFechaHoy(): string {
      const fechaHoy = new Date();
      const dia = fechaHoy.getDate();
      const mes = fechaHoy.getMonth() + 1;
      const anio = fechaHoy.getFullYear();
      return `${anio}-${mes < 10 ? '0' + mes : mes}-${dia < 10 ? '0' + dia : dia}`;
   }

   /**
    * @description Devuelve la fecha y hora que se le pase en formato '23 de julio de 2024 y son las 08:30 horas' (en español)
    *              La parte de la hora es opcional
    * @param inclcuirHora Indica si se debe incluir la hora en el resultado. Optional (por defecto false)
    * @param fecha Fecha para la que devolver la frase con la fecha y hora. Opcional (por defecto la fecha y hora actual)
    * @returns String con la fecha y hora actual en formato '23 de julio de 2024 y son las 08:30 horas'
    * @example getFechaYHoraActualStr(true) // '23 de julio de 2024 y son las 08:30 horas'
    * @example getFechaYHoraActualStr(false) // '23 de julio de 2024'
    */
   public getFraseFechaYHora(inclcuirHora: boolean = false, fecha: Date = new Date()): string {
      const meses: string[] = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
      const dia = fecha.getDate();
      const mes = fecha.getMonth();
      const anio = fecha.getFullYear();
      const hora = fecha.getHours();
      const minutos = fecha.getMinutes();
      let retorno = `${dia} de ${meses[mes]} de ${anio}`;
      if (inclcuirHora) {
         retorno += ` y son las ${hora < 10 ? '0' + hora : hora}:${minutos < 10 ? '0' + minutos : minutos} horas`;
      }
      return `${dia} de ${meses[mes]} de ${anio} y son las ${hora}:${minutos < 10 ? '0' + minutos : minutos} horas`;
   }

   /**
    * @description Pasa un objeto a JSON pero formateando fecha que haya para luego, con función JSON2Object porder recuperarlas
    *              Para usar en conjunto con función contraria JSON2Object
    * @param obj Objeto a pasar a JSON
    * @param formatoFechas Formato de fecha a usar en el JSON (DD-MM-YYYY o YYYY-MM-DD)
    * @returns String con el objeto en formato JSON
    * @example object2JSON({nombre: 'Pepe', fechaNacimiento: new Date(1980, 0, 1)}) // '{"nombre":"Pepe","fechaNacimiento":"1980-01-01"}'
    */
   public object2JSON(obj: any, formatoFechas: 'DD-MM-YYYY' | 'YYYY-MM-DD' = 'YYYY-MM-DD'): string {
      const replacer = (key: string, val: any) => {
         // console.log(key, typeof(val)); // curioso ... en propiedad tipo Date esto da 'string' .. parece que viene ya parseado al llegar aquí
         if (typeof val === 'string' && this.esFechaEN(val)) {
            // console.log('object2JSON val es fechaEn', val);
            const objDate = this.fechaStr2Date(val);
            // console.log('object2JSON::objDate ->', objDate);
            const strDate = this.formateaFecha(objDate, formatoFechas, true, true, '-');
            // console.log('object2JSON::strDate ->', strDate);
            return strDate;
         } else {
            return val;
         }
      };
      try {
         return JSON.stringify(obj, replacer);
      } catch (error) {
         return '';
      }
   }

   /**
    * @description Pasa un JSON a objeto conviertiendo en objeto Date aquellos campos con formato 'DD-MM-YYYY' o 'YYYY-MM-DD'
    *              También convierte a number aquellos campos que sean cadenas numéricas
    *             También convierte a boolean aquellos campos que sean cadenas 'true' o 'false' o '0' o '1'
    *              Para usar en conjunto con función contraria object2JSON
    * @param json String con el JSON a convertir
    * @returns Objeto con el JSON convertido
    * @example JSON2Object('{"nombre":"Pepe","fechaNacimiento":"1980-01-01"}') // {nombre: 'Pepe', fechaNacimiento: Date(1980, 0, 1)}
    */
   public JSON2Object(json: string): any {
      if (!json) {
         console.error('JSON2Object ERROR: param json vacio');
         return null;
      }

      const reviver = (key: string, val: any) => {
         if (typeof val === 'string' && (this.esFechaEN(val) || this.esFechaES(val))) {
            // console.log('JSON2Object::val es fecha ->', val);
            return this.fechaStr2Date(val);
         } else if (!isNaN(val)) {
            return this.convertStringToNumber(val);
         } else {
            return this.getBoolean(val); // getboolean devuelve valor booleano si puede convertir a booleano y el valor pasado si no
         }
      };
      try {
         return JSON.parse(json, reviver);
      } catch (error) {
         console.error('JSON2Object ERROR:', error);
         return null;
      }
   }

   /**
    * @description Convierte un número en formato español (con coma decimal) a formato inglés (con punto decimal).
    *              Cambia todos los puntos por comas y luego, si tenía coma decimal inicialmente, última aparición de coma por punto
    * @param strNumberES String con número en formato español
    * @returns String con número en formato inglés
    * @example strES2NumberStrEN('1.234,56') // '1,234.56'
    */
   public numberStrES2NumberStrEN(strNumberES: string): string {
      let strNumberEN: string;

      // nos quedamos con si hay o no coma decimal
      const hayComaDecimal: boolean = strNumberES.lastIndexOf(',') !== -1;
      // Cambiamos todos los puntos por comas
      strNumberEN = strNumberES.replace(new RegExp('.', 'g'), ',');

      // Cambiamos última aparición de una coma por un punto si hay que hacerlo
      if (hayComaDecimal) {
         const arrPartes = strNumberEN.split(',');
         const parteDecimal = arrPartes.pop(); // quitamos y devolvemos ulitmo elemento del array (lo que haya después de la úlitma coma)
         strNumberEN = arrPartes.join(',') + '.' + parteDecimal;
      }
      return strNumberEN;
   }

   /**
    * @description Redondea un número a un número de decimales dado por un parámetro en formato 0.5, 0.25, 0.1, 0.05, 0.01, etc.
    * @param num Número a redondear
    * @param redondearA Número de decimales a redondear (0.5, 0.25, 0.1, 0.05, 0.01, etc.)
    * @returns Número redondeado
    * @example redondear(1.234, 0.5) // 1.5
    */
   public redondear(num: number, redondearA: number = 0.5): number {
      const multiplicador = 1 / redondearA;
      return Math.round(num * multiplicador) / multiplicador;
   }

   /**
    * @description Quita los acentos de una cadena de texto
    * @param str Cadena de texto a la que quitar los acentos
    * @returns Cadena de texto sin acentos
    * @example removeAccents('áéíóúÁÉÍÓÚñÑ') // 'aeiouAEIOUnN'
    */
   public removeAccents(str: string): string {
      return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
   }

   /**
    * @description Formatea un número de bytes a KB, MB, GB, etc. con el número de decimales indicado
    *              Unidades: Bytes, KB, MB, GB, TB, PB, EB, ZB, YB
    * @param bytes Número de bytes a formatear
    * @param decimals Número de decimales a mostrar. Por defecto 2.
    * @returns String con el número de bytes formateado incluyendo la unidad (KB, MB, GB, etc.)
    * @example formatBytes(123456789) // '117.74 MB'
    */
   public formatBytes(bytes: number, decimals: number = 2): string {
      if (bytes === 0) {
         return '0 Bytes';
      }
      const k = 1024;
      const dm = decimals;
      const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      const cantidad = bytes / Math.pow(k, i);
      const multi = Math.pow(10, dm);
      // console.log('toString: ', (Math.round(cantidad * multi) / multi ).toFixed(dm).toString());
      // console.log('parseFloat: ', parseFloat(( Math.round(cantidad * multi) / multi ).toFixed(dm)));
      // return parseFloat(( Math.round(cantidad * multi) / multi ).toFixed(dm)) + ' ' + sizes[i];
      return (Math.round(cantidad * multi) / multi).toFixed(dm).toString() + ' ' + sizes[i];
   }

   /**
    * @description Función que realiza un clonado profundo de un array o array de objetos u objeto rompiendo las
    * referencias que se generan en un copiado normal, incluyendo los tipos de datos no primitivos.
    * Recorre recursivamente el objeto o array de objetos en profundidad. Es mejor que el uso de
    * JSON.parse(JSON.stringify(arr)) porque no perdemos los tipos de datos complejos, como Date, por ejemplo.
    * @param source Array o Array de objetos fuente
    * @param cloneObject Objeto clonado. Parámetro opcional para devoler aquí el array o array de objetos clonado.
    * @returns Devuelve el array o array de objetos clonado
    */
   public deepClone(source: any | any[], cloneObject: any | any[] = {}): any | any[] {
      if (typeof source !== 'object') {
         return source;
      }
      if (source === null) {
         return null;
      }
      if (source === undefined) {
         return undefined;
      }

      // Source is an array
      if (Array.isArray(source)) {
         cloneObject = [];

         source.forEach((item, index) => {
            if (typeof item === 'object') {
               cloneObject[index] = this.deepClone(item);
            } else {
               cloneObject[index] = item;
            }
         });
      }
      // Source is another type of object
      else {
         Object.keys(source).forEach(key => {
            if (source[key] instanceof Date) {
               cloneObject[key] = new Date(source[key].getTime());
            } else if (typeof source[key] === 'object') {
               cloneObject[key] = this.deepClone(source[key]);
            } else {
               cloneObject[key] = source[key];
            }
         });
      }

      return cloneObject;
   }

   /**
    * @description Función que devuelve el parámetro lightColor o el parámetro darkColor en función de la luminancia
    * del color de fondo que se le pase en bgColor. Si bgColor es claro devuelve darkColor y si es oscuro devuelve lightColor.
    * @param bgColor Color de fondo para calcular su luminancia, en hexadecimal. Puede ser con o sin el #.
    * @param lightColor Color a devolver para bgColor oscuro. Lo devuelve la cadena tal cual se le pase.
    * @param darkColor Color a devolver para bgColor claro. Lo devuelve la cadena tal cual se le pase.
    * @returns darkColor o lightColor según el bgColor sea claro u oscuro respectivamente.
    * @example getTextColorBasedOnBgColor('#ffffff', 'white', 'black') // 'black'
    * @example getTextColorBasedOnBgColor('#000000', 'white', 'black') // 'white'
    */
   getTextColorBasedOnBgColor(bgColor: string, lightColor: string, darkColor: string): string {
      let retorno = darkColor;
      if (bgColor) {
         const color = bgColor.charAt(0) === '#' ? bgColor.substring(1, 7) : bgColor;
         const r = parseInt(color.substring(0, 2), 16); // hexToR
         const g = parseInt(color.substring(2, 4), 16); // hexToG
         const b = parseInt(color.substring(4, 6), 16); // hexToB
         const uicolors = [r / 255, g / 255, b / 255];
         const c = uicolors.map(col => {
            if (col <= 0.03928) {
               return col / 12.92;
            }
            return Math.pow((col + 0.055) / 1.055, 2.4);
         });
         const L = 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
         // return (L > 0.179) ? darkColor : lightColor;
         retorno = L > 0.215 ? darkColor : lightColor;
      }
      return retorno;
   }

   /**
    * @description Función que devuelve un color en hexadecimal que exista en una clase css pasada como parámetro
    *              La función toma como parámetro el nombre de la clase CSS a buscar, y devuelve el valor de la propiedad
    *              indicada en el parámetro "propiedades". Si no se indica ninguna propiedad (propiedades = []), se devuelve el valor de la
    *              propiedad "color" si está definida en esa clase, o el valor de la propiedad "background-color" si no.
    *              Si ninguna de las dos propiedades está definida en la clase, la función devuelve una cadena vacía.
    * @param className Nombre de la clase CSS a buscar
    * @param propiedades Array con el nombre de las propiedades CSS a buscar. Si no se indica ninguna propiedad, se devuelve el valor de la
    *                    propiedad "color" si está definida en esa clase, o el valor de la propiedad "background-color" si no.
    * @returns string con el valor de la propiedad CSS indicada en el parámetro "propiedades" de la clase CSS indicada en el parámetro "className".
    *          Si no se encuentra la clase CSS indicada en el parámetro "className", o si no se encuentra la propiedad CSS indicada en el parámetro
    *          "propiedades", la función devuelve una cadena vacía.
    * @example getHexColorFromClass('text-primary', ['color']) // devuelve el color de la clase text-primary
    * @example getHexColorFromClass('text-primary', ['background-color']) // devuelve el color de fondo de la clase text-primary
    * @example getHexColorFromClass('text-primary', ['color', 'background-color']) // devuelve el color de la clase text-primary si está definido, o el color de fondo si no
    * @example getHexColorFromClass('text-primary') // devuelve el color de la clase text-primary si está definido, o el color de fondo si no
    */
   getHexColorFromClass(className: string, propiedades: ['color'] | ['background-color'] | ['color', 'background-color'] | [] = []): string {
      const elements = document.getElementsByClassName(className);
      let colorPropertyNames = ['color', 'background-color'];
      if (propiedades.length > 0) {
         colorPropertyNames = propiedades;
      }

      const componentToHex = (c: number): string => {
         const hex = c.toString(16);
         return hex.length === 1 ? '0' + hex : hex;
      };

      const rgbToHex = (r: number, g: number, b: number): string => {
         return '#' + componentToHex(r) + componentToHex(g) + componentToHex(b);
      };

      for (let i = 0; i < elements.length; i++) {
         // console.log(i, elements[i]);
         const styles = window.getComputedStyle(elements[i]);
         for (let j = 0; j < colorPropertyNames.length; j++) {
            const colorPropertyValue = styles.getPropertyValue(colorPropertyNames[j]);
            // console.log(colorPropertyNames[j], colorPropertyValue);
            if (colorPropertyValue) {
               if (colorPropertyValue.startsWith('rgb')) {
                  const rgbValues = colorPropertyValue
                     .substring(4, colorPropertyValue.length - 1)
                     .split(',')
                     .map(v => parseInt(v.trim(), 10));
                  const hexValue = rgbToHex(rgbValues[0], rgbValues[1], rgbValues[2]);
                  return hexValue;
               } else {
                  return colorPropertyValue;
               }
            }
         }
      }
      return '';
   }

   /**
    * @description Función que devuelve el parámetro lightColor o el parámetro darkColor en función de la luminancia
    *              del color un color basado en el color de una clase de css.
    *              La función detecta
    *              El nivel de contraste se especifica como un número positivo o negativo,
    *              donde valores positivos aumentan el brillo del nuevo color y valores negativos lo disminuyen.
    *              El valor del contraste puede ser cualquier número real entre 0 y 1,
    *              donde 0 representa ausencia de contraste (color idéntico al original)
    *              y 1 representa máximo contraste (blanco o negro puro).
    * @param colorOriginal Color original en formato hexadecimal
    * @param claseBootstrap Clase de bootstrap que contiene el color
    * @param contraste Nivel de contraste deseado
    * @returns string Color en formato hexadecimal
    * @example this.getContrastColor( 'bg-primary', 0.5 ); // devuelve al del estilo a #808080
    */
   getTextColorBasedOnCssClassBgColor(claseCss: string, lightColor: string, darkColor: string): string {
      const color = this.getHexColorFromClass(claseCss, ['background-color']);
      if (!color) {
         return '#ffffff';
      }
      return this.getTextColorBasedOnBgColor(color, lightColor, darkColor);
   }

   /**
    * @description Función que devuelve un color hexadecimal que es el resultado de mezclar el color base con el tono.
    *              El tono es el del color toneColor. La saturación y luminancia son la media de las de baseColor y toneColor.
    * @param baseColor Color base en formato hexadecimal
    * @param toneColor Color tono en formato hexadecimal
    * @returns string Color en formato hexadecimal
    * @example console.log(this.changeColorTone('#ffffff', '#80ff80')); // devuelve #cfefef
    */
   changeColorTone(baseColor: string, toneColor: string): string {
      const baseHSL = this.hexToHSL(baseColor);
      // console.log(`HSL de baseColor ${baseColor}`, baseHSL);
      const sbase = baseHSL[1];
      const lbase = baseHSL[2];
      const toneHSL = this.hexToHSL(toneColor);
      const stone = toneHSL[1];
      const ltone = toneHSL[2];
      // console.log(`HSL de toneColor ${toneColor}`, toneHSL);
      const htone = toneHSL[0];
      const newColor = this.hslToHex(htone, (sbase + stone) / 2, (lbase + ltone) / 2);
      // const newColor = this.hslToHex(htone, (sbase + stone) / 2, lbase);
      // console.log('newColor', newColor);
      return newColor;
   }

   /**
    * @description Función que devuelve array con los valores HSL de un color en formato hexadecimal.
    * @param hex Color en formato hexadecimal
    * @returns [number, number, number] Array con los valores HSL
    * @example console.log(this.hexToHSL('#ffffff')); // devuelve [0, 0, 100]
    * @example console.log(this.hexToHSL('#000000')); // devuelve [0, 0, 0]
    * @example console.log(this.hexToHSL('#808080')); // devuelve [0, 0, 50]
    * @example console.log(this.hexToHSL('#ff0000')); // devuelve [0, 100, 50]
    * @example console.log(this.hexToHSL('#00ff00')); // devuelve [120, 100, 50]
    * @example console.log(this.hexToHSL('#0000ff')); // devuelve [240, 100, 50]
    */
   hexToHSL(hex: string): [number, number, number] {
      // Convertir el color hexadecimal a valores RGB
      const r = parseInt(hex.substr(1, 2), 16) / 255;
      const g = parseInt(hex.substr(3, 2), 16) / 255;
      const b = parseInt(hex.substr(5, 2), 16) / 255;

      // Obtener los valores mínimo y máximo de RGB
      const cmin = Math.min(r, g, b);
      const cmax = Math.max(r, g, b);
      const delta = cmax - cmin;

      let hue = 0;
      let saturation = 0;
      let lightness = (cmax + cmin) / 2;

      // Si el color no es gris
      if (delta !== 0) {
         // Calcular la saturación
         saturation = delta / (1 - Math.abs(2 * lightness - 1));

         // Calcular el matiz
         if (cmax === r) {
            hue = ((g - b) / delta) % 6;
         } else if (cmax === g) {
            hue = (b - r) / delta + 2;
         } else {
            hue = (r - g) / delta + 4;
         }

         // Convertir a grados
         hue = Math.round(hue * 60);

         // Asegurarse de que el matiz sea positivo
         if (hue < 0) hue += 360;
      }

      // Convertir la saturación y la luminosidad a porcentajes y redondear
      saturation = Math.round(saturation * 100);
      lightness = Math.round(lightness * 100);

      // Devolver los valores HSL en un array
      return [hue, saturation, lightness];
   }

   /**
    * @description Función que devuelve un color en formato hexadecimal a partir de los valores HSL.
    * @param h Valor H (Tono o Matiz)
    * @param s Valor S (Saturación)
    * @param l Valor L (Luminancia)
    * @returns string Color en formato hexadecimal
    * @example console.log(this.hslToHex(0, 0, 100)); // devuelve #ffffff
    * @example console.log(this.hslToHex(0, 0, 0)); // devuelve #000000
    * @example console.log(this.hslToHex(0, 0, 50)); // devuelve #808080
    * @example console.log(this.hslToHex(0, 100, 50)); // devuelve #ff0000
    * @example console.log(this.hslToHex(120, 100, 50)); // devuelve #00ff00
    * @example console.log(this.hslToHex(240, 100, 50)); // devuelve #0000ff
    */
   hslToHex(h: number, s: number, l: number): string {
      s /= 100;
      l /= 100;

      const c = (1 - Math.abs(2 * l - 1)) * s;
      const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
      const m = l - c / 2;

      let r = 0,
         g = 0,
         b = 0;
      if (h < 60) {
         r = c;
         g = x;
      } else if (h < 120) {
         r = x;
         g = c;
      } else if (h < 180) {
         g = c;
         b = x;
      } else if (h < 240) {
         g = x;
         b = c;
      } else if (h < 300) {
         r = x;
         b = c;
      } else {
         r = c;
         b = x;
      }

      r = Math.round((r + m) * 255);
      g = Math.round((g + m) * 255);
      b = Math.round((b + m) * 255);

      return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
   }

   /**
    * @description Función que devuelve una fecha aleatoria entre dos fechas pasadas
    * @param desde Fecha inicial. Límite de fecha generada más anterior.
    * @param hasta Fecha final. Límite de fecha generada más posterior.
    * @returns objeto Date con la fecha aleatoria generada.
    */
   randomDate(desde: Date, hasta: Date): Date {
      return new Date(desde.getTime() + Math.random() * (hasta.getTime() - desde.getTime()));
   }

   /**
    * @description Función que convierte un fichero a base64. Devuelve un Observable que emite el base64.
    * @param file Fichero a convertir a base64
    * @returns Observable<string> que emite el base64
    * @example this.utils.convertFileToBase64(file).subscribe(base64 => { ... });
    * @example this.utils.convertFileToBase64(file).subscribe(base64 => { ... }, error => { ... });
    */
   convertFileToBase64(file: File): Observable<string> {
      const result = new ReplaySubject<string>(1);
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = event => {
         if (!event.target) {
            return;
         }
         if (!event.target.result) {
            return;
         }
         const base64 = event.target.result.toString().split(',')[1];
         result.next(base64);
      };
      return result;
   }

   /**
    * @description Función que devuelve un Blob partiendo de una cadena en base64. Sirve, por ejemplo, para crear
    * un objeto File partiendo de su base64. Ej: const fichero = new File( [this.utils.base64toBlob(basw64, tipoMime)], nombre, { type: tipoMime });
    * @param b64Data Cadena en base64. Puede llevar el tipo mime o no.
    * @param contentType El tipo mime (ej: application/pdf)
    * @returns objeto Blob.
    */
   public base64toBlob(b64Data: string, contentType: string = '', sliceSize: number = 512): Blob {
      b64Data = b64Data.split(';base64,').pop() || ''; // si tiene metida la típica cadena de tipo mime se la quitamos (ej: 'data:image/jpeg;base64,')
      const byteCharacters = atob(b64Data);
      const byteArrays = [];
      for (let offset = 0; offset < byteCharacters.length; offset += sliceSize) {
         const slice = byteCharacters.slice(offset, offset + sliceSize);
         const byteNumbers = new Array(slice.length);
         for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
         }
         const byteArray = new Uint8Array(byteNumbers);
         byteArrays.push(byteArray);
      }
      const blob = new Blob(byteArrays, { type: contentType });
      return blob;
   }

   /**
    * @description Función que devuelve la primera letra de cada palabra de un texto que se le pasa como parámetro
    * @param cad String. Cadena de la que extraer la primera letra de cada palabra.
    * @param enMayus boolean. si true se pasan a mayúsculas antes de devolver la cadena resultado con la primera letra de cada palabra. Por defecto es true.
    * @returns String con la primera letra de cada palabra de 'cad'.
    */
   public getIniciales(cad: string, enMayus: boolean = true): string {
      let retorno = cad.split(/\s/).reduce((response, word) => (response += word.slice(0, 1)), '');
      if (enMayus) retorno = retorno.toUpperCase();
      return retorno;
   }

   /**
    * @description Devuelve unserializada una cade que está seriualizada con la fución serialize de PHP. Útil para sacar
    *              JSON de una cadena serializada de WP. Función generada con IA chatGPT.
    * @param data String. Cadena serializada.
    * @returns String con la cadena pasada como parámetro deserializada.
    */
   public unserializePHP(data: string): any {
      let result: any;
      let pos = 0;

      function readUntil(delimiter: string): string {
         let str = '';
         while (data[pos] !== delimiter) {
            str += data[pos];
            pos++;
         }
         pos++;
         return str;
      }

      function readLength(): number {
         let len = '';
         while (data[pos] !== ':') {
            len += data[pos];
            pos++;
         }
         pos++;
         return parseInt(len);
      }

      function readValue(): any {
         switch (data[pos]) {
            case 'i':
               pos++;
               return parseInt(readUntil(';'));
            case 's':
               pos++;
               let len = readLength();
               return readUntil(';').substring(0, len);
            case 'b':
               pos++;
               return parseInt(readUntil(';')) === 1;
            case 'a':
               pos++;
               let arrayLength = readLength();
               let array: any = {};
               for (let i = 0; i < arrayLength; i++) {
                  let key = readValue();
                  array[key] = readValue();
               }
               readUntil('}');
               return array;
            default:
               return null;
         }
      }

      result = readValue();
      return result;
   }

   /**
    * @description Un array de objetos ordenador por la propiedad que se le pase como parámetro y de forma ascendente o desdecendente
    *              según indique otro parámetro. Sirve tanto para parámetros numéricos como strings (y da orden alfabético).
    * @param arr   Array de objetos.
    * @param prop  String. Propiedad del objeto por la que queremos ordenar
    * @param order 'asc' | 'desc'. Indica orden ascendente o descente.
    * @returns String con la cadena pasada como parámetro deserializada.
    */
   public ordenaArrayObjetosPorPropiedad(arr: any[], prop: string, order: 'asc' | 'desc' = 'asc') {
      const arrResult = this.deepClone(arr); // para no modificar el array original
      arrResult.sort((a: any, b: any) => {
         let valA = typeof a[prop] === 'string' ? a[prop].toLowerCase() : a[prop];
         let valB = typeof b[prop] === 'string' ? b[prop].toLowerCase() : b[prop];
         if (valA < valB) return order === 'asc' ? -1 : 1;
         if (valA > valB) return order === 'asc' ? 1 : -1;
         return 0;
      });
      return arrResult;
   }

   /**
    * @description Muestra un mensaje en un SweetAlert2
    *              Controla que si el SweetAlert2 se abre dentro de un iframe, se muestre en el iframe correctamente
    * @param title String. Titulo del SweetAlert2
    * @param html  String. Cuerpo del SweetAlert2
    * @param icon  SweetAlertIcon. Icono del SweetAlert2 a mostrar. 'success' | 'error' | 'warning' | 'info' | 'question'
    * @param containerCustomCssClass String. Clase CSS a aplicar al SweetAlert2
    * @returns     Nada.
    */
   public swalMensaje(title: string, html: string, icon: SweetAlertIcon | undefined = undefined, containerCustomCssClass: string = ''): void {
      const sweetAlertCustomClass: SweetAlertCustomClass = { container: containerCustomCssClass };
      swal.fire({ title, html, icon, customClass: sweetAlertCustomClass, didOpen: () => this.swalMensajeDentroIframeAlAbrir() }).then(() => this.swalMensajeDentroIframeAlCerrar());
   }

   /**
    * @description Muestra un mensaje en un SweetAlert2 y devuelve una promesa con el resultado
    *              Si se va a usar en un iframe, hay que llamar a la función swalMensajeDentroIframeAlCerrar() al cerrar el SweetAlert2, en el then de la promesa.
    * @param title String. Titulo del SweetAlert2
    * @param html  String. Cuerpo del SweetAlert2
    * @param icon  SweetAlertIcon. Icono del SweetAlert2 a mostrar. 'success' | 'error' | 'warning' | 'info' | 'question'
    * @param containerCustomCssClass String. Clase CSS a aplicar al SweetAlert2
    * @returns     Promise con el resultado del SweetAlert2
    * @see         https://sweetalert2.github.io/#handling-buttons
    */
   public swalMensajeConCallBack(title: string, html: string, icon: SweetAlertIcon | undefined = undefined, containerCustomCssClass: string = ''): Promise<SweetAlertResult<any>> {
      const sweetAlertCustomClass: SweetAlertCustomClass = { container: containerCustomCssClass };
      return swal.fire({ title, html, icon, customClass: sweetAlertCustomClass, didOpen: () => this.swalMensajeDentroIframeAlAbrir() });
   }


   /**
    * @ description Muestra un mensaje de confirmación en un SweetAlert2 y devuelve una promesa con el resultado
    *              Si se va a usar en un iframe, hay que llamar a la función swalMensajeDentroIframeAlCerrar() al cerrar el SweetAlert2, en el then de la promesa.
    * @param title String. Titulo del SweetAlert2
    * @param html String. Cuerpo del SweetAlert2
    * @param icon SweetAlertIcon. Icono del SweetAlert2 a mostrar. 'success' | 'error' | 'warning' | 'info' | 'question'
    * @param textBotonConfirmar String. Texto del botón de confirmar
    * @param textBotoncancelar String. Texto del botón de cancelar
    * @param containerCustomCssClass String. Clase CSS a aplicar al SweetAlert2
    * @returns Promise con el resultado del SweetAlert2
    * @see https://sweetalert2.github.io/#handling-buttons
    */
   public swalConfirmacion(title: string, html: string, icon: SweetAlertIcon | undefined = undefined, textBotonConfirmar: string = 'OK', textBotoncancelar: string = 'CANCEL', containerCustomCssClass: string = ''): Promise<SweetAlertResult<any>> {
      const sweetAlertCustomClass: SweetAlertCustomClass = { container: containerCustomCssClass };
      return swal.fire({
         title,
         html,
         icon,
         showCancelButton: true,
         confirmButtonText: textBotonConfirmar,
         cancelButtonText: textBotoncancelar,
         customClass: sweetAlertCustomClass,
         didOpen: () => this.swalMensajeDentroIframeAlAbrir()
      });
   }




   /**
    * @description Ajusta la posición y el estilo de un popup de SweetAlert cuando se ejecuta dentro de un iframe.
    *              Esta función asegura que el popup se centre correctamente y maneja el desbordamiento del contenido.
    * @returns No retorna valores. Modifica los estilos directamente en los elementos del DOM para
    *          adaptar la visualización del popup y el contenedor del iframe.
    */
   public swalMensajeDentroIframeAlAbrir() {
      if (this.estamosDentroDeUnIframe()) {
         const htmlPadre = window.parent.document.getElementsByTagName('html')[0];
         if (htmlPadre) {
            htmlPadre.style.overflow = 'hidden';
            const swalContainer = window.document.getElementsByClassName('swal2-container')[0];
            const swalPopUp = window.document.getElementsByClassName('swal2-popup')[0];
            let swalTop = htmlPadre.scrollTop + (htmlPadre.clientHeight - swalPopUp.clientHeight) / 2;

            // TODO colocar este código de otra forma, porque solo es para parte de woocommerce myaccout de corredoira
            // y no debería estar en este fichero
            const footerPadre = window.parent.document.getElementsByTagName('footer')[0];
            if (footerPadre) {
               swalTop = swalTop - footerPadre.clientHeight;
            }

            if (swalTop < 0) swalTop = 10;
            swalContainer.setAttribute('style', 'overflow-y: auto; grid-template-areas: initial; grid-template-rows: initial;');
            swalPopUp.setAttribute('style', 'display: grid; position: absolute; top: ' + swalTop + 'px;');
         }
      }
   }

   /**
    * @description Restaura los estilos originales del HTML y elimina el popup de SweetAlert cuando se cierra,
    *              específicamente cuando se ejecuta dentro de un iframe.
    * @returns No retorna valores. Restablece los estilos de desbordamiento y limpia las modificaciones de estilo y
    *          clases añadidas al abrir el popup, además de eliminar el contenedor de SweetAlert del DOM.
    */
   public swalMensajeDentroIframeAlCerrar() {
      if (this.estamosDentroDeUnIframe()) {
         const htmlPadre = window.parent.document.getElementsByTagName('html')[0];
         if (htmlPadre) {
            htmlPadre.style.overflow = 'auto';
            const swalPopUp = window.document.getElementsByClassName('swal2-popup')[0];
            if (swalPopUp) swalPopUp.setAttribute('style', '');
            window.document.getElementsByTagName('html')[0].classList.remove('swal2-shown');
            window.document.getElementsByTagName('html')[0].classList.remove('swal2-height-auto');
            window.document.getElementsByTagName('body')[0].classList.remove('swal2-shown');
            window.document.getElementsByTagName('body')[0].classList.remove('swal2-height-auto');
            window.document.getElementsByClassName('swal2-container')[0].remove();
         }
      }
   }

   /**
    * @description Muestra un mensaje de 'FUNCIONALIDAD NO IMPLEMETADA' en un SweetAlert2
    * @param html  String. Opcional. Cuerpo del SweetAlert2. Si no se envía porne un mensaje por defecto
    * @param containerCustomCssClass String. Clase CSS a aplicar al SweetAlert2
    * @returns     Nada.
    */
   public noImplementado( empresa: string = '', html: string = '', containerCustomCssClass: string = ''): void {
      if (html){
         this.swalMensaje('FUNCIONALIDAD NO IMPLEMENTADA', html, 'warning', containerCustomCssClass);
      } else {
         let quienDesarrolla = 'Nuestro equipo de desarrollo';
         if (empresa) { quienDesarrolla = 'El equipo de desarrollo de ' + empresa; }
         this.swalMensaje(
            'FUNCIONALIDAD NO IMPLEMENTADA',
            `Aún no está implementada la funcionalidad que intenta ejecutar.<br>
            ${quienDesarrolla} está trabajando para tenerlo listo cuanto antes.<br><br>
            ¡ GRACIAS POR SU PACIENCIA !`,
            'warning',
            containerCustomCssClass
         );
      }
   }

   /**
    * @description función toma una cadena como parámetro y utiliza el método "replace" para buscar y reemplazar cada
    *              primera letra de cada palabra con su versión en mayúsculas.
    *              El patrón de búsqueda utilizado es /\b[a-z]/g, que busca cualquier caracter alfanumérico que esté
    *              al principio de una palabra (indicado por \b). El parámetro "g" indica que se deben buscar todas
    *              las ocurrencias en lugar de detenerse después de la primera.
    *              Función y descripción generada con IA chatGPT.
    * @param str   String. Cadena a capitalizar.
    * @returns     String. Cadena capitalizada.
    */
   public capitalizaPalabras(str: string): string {
      return str.replace(/\b[a-z]/g, letter => letter.toUpperCase());
   }

   /**
    * @description función que poen el foco en el elemento identificado por <selector> utilzando jquery
    * @param selector String. Selector del elemento al que se le quiere poner el foco.
    * @param delay Number. Opcional. Retraso en milisegundos antes de poner el foco. Por defecto 50.
    * @returns     String. Cadena capitalizada.
    */
   public setFocus(selector: string, delay: number = 50): void {
      setTimeout(() => {
         $(selector).focus();
      }, delay);
   }

   /**
    * @description función que devuelve la letra siguiente a la que se le pasa como parámetro según el orden del alfabeto
    *              español. Si se le pasa la letra 'z' devuelve la letra 'a'. Funciona tanto con mayúsculas como con
    *              minúsculas. Nota: Función generada con IA chatGPT.
    * @param letra String. Letra a la que se le quiere obtener la siguiente
    * @returns     String. Letra siguiente a la que se le pasa como parámetro
    * @throws      Error. Si el parámetro no es una letra
    */
   public letraSiguiente(letra: string): string {
      const alphabet = 'abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
      const index = alphabet.indexOf(letra);
      if (index === -1) {
         throw new Error('[letraSiguiente] Parámetro incorrecto: debe ser una única letra');
      }
      return index === 53 ? alphabet[0] : alphabet[index + 1];
   }

   /**
    * @description función que devuelve la letra anterior a la que se le pasa como parámetro según el orden del alfabeto
    *              español. Si se le pasa la letra 'z' devuelve la letra 'a'. Funciona tanto con mayúsculas como con
    *              minúsculas. Nota: Función generada por IA Github Copilot.
    * @param letra String. Letra a la que se le quiere obtener la anterior
    * @returns     String. Letra anterior a la que se le pasa como parámetro
    * @throws      Error. Si el parámetro no es una letra
    */
   public letraAnterior(letra: string): string {
      const alphabet = 'abcdefghijklmnñopqrstuvwxyzABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
      const index = alphabet.indexOf(letra);
      if (index === -1) {
         throw new Error('[letraAnterior] Parámetro incorrecto: debe ser una única letra');
      }
      return index === 0 ? alphabet[53] : alphabet[index - 1];
   }

   /**
    * @description función que devuelve la letra anterior o siguiente a la que se le pasa como parámetro según el orden
    *             del alfabeto español. Si se le pasa la letra 'z' devuelve la letra 'a' para letra siguiente y
    *             si se le pasa la letra 'a' devuelve la letra 'z' para letra anterior. Funciona tanto con mayúsculas
    *             como con minúsculas. Nota: Función y descripción generada por IA Github Copilot.
    * @param letra String. Letra a la que se le quiere obtener la anterior o siguiente
    * @param direccion String. Dirección en la que se quiere obtener la letra. Valores posibles: 'siguiente' o 'anterior'
    * @returns     String. Letra anterior o siguiente a la que se le pasa como parámetro
    * @throws      Error. Si el parámetro no es una letra
    */
   public letraContigua(letra: string, direccion: 'siguiente' | 'anterior'): string {
      return direccion === 'siguiente' ? this.letraSiguiente(letra) : this.letraAnterior(letra);
   }

   /**
    * @description función que baraja un array de forma aleatoria.
    *              Acepata arrays de cualquier tipo de datos, incluso array de objetos y los clona antes de barajarlos.
    *             Nota: Función generada por IA Github Copilot.
    * @param array Array. Array a barajar
    * @returns     Array. Array barajado
    * @throws      Error. Si el parámetro no es un array
    * @example     this.barajaArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); // devuelve un array con los números del 1 al 10 barajados
    * @example     this.barajaArray(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']); // devuelve un array con las letras del a al j barajadas
    * @example     this.barajaArray([{a: 1}, {b: 2}, {c: 3}, {d: 4}, {e: 5}]); // devuelve un array con los objetos barajados
    */
   public barajaArray(array: any[]): any[] {
      if (!Array.isArray(array)) {
         throw new Error('[barajaArray] Parámetro incorrecto: debe ser un array');
      }
      const arrayTemp = this.deepClone(array);
      const arrayBarajado = [];
      while (arrayTemp.length > 0) {
         const indice = Math.floor(Math.random() * arrayTemp.length);
         arrayBarajado.push(arrayTemp[indice]);
         arrayTemp.splice(indice, 1);
      }
      return arrayBarajado;
   }

   // función de que devuelva un numero aleatorio entre dos números dados con posibilida de redondearlo a un número de decimales dado
   /**
    * @description función que devuelve un número aleatorio entre dos números dados con posibilidad de redondearlo a un
    *              número de decimales dado. Nota: Función generada por IA Github Copilot.
    * @param min Number. Número mínimo
    * @param max Number. Número máximo
    * @param decimales Number. Número de decimales a los que se quiere redondear el número aleatorio. Por defecto 0 (entero)
    * @returns     Number. Número aleatorio entre los dos números dados
    * @example     this.numeroAleatorioEntre(1, 10); // devuelve un número aleatorio entre 1 y 10
    * @example     this.numeroAleatorioEntre(1, 10, 2); // devuelve un número aleatorio entre 1 y 10 con 2 decimales
    */
   public numeroAleatorioEntre(min: number, max: number, decimales: number = 0): number {
      const numero = Math.random() * (max - min) + min;
      return Number(numero.toFixed(decimales));
   }

   /**
    * @description función que devuelve una cadena con un número formateado en español. Nota: Función generada por IA Github Copilot.
    * @param numero Number. Número a formatear
    * @param decimales Number. Número de decimales a los que se quiere redondear el número. Por defecto 0 (entero)
    * @returns     String. Número formateado en español
    * @example     this.numeroFormateadoEnEspanol(123456789); // devuelve '123.456.789'
    * @example     this.numeroFormateadoEnEspanol(123456789, 2); // devuelve '123.456.789,00'
    * @example     this.numeroFormateadoEnEspanol(123456789.123456789); // devuelve '123.456.789,12'
    * @example     this.numeroFormateadoEnEspanol(123456789.123456789, 2); // devuelve '123.456.789,12'
    */
   public numeroFormateadoEnEspanol(numero: number, decimales: number = 0): string {
      const numeroFormateado = Number(numero.toFixed(decimales));
      return numeroFormateado.toLocaleString('es-ES', { minimumFractionDigits: decimales, maximumFractionDigits: decimales });
   }

   /**
    * @description        Función que reescala una imagen en base64 a un máximo dado. El máximo puede ser un ancho o un alto y la propia
    *                     función detecta que dimensión (alto o ancho) es mayor, y aplica el máximo dado a la mayor de las dimensiones.
    *                     Mantiene las proporciones de la imagen original. Nota: Función generada con ayuda de IA Chat GPT
    * @param base64Image  String. Imagen en base64
    * @param max          Number. Máximo ancho o alto de la imagen
    * @param tipo         String. Tipo de imagen. Por defecto 'image/jpeg'
    * @param calidad      Number. Calidad de la imagen. Valor entre 0 y 1. Calidad máxima 1. Por defecto 0.85 (85%). Solo afecta si el tipo es 'image/jpeg' o 'image/webp'
    * @returns            Observable<string>. Imagen en base64 reescalada. Si tiene algún problema con el canvas devuelve cadena vacía.
    *                     Si el parámetro base64 no es una imagen válida devuelve cadena vacía.
    *                     Si el parámetro max no es menor que ninguna de las dimensiones de la imagen devuelve imagen original.
    * @example            this.reescalaImagenToMax('data:image/png;base64,iVBORw0KGgoAAAANS...', 100); // devuelve la imagen reescalada a 100px en la mayor dimensión
    **/
   private reescalaImagenToMax(base64Image: string, max: number, tipo: string = 'image/jpeg', calidad: number = 0.85): Observable<string> {
      if (calidad < 0 || calidad > 1) {
         calidad = 0.85;
      }
      return new Observable((observer: Observer<string>) => {
         const image = new Image();
         image.onload = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            let width = image.width;
            let height = image.height;

            let reescalar = false;
            if (width > height) {
               if (width > max) {
                  height *= max / width;
                  width = max;
                  reescalar = true;
               }
            } else {
               if (height > max) {
                  width *= max / height;
                  height = max;
                  reescalar = true;
               }
            }
            if (!reescalar) {
               observer.next(base64Image);
               observer.complete();
               return;
            }
            if (!ctx) {
               observer.next('');
               observer.complete();
               return;
            }
            canvas.width = width;
            canvas.height = height;
            try {
               ctx.drawImage(image, 0, 0, width, height);
               observer.next(canvas.toDataURL(tipo, calidad));
            } catch (error) {
               console.log('ERROR: reescalaImagenToMax: ' + error);
            }
         };

         image.onerror = () => {
            observer.error('ERROR: reescalaImagenToMax: No se ha podido cargar la imagen.');
         };

         image.src = base64Image;
      });
   }

   /**
    * @description   Función que recibe un array de ficheros y devuelve un array de imágenes en base64 reescaladas a un máximo dado.
    *                Si alguno de los ficheros del array no es una imagen, se ignora.
    *                El máximo puede ser un ancho o un alto y la propia función detecta que dimensión (alto o ancho) es mayor, y aplica
    *                el máximo dado a la mayor de las dimensiones. Mantiene las proporciones de la imagen original. Hace uso de la función
    *                reescalaImagenToMax. Nota: Función generada con ayuda de IA Chat GPT
    * @param images  File[]. Array de ficheros
    * @param max     Number. Máximo ancho o alto de la imagen
    * @param tipo    String. Tipo de imagen. Por defecto 'image/jpeg'
    * @param calidad Number. Calidad de la imagen. Valor entre 0 y 1. Calidad máxima 1. Por defecto 0.85 (85%). Solo afecta si el tipo es 'image/jpeg' o 'image/webp'
    * @returns       Observable<string[]>. Array de imágenes en base64 reescaladas. Si tiene algún problema con el canvas devuelve cadena vacía.
    *                Si el parámetro base64 no es una imagen válida devuelve cadena vacía.
    *                Si el parámetro max no es menor que ninguna de las dimensiones de la imagen devuelve imagen original.
    * @example       this.resizeImages([file1, file2, file3], 100).subscribe((images) => { ... }); // devuelve un array de imágenes reescaladas a 100px en la mayor dimensión
    * @example       this.resizeImages([file1, file2, file3], 100).subscribe((images) => { ... }, (error) => { ... }); // devuelve un array de imágenes reescaladas a 100px en la mayor dimensión
    **/
   public reescalaImagenesToMax(images: File[], max: number, tipo: string = 'image/jpeg', calidad: number = 0.85): Observable<string[]> {
      return from(images).pipe(
         filter(image => image.type.startsWith('image/')),
         concatMap(image => this.convertFileToBase64(image).pipe(map(base64Image => ({ image, base64Image })))),
         concatMap(({ image, base64Image }) => this.reescalaImagenToMax(base64Image, max, tipo, calidad).pipe(map(resizedImage => ({ image, resizedImage })))),
         toArray(),
         map(results => {
            return results.map(result => result.resizedImage);
         })
      );
   }

   /**
    * @description   Función que recibe una iamagen en base64 y devuelve un array de dos number con su ancho y alto.
    *                Si la cadena no es una imagen válida, devuelve un array con dos ceros.
    * @param base64  String. Imagen en base64. Puede llevar el tipo mime o no.
    * @returns       number[]. Array de dos números con el ancho y el alto de la imagen. Si no es una imagen válida, devuelve [0, 0].
    * @example       this.getImagenAnchoAlto('data:image/png;base64,iVBORw0KGgoAAAANS...'); // devuelve [100, 200]
    * @example       this.getImagenAnchoAlto('data:image/png;base64,'); // devuelve [0, 0]
    */
   public getImagenAnchoAlto(base64: string): number[] {
      const img = new Image();
      img.src = base64;
      return [img.width, img.height];
   }

   /**
    * @description Función que prepara un texto para ser insertado en un html.
    *              Sustituye los saltos de línea por <br> y los espacios por &nbsp; y los tabuladores por &nbsp;&nbsp;&nbsp;
    * @param texto String. Texto a preparar
    * @returns     String. Texto preparado para ser insertado en un html
    * @example     this.preparaTextoParaHtml('Hola\nMundo'); // devuelve 'Hola<br>Mundo'
    * @example     this.preparaTextoParaHtml('Hola\tMundo'); // devuelve 'Hola&nbsp;&nbsp;&nbsp;Mundo'
    * @example     this.preparaTextoParaHtml('Hola Mundo'); // devuelve 'Hola&nbsp;Mundo'
    **/
   public preparaTextoParaHtml(texto: string): string {
      let textoPreparado = texto.replace(/\n/g, '<br>');
      textoPreparado = textoPreparado.replace(/\t/g, '&nbsp;&nbsp;&nbsp;');
      textoPreparado = textoPreparado.replace(/ /g, '&nbsp;');
      return textoPreparado;
   }

   /**
    * @description Comprueba si una cadena es base64
    *              Es decir, si cumple el patrón de base64. Admite cadenas que empiecen por data: y que contengan el base64
    * @param str cadena a comprobar
    * @returns true si es base64, false si no lo es
    * @example isValidBase64('aGVsbG8gd29ybGQ=') => true
    * @example isValidBase64('data:image/png;base64,iVBORw0KGgoAAAANSUh...') => true
    * @example isValidBase64('sdgfdfgdsfsfsdaf...') => false
    */
   public esBase64Valido(str: string): boolean {
      const base64Regex = /^([A-Za-z0-9+/]{4})*([A-Za-z0-9+/]{4}|[A-Za-z0-9+/]{3}=|[A-Za-z0-9+/]{2}==)$/;
      if (str.startsWith('data:')) {
         str = str.substring(str.indexOf(',') + 1);
      }
      return base64Regex.test(str);
   }

   /**
    * @description Comprueba si una url es base64
    *            Es decir, si empieza por data: y es base64 válido
    * @param url url a comprobar
    * @returns true si es base64, false si no lo es
    * @example esUrlBas64('data:image/png;base64,iVBORw0KGgoAAAANSUh...') => true
    * @example esUrlBas64('sdgfdfgdsfsfsdaf...') => false
    * @example esUrlBas64('data:image/png;base64,') => false
    */
   public esUrlBas64(url: string): boolean {
      return this.esBase64Valido(url) && url.startsWith('data:');
   }

   /**
    * @description Devuelve el tipo mime de una url base64.
    *             Es decir, la parte que va entre data: y la primera ; en la url en formato data:<tipo mime>;base64,iVBORw0KGgoAAAANSUh...
    *            Si no es una url base64, devuelve cadena vacia
    * @param urlBase64 url en base64
    * @returns tipo mime de la url base64
    * @example tipoMimeUrlBase64('data:image/png;base64,iVBORw0KGgoAAAANSUh...') => 'image/png'
    * @example tipoMimeUrlBase64('sdgfdfgdsfsfsdaf...') => ''
    * @example tipoMimeUrlBase64('data:image/png;base64,') => ''
    */
   public tipoMimeUrlBase64(urlBase64: string): string {
      if (!this.esUrlBas64(urlBase64)) {
         return '';
      } // esto ya comprueba que sea una url base64 y que el body sea un base64 válido
      const tipo = urlBase64.substring(5, urlBase64.indexOf(';'));
      return tipo;
   }

   /**
    * @description Devuelve el body de una url base64.
    *              Es decir, la parte que va despues de la coma en la url en formato data:<tipo mime>;base64,iVBORw0KGgoAAAANSUh...
    *              Si no es una url base64, o el body no es un base64 válido, devuelve cadena vacia
    * @param urlBase64 url en base64
    * @returns body de la url base64
    * @example bodyUrlBase64('data:image/png;base64,iVBORw0KGgoAAAANSUh...') => 'iVBORw0KGgoAAAANSUh...'
    * @example bodyUrlBase64('sdgfdfgdsfsfsdaf...') => ''
    */
   public bodyUrlBase64(urlBase64: string): string {
      if (!this.esUrlBas64(urlBase64)) {
         return '';
      } // esto ya comprueba que sea una url base64 y que el body sea un base64 válido
      const base64 = urlBase64.substring(urlBase64.indexOf(',') + 1);
      return base64;
   }

   /**
    * @description Devuelve el tamaño en bytes de una cadena base64
    * @param base64 cadena base64
    * @returns tamaño en bytes de la cadena base64
    * @example tamanoBase64('aGVsbG8gd29ybGQ=') => 11
    * @example tamanoBase64('aGVsbG8gd29ybGQ') => 10
    * @example tamanoBase64('aGVsbG8gd29ybGQ==') => 12
    */
   public tamanoBase64(base64: string): number {
      const padding = base64.endsWith('==') ? 2 : base64.endsWith('=') ? 1 : 0;
      const tamano = (base64.length / 4) * 3 - padding;
      return tamano;
   }

   /**
    * @description Función que convierte un texto plano en un texto html.
    *              Un salto de línea se convierte en un salto de línea html (<br>).
    *              Dos saltos de línea consecutivos se convierten en un párrafo html (<p>).
    *              Los tabuladores se convierten en 3 espacios.
    *              Los caracteres especiales se convierten en entidades html (en concreto, & < > " ').
    * @param text texto plano a convertir
    * @param conSangria si es true, se añade sangría al texto html después de cada salto de línea
    * @param reemplazarCarateresEspeciales si es true, se reemplazan los caracteres especiales por entidades html, si no, se dejan como están.
    * @returns texto html
    * @example textToHtml('Hola mundo') => 'Hola mundo'
    * @example textToHtml('Hola mundo \n ¿Cómo estás?') => 'Hola mundo <br> ¿Cómo estás?'
    * @example textToHtml('Hola mundo \n \n ¿Cómo estás?') => 'Hola mundo <p> ¿Cómo estás?</p>'
    * @example textToHtml('Hola mundo \t ¿Cómo estás?') => 'Hola mundo &nbsp;&nbsp;&nbsp; ¿Cómo estás?'
    */
   textToHtml(text: string, conSangria: boolean = true, reemplazarCarateresEspeciales: boolean = true): string {
      const paragraphs = text.split(/\n\n/); // dividir en párrafos
      const lines = paragraphs.map(paragraph => {
         let withSpecialChars = paragraph;
         if (reemplazarCarateresEspeciales) {
            // sustituir caracteres especiales por entidades html
            withSpecialChars = paragraph.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#039;');
         }
         let indented = paragraph;
         // mientras se encuentren dos espacios en blanco seguidos, que se conviertan a su entidad html correspondiente
         while (indented.indexOf('  ') >= 0) {
            indented = indented.replace(/  /g, '&nbsp;&nbsp;');
         }
         if (conSangria) {
            indented = withSpecialChars.replace(/^(?!$)/gm, '&nbsp;&nbsp;&nbsp;'); // agregar espacios de sangría (3)
         }
         const withParagraphs = indented.replace(/(.+)(\n\n|$)/g, '<p>$1</p>'); // agregar párrafos si hay dos saltos de línea consecutivos
         const withLineBreaks = withParagraphs.replace(/\n/g, '<br>'); // reemplazar saltos de línea por <br>
         return withLineBreaks;
      });
      return lines.join(''); // unir todas las líneas
   }

   /**
    * @description Función que recibe tres parámetros: aguja, pajar y reemplazo.
    *              La función busca la aguja en el pajar y la reemplaza por el reemplazo.
    *              Si la aguja no se encuentra en el pajar, devuelve el pajar sin cambios.
    * @param aguja texto a buscar
    * @param pajar texto en el que buscar
    * @param reemplazo texto por el que reemplazar aguja en pajar
    * @returns texto con la aguja reemplazada por el reemplazo
    * @example reemplazar('hola', 'hola mundo', 'adiós') => 'adiós mundo'
    * @example reemplazar('@@cliente@@', 'Hola @@cliente@@', 'Juan') => 'Hola Juan'
    */
   buscarYReemplazar(aguja: string, pajar: string, reemplazo: string): string {
      const regex = new RegExp(aguja, 'g');
      const resultado = pajar.replace(regex, reemplazo);
      return resultado;
   }

   /**
    * @description Función que devuelve si una fecha pasada es festivo o fin de semana o no.
    * @param fecha Fecha a comprobar si es festivo o no.
    * @param festivos Array de fechas en formato Date que son festivos.
    * @returns true si es festivo, false si no lo es.
    * @example this.utils.esFestivo(new Date(), [new Date(2020, 11, 25), new Date(2020, 11, 26)])
    * @example this.utils.esFestivo(new Date(), [new Date(2020, 11, 25), new Date(2020, 11, 26), new Date(2020, 11, 27)])
    */
   public esFestivoOFinDeSemana(fecha: Date, festivos: Date[]): boolean {
      let retorno = false;
      if (fecha) {
         const diaSemana = fecha.getDay();
         if (diaSemana === 0 || diaSemana === 6) {
            retorno = true;
         } else {
            if (festivos) {
               festivos.forEach(festivo => {
                  if (fecha.getDate() === festivo.getDate() && fecha.getMonth() === festivo.getMonth()) {
                     retorno = true;
                  }
               });
            }
         }
      }
      return retorno;
   }

   /**
    * @description Función que devuelve si dos objetos son iguales o no. Hace una comparación profunda.
    *              Si los objetos tienen propiedades que son objetos, se comparan recursivamente.
    *              Si cualquiera de los objetos es null o undefined, devuelve false.
    *              Nota: generada con asistencia de copilot.
    * @param obj1 Primer objeto a comparar.
    * @param obj2 Segundo objeto a comparar.
    * @returns true si son iguales, false si no lo son.
    * @example sonObjetosIguales({a: 1, b: 2}, {a: 1, b: 2}) => true
    * @example sonObjetosIguales({a: 1, b: 2}, {a: 1, b: 3}) => false
    * @example sonObjetosIguales({a: 1, b: 2}, {a: 1, b: 2, c: 3}) => false
    * @example sonObjetosIguales({a: 1, b: 2}, {a: 1, b: 2, c: undefined}) => false
    */
   public sonObjetosIguales(obj1: any, obj2: any): boolean {
      // console.log(obj1);
      // console.log(obj2);
      if (obj1 === obj2) return true;
      if (obj1 === null || obj2 === null) return false;
      if (obj1 === undefined || obj2 === undefined) return false;
      if (typeof obj1 !== typeof obj2) return false;
      if (typeof obj1 !== 'object') return false;
      if (obj1.constructor !== obj2.constructor) return false;
      if (obj1 instanceof Date) return obj1.getTime() === obj2.getTime();
      if (obj1 instanceof RegExp) return obj1.toString() === obj2.toString();
      if (obj1 instanceof Function) return obj1.toString() === obj2.toString();
      if (obj1 instanceof String) return obj1.toString() === obj2.toString();
      if (obj1 instanceof Number) return obj1.valueOf() === obj2.valueOf();
      if (obj1 instanceof Boolean) return obj1.valueOf() === obj2.valueOf();
      const keys = Object.keys(obj1);
      if (keys.length !== Object.keys(obj2).length) return false;
      return keys.every(k => this.sonObjetosIguales(obj1[k], obj2[k]));
   }

   /**
    * @description Función que copia al portapapeles el texto que se le pasa como parámetro.
    *             Nota: generada con asistencia de copilot.
    * @param texto Texto a copiar al portapapeles.
    * @returns true si se ha copiado, false si no.
    * @example copiarAlPortapapeles('Hola mundo') => true
    * @example copiarAlPortapapeles('') => false
    * @example copiarAlPortapapeles(null) => false
    * @example copiarAlPortapapeles(undefined) => false
    *
    */
   public copiarAlPortapapeles(texto: string): Promise<boolean> {
      if (!texto) return Promise.resolve(false);
      return navigator.clipboard.writeText(texto).then(
         () => true,
         error => {
            console.error('Error al copiar al portapapeles:', error);
            return false;
         }
      );
   }

   /**
    * @description Función que ejecuta un efecto de animate.css en un elemento del DOM.
    *              La versión de animate.css que se utiliza es la 3.5.1
    *              Evidentemente, para que funcione, se debe haber cargado previamente la librería de animate.css en esa versión.
    * @param elementoId Id del elemento del DOM al que se le quiere aplicar el efecto.
    * @param efecto Nombre del efecto de animate.css que se le quiere aplicar al elemento.
    *               Lista de los efectos disponibles: https://www.npmjs.com/package/animate.css/v/3.5.1
    *               Para tenerlos más a mano decir que los posibles efectos de atención son:
    *                 bounce, flash, pulse, rubberBand, shake, headShake, swing, tada, wobble, jello, heartBeat
    * @param duracion Duración del efecto en milisegundos. Por defecto 1000.
    *                 Si el valor es 0, se aplicará el efecto de forma infinita.
    * @param delay Retraso en milisegundos antes de aplicar el efecto. Por defecto 0.
    * @param clase Clase o clases css adicionales que se le quieren aplicar al elemento. Opcional.
    * @param style Estilos css adicionales que se le quieren aplicar al elemento. Opcional.
    *              OJO: Si se le pasa un style, se le aplicará al elemento sobreescibiendo cualquier
    *                   estilo previo que tuviera en línea. AL finalizar el efecto, se le quitará el style y quedará estaba.
    * @param callback Función que se ejecutará al finalizar el efecto. Opcional
    *
    * @returns Nada. Se aplica el efecto al elemento del DOM.
    */
   public efectoAnimateCSS(elementoId: string, efecto: string, duracion: number = 1000, delay: number = 0, clase: string = '', style: string = '', callback: Function | null = null): void {
      const elemento = document.getElementById(elementoId);
      if (elemento) {
         setTimeout(() => {
            if (clase) {
               elemento.classList.add(clase);
            }
            const previousStyle = elemento.getAttribute('style') + ' ';
            if (style) {
               elemento.setAttribute('style', previousStyle + style);
            }
            elemento.classList.add('animated', efecto);
            if (duracion > 0) {
               setTimeout(() => {
                  elemento.classList.remove('animated', efecto);
                  if (clase) {
                     elemento.classList.remove(clase);
                  }
                  if (style) {
                     elemento.removeAttribute('style');
                  }
                  elemento.setAttribute('style', previousStyle);
                  if (callback) {
                     callback();
                  }
               }, duracion);
            } else {
               elemento.classList.add('infinite');
            }
         }, delay);
      }
   }

   /**
    * @description Función que devuelve una cadena para hacer de contraseña.
    *              La contraseña incluirá letras mayúsculas, minúsculas, números y símbolos (si lo dice el parámetro incluirSimbolos).
    * @param len Longitud de la contraseña. Por defecto 7.
    * @param incluirSimbolos Si es true, se incluirán símbolos en la contraseña. Por defecto false.
    * @returns Contraseña generada.
    * @example generarContrasena() => 'aB3cD4e'
    * @example generarContrasena(10) => 'aB3cD4e5f6'
    * @example generarContrasena(10, true) => 'aB3cD4e5f6@7'
    */
   public generarContrasena(len: number = 7, incluirSimbolos: boolean = false): string {
      const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789' + (incluirSimbolos ? '.!@#$%-&*()_+' : '');
      let password = '';
      for (let i = 0; i < len; i++) {
         const at = Math.floor(Math.random() * charset.length);
         password += charset.charAt(at);
      }
      return password;
   }



   /**
    * @description Función que devuelve si una contraseña es segura o no.
    *              Tiene en cuenta la longitud mínima, si incluye mayúsculas, minúsculas, números y símbolos, según los parámetros.
    * @param contrasena Contraseña a comprobar.
    * @param minLongitud  Longitud mínima de la contraseña. Por defecto 7.
    * @param incluirMayusculas  Si es true, la contraseña debe incluir al menos una letra mayúscula. Por defecto true.
    * @param incluirMinusculas  Si es true, la contraseña debe incluir al menos una letra minúscula. Por defecto true.
    * @param incluirNumeros  Si es true, la contraseña debe incluir al menos un número. Por defecto true.
    * @param incluirSimbolos  Si es true, la contraseña debe incluir al menos un símbolo. Por defecto true.
    *                         Los símbolos admitidos son: .!@#$%^&*(),.?":{}|<>;-
    * @returns  Objeto con dos propiedades: esSegura (true si es segura, false si no) y mensaje (mensaje con los errores encontrados).
    * @example esContrasenaSegura('aB3.cD4e') => { esSegura: true, mensaje: '' }
    * @example esContrasenaSegura('aB3cD4e') => { esSegura: false, mensaje: 'La contraseña debe tener al menos un símbolo (guión, punto, arroba, almohadilla, porcentaje, etc.)' }
    * @example esContrasenaSegura('aB3cD4e', 8) => { esSegura: false, mensaje: 'La contraseña debe tener al menos 8 caracteres. La contraseña debe tener al menos un símbolo (guión, punto, arroba, almohadilla, porcentaje, etc.)' }
    */
   public esContrasenaSegura(contrasena: string, minLongitud: number = 7, incluirMayusculas: boolean = true, incluirMinusculas: boolean = true,
                             incluirNumeros: boolean = true, incluirSimbolos: boolean = true): { esSegura: boolean, mensaje: string } {
      const mensajes: string[] = [];
      let esSegura = true;

      if (contrasena.length < minLongitud) {
         mensajes.push(`La contraseña debe tener al menos ${minLongitud} caracteres.`);
         esSegura = false;
      }
      if (incluirMayusculas && !/[A-Z]/.test(contrasena)) {
         mensajes.push('La contraseña debe tener al menos una letra mayúscula.');
         esSegura = false;
      }
      if (incluirMinusculas && !/[a-z]/.test(contrasena)) {
         mensajes.push('La contraseña debe tener al menos una letra minúscula.');
         esSegura = false;
      }
      if (incluirNumeros && !/[0-9]/.test(contrasena)) {
         mensajes.push('La contraseña debe tener al menos un número.');
         esSegura = false;
      }
      if (incluirSimbolos && !/[!@#$%^&*(),.?":{}|<>;\-]/.test(contrasena)) {
         mensajes.push('La contraseña debe tener al menos un símbolo (guión, punto, arroba, almohadilla, porcentaje, etc.).');
         esSegura = false;
      }

      return { esSegura, mensaje: mensajes.join(' ') };
   }




   /**
    * @description Función que calcula la fortaleza de una contraseña.
    *             Devuelve un número entre 0 y 100 que indica la fortaleza de la contraseña.
    *             La fortaleza se calcula teniendo en cuenta la longitud, variedad de caracteres. Hay bonificación por longitud de más de 12 y penalizaciones por poca varidad (solo números, solo letras, etc.)
    *             Como referencia: 0-20: Muy débil, 21-40: Débil, 41-60: Aceptable, 61-80: Fuerte, 81-100: Muy fuerte
    * @param password Contraseña a comprobar.
    * @returns Número entre 0 y 100 que indica la fortaleza de la contraseña.
    * @example calculaFortalezaContrasena('aB3.cD4e') => 75
    * @example calculaFortalezaContrasena('aB3cD4e') => 80
    * @example calculaFortalezaContrasena('aB3cD4e') => 80
    */
   public calculaFortalezaContrasena(password: string): number {
      // Ajustes de puntuación
      const maxScore = 65; // Nuevo máximo considerando el algoritmo actual: 30 puntos por longitud + 25 puntos por variedad + 10 puntos de bonificación de longitud

      // Contribuciones
      const lengthScore = Math.min(password.length * 3, 30); // Cada carácter vale 3, máximo 30 puntos
      let varietyScore = 0;

      const hasLowercase = /[a-z]/.test(password);
      const hasUppercase = /[A-Z]/.test(password);
      const hasNumbers = /[0-9]/.test(password);
      const hasSymbols = /[!@#$%^&*(),.?":{}|<>]/.test(password);

      if (hasLowercase) varietyScore += 5;
      if (hasUppercase) varietyScore += 5;
      if (hasNumbers) varietyScore += 5;
      if (hasSymbols) varietyScore += 10; // Aumenta el puntaje por símbolos

      // Bonificación por longitud
      const bonus = password.length > 12 ? 10 : 0; // Bonificación si la contraseña tiene más de 12 caracteres

      // Penalizaciones por patrones comunes
      const penalties = [
         /^.{0,6}$/,  // Demasiado corta (6 o menos caracteres)
         /^[0-9]+$/,  // Solo números
         /^[a-zA-Z]+$/,  // Solo letras
      ].some((regex) => regex.test(password)) ? -10 : 0;

      // Cálculo de score original
      const rawScore = Math.max(0, lengthScore + varietyScore + bonus + penalties);

      // Escalar al rango de 0 a 100
      const score = Math.round((rawScore / maxScore) * 100);

      return score;
   }





   /**
    * @description Función que guarda en el local storage los filtros de una página.
    *              Los filtros se guardan en el local storage con la clave que se le pasa como parámetro.
    *              Si ya existen filtros guardados con esa clave, se sobreescriben.
    * @param clave Clave con la que se guardarán los filtros en el local storage.
    * @param filtros Filtros a guardar en el local storage. Objeto con los filtros.
    * @example const clave = 'gisesv2_ultimosFiltrosLsUsuarios';
    *          const filtros = { idPerfil: 1, soloActivos: true, idServicio: 2, idCentro: 3, idTurno: 4 };
    *          this.setFiltrosEnLocalStorage(clave, filtros);
    * @example this.setFiltrosEnLocalStorage('gisesv2_filtrosDummy', { idItem: 1, terminoBusqueda: 'Pepe' });
    */
   public setFiltrosEnLocalStorage(clave: string, filtros: any): void {
      localStorage.setItem(clave, JSON.stringify(filtros));
   }

   /**
    * @description Función que devuelve los filtros guardados en el local storage.
    *              Se le puede pasar un objeto con los valores por defecto de los filtros que devolverá si no hay filtros guardados.
    * @param clave Clave con la que se guardaron los filtros en el local storage.
    * @param valoresPorDefecto Valores por defecto de los filtros. Objeto con los valores por defecto.
    * @returns Filtros guardados en el local storage.
    *          Si no hay filtros guardados, devuelve los valores por defecto.
    *          Lo devuleve como un objeto con los valores por defecto y los guardados en el local storage.
    * @example const clave = 'gisesv2_ultimosFiltrosLsUsuarios';
    *          const valoresPorDefecto = { idPerfil: 0, soloActivos: false, idServicio: 0, idCentro: 0, idTurno: 0 };
    *          const filtros = this.getFiltrosDeLocalStorage(clave, valoresPorDefecto);
    * @example const filtros = this.getFiltrosDeLocalStorage('gisesv2_filtrosDummy');
    */
   public getFiltrosDeLocalStorage(clave: string, valoresPorDefecto: any = {}): any {
      const filtros = JSON.parse(localStorage.getItem(clave) || '{}');
      return { ...valoresPorDefecto, ...filtros };
   }

   /**
    * @description Función que devuelve si estamos en un servidor de desarrollo local o en emxdev.
    *               Útil para habilitar características de depuración o configuraciones específicas para desarrollo.
    * @returns true si estamos en un servidor de desarrollo, false si no.
    */
   public estamosEnUnServerDeDesarrollo(): boolean {
      const retorno: boolean = this.estamosEnDesarrolloLocalhost() || window.location.href.indexOf('emxdev') >= 0;
      return retorno;
   }

   /**
    * @description Función que devuelve si estamos en un servidor de desarrollo local.
    *              Es un servidor de desarrollo local si estamos en localhost o en una dirección IP privada.
    *              Útil para habilitar características de depuración o configuraciones específicas para desarrollo.
    * @returns true si estamos en un servidor de desarrollo, false si no.
    */
   public estamosEnDesarrolloLocalhost(): boolean {
      const retorno: boolean = window.location.href.indexOf('localhost') >= 0 || window.location.href.indexOf('192.168') >= 0;
      return retorno;
   }

   /**
    * @description Función que devuelve si estamos dentro de un iframe o no.
    * @returns true si estamos dentro de un iframe, false si no.
    */
   public estamosDentroDeUnIframe(): boolean {
      try {
         return window.self !== window.top;
      } catch (error) {
         return true;
      }
   }

   /**
    * @description Función que se encarga de hacer el típio seleccionar todo, seleccionar nada o invertir selección en un input type checkbox.
    * @param selector Selector css de los input type checkbox. Tiene que apuntar a todos los checkbox que se quieran cambiar.
    * @param accion Acción a realizar. Puede ser 'Todo', 'Nada' o 'Invertir'.
    * @returns Nada. Se cambia el estado de los checkbox.
    */
   public cambiarCheckboxes(selector: string, accion: 'Todo' | 'Nada' | 'Invertir'): void {
      const checkboxes = document.querySelectorAll(selector) as NodeListOf<HTMLInputElement>;
      checkboxes.forEach((checkbox: HTMLInputElement) => {
         if (checkbox.disabled) { return; }
         if (accion === 'Todo') {
            checkbox.checked = true;
         } else if (accion === 'Nada') {
            checkbox.checked = false;
         } else if (accion === 'Invertir') {
            checkbox.checked = !checkbox.checked;
         }
      });
   }

   /**
    * @description Función que devuelve si una cadena pasada como parámetro tiene un formato de email válido.
    * @param email Cadena a comprobar si tiene un formato de email válido.
    * @returns true si es un email válido, false si no.
    * @example esEmailValido('sadsa@asas') => false
    * @example esEmailValido('asds@asds.es') => true
    */
   public esEmailValido(email: string): boolean {
      const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      return regex.test(email);
   }

   /**
    * @description Función que suspende la ejecución durante un tiempo determinado.
    *              Útil para simular una espera en una función asíncrona.
    *              Se debe usar con async/await.
    * @param ms Tiempo en milisegundos que se quiere esperar. Por defecto 1000.
    * @returns Nada. Se espera el tiempo indicado.
    * @example await this.sleep(); // Espera 1 segundo
    * @example await this.sleep(5000); // Espera 5 segundos
    * @example await this.sleep(0); // No espera
    * @example await this.sleep(100); // Espera 100 milisegundos
    * @example Ejemplo de uso:
    *         async funcion async ejemplo() {
    *           console.log('Inicio');
    *          await this.sleep(2000);
    *          console.log('Fin');
    *        }
    */
   public sleep(ms: number = 1000): Promise<void> {
      return new Promise(resolve => setTimeout(resolve, ms));
   }

   /**
    * @description Función que devuelve si una cadena pasada como parámetro es una dirección IP válida.
    * @param ip Cadena a comprobar si es una dirección IP válida.
    * @returns true si es una dirección IP válida, false si no.
    * @example esIP('sadsd') => false
    * @example esIP('102.211.45.3') => true
    * @example esIP('102.344.45.3') => false
    */
   public esIP (ip: string): boolean {
      const validarIP = (ip: string): boolean => {
         const partes = ip.split('.');
         if (partes.length !== 4) { return false; }
         return partes.every(parte => parseInt(parte) >= 0 && parseInt(parte) <= 255);
      };
      const regex = /^([0-9]{1,3}\.){3}[0-9]{1,3}$/;
      return regex.test(ip) && validarIP(ip);

   }



   // ************************************************************************************
   // FUNCIONES DE APPOYO
   private padLeft(value: any, length: any): string {
      return value.toString().length < length ? this.padLeft('0' + value, length) : value;
   }

   /**
    * @description Convierte un número a un formato de dos dígitos, añadiendo un cero a la izquierda si es necesario.
    *              Ideal, por ejemplo, para la visualización de tiempos o fechas donde se requiere un formato consistente.
    * @param d Número a convertir
    * @returns Cadena con el número convertido a dos dígitos
    * @example numberTwoDigits(1) => '01'
    */
   public numberTwoDigits(d: number): string {
      if (0 <= d && d < 10) {
         return '0' + d.toString();
      }
      if (-10 < d && d < 0) {
         return '-0' + (-1 * d).toString();
      }
      return d.toString();
   }
}
