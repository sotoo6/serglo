import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'enumToLabel',
  standalone: true // Importante para poder importar a otros componentes standalone
})
export class EnumToLabelPipe implements PipeTransform {
  transform(value: string | number | undefined | null, labels: Record<string | number, string>): string {
    if (value === null || value === undefined || !labels) {
      return ''; // O un valor por defecto como 'N/A'
    }
    // Aseguramos que la clave que usamos para buscar en labels sea del tipo correcto (string o number)
    const key = typeof value === 'number' ? value : String(value);
    return labels[key] || String(value); // Devuelve la etiqueta o el valor si no hay etiqueta
  }
}
