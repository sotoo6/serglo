import { Directive, HostListener } from '@angular/core';

/**
 * Directiva que selecciona todo el contenido de un input numérico al hacer clic.
 *
 * Problema que resuelve:
 * Al hacer clic en un campo p-inputNumber (precio, importe...) el cursor queda
 * posicionado donde se hizo clic. Si el usuario hace clic después del separador
 * decimal, teclea un dígito en medio del valor existente en lugar de reemplazarlo.
 *
 * Solución:
 * Al detectar un clic del ratón en el input, se selecciona todo el texto. Así,
 * el primer dígito que se teclee reemplaza el valor completo.
 *
 * Uso:
 * <p-inputNumber appSelectOnClick ... />
 */
@Directive({
   selector: '[appSelectOnClick]',
   standalone: true
})
export class SelectOnClickDirective {

   @HostListener('click', ['$event'])
   onClick(event: MouseEvent): void {
      const target = event.target as HTMLElement;
      // p-inputNumber envuelve un <input> interno; el click burbujea hasta aquí
      const input = target instanceof HTMLInputElement
         ? target
         : target.querySelector?.('input') ?? target.closest('p-inputnumber')?.querySelector('input');

      if (input instanceof HTMLInputElement) {
         // setTimeout 0 para que se ejecute DESPUÉS de que el navegador
         // haya posicionado el cursor (mouseup/click cycle)
         setTimeout(() => input.select());
      }
   }
}
