import { Directive, HostListener, Input } from '@angular/core';

/**
 * Directiva que convierte Enter en Tab para navegación rápida en formularios
 *
 * - Enter en INPUT/TEXTAREA → salta al siguiente campo
 * - Respeta p-select y p-datepicker (comportamiento nativo)
 * - Salta automáticamente sobre selects/datepickers al navegar
 * - Selecciona texto en inputs numéricos
 * - Si descripción vacía (no primera línea) → salta al botón "Crear factura"
 * - Si es el último campo del formulario → salta al botón de crear/submit
 *
 * Uso:
 * - En inputs normales: appEnterAsTab
 * - Para indicar que es el último campo: appEnterAsTab [appEnterAsTabLast]="true"
 * - Para especificar un botón personalizado: appEnterAsTab appEnterAsTabButton="btnMiBoton"
 */
@Directive({
  selector: '[appEnterAsTab]',
  standalone: true
})
export class EnterAsTabDirective {

  /**
   * Indica si este es el último campo navegable del formulario
   * Cuando es true, al presionar Enter saltará directamente al botón de crear
   */
  @Input() appEnterAsTabLast: boolean = false;

  /**
   * ID del botón al que saltar cuando se llega al último campo
   * Por defecto busca botones comunes de crear/submit
   */
  @Input() appEnterAsTabButton: string = '';

  @HostListener('keydown.enter', ['$event'])
  onEnter(event: Event): void {
    const keyEvent = event as KeyboardEvent;
    const target = keyEvent.target as HTMLElement;

    // Respetar comportamiento nativo de select/datepicker
    if (target.closest('p-select') || target.closest('p-datepicker')) {
      return;
    }

    // Ceder el control al componente padre cuando estamos dentro de p-autocomplete.
    // El manejo de Enter (selección de artículo + foco a descripción) lo gestiona
    // manejarTeclaArticulo en el div contenedor, evitando conflictos con PrimeNG.
    if (target.closest('p-autocomplete')) {
      return;
    }

    // Solo procesar inputs y textareas
    if (target.tagName !== 'INPUT' && target.tagName !== 'TEXTAREA') {
      return;
    }

    keyEvent.preventDefault();

    // Si se marcó como último campo, ir directamente al botón
    if (this.appEnterAsTabLast) {
      this.focusSubmitButton();
      return;
    }

    // Si es descripción vacía y no es primera línea → ir a botón crear
    if (this.shouldJumpToCreateButton(target)) {
      this.focusCreateButton();
      return;
    }

    // Intentar ir al siguiente campo
    const wentToNext = this.focusNext(target);

    // Si no hay más campos, ir al botón de submit
    if (!wentToNext) {
      this.focusSubmitButton();
    }
  }

  private shouldJumpToCreateButton(el: HTMLElement): boolean {
    // Verificar si es campo descripción (id="descripcion_N")
    const id = el.id;
    if (!id?.startsWith('descripcion_')) return false;

    // Verificar que está vacío
    const value = (el as HTMLTextAreaElement | HTMLInputElement).value;
    if (value?.trim()) return false;

    // Verificar que NO es la primera línea (índice > 0)
    const index = parseInt(id.split('_')[1], 10);
    return !isNaN(index) && index > 0;
  }

  private focusCreateButton(): void {
    const btn = document.querySelector('#btnCrearFactura button') as HTMLElement;
    if (btn) {
      setTimeout(() => btn.focus());
    }
  }

  /**
   * Busca y enfoca el botón de submit/crear del formulario
   */
  private focusSubmitButton(): void {
    // Primero buscar por ID personalizado si se especificó
    if (this.appEnterAsTabButton) {
      const customBtn = document.querySelector(`#${this.appEnterAsTabButton} button, button#${this.appEnterAsTabButton}`) as HTMLElement;
      if (customBtn && !customBtn.hasAttribute('disabled')) {
        setTimeout(() => customBtn.focus());
        return;
      }
    }

    // Buscar botones comunes de crear/submit en orden de prioridad
    const buttonSelectors = [
      '#btnCrearFactura button',
      '#btnCrear button',
      'button[type="submit"]:not([disabled])',
      'p-button[type="submit"] button:not([disabled])',
      'button.p-button-success:not([disabled])',
      'p-button[severity="success"] button:not([disabled])'
    ];

    for (const selector of buttonSelectors) {
      const btn = document.querySelector(selector) as HTMLElement;
      if (btn && !btn.hasAttribute('disabled')) {
        setTimeout(() => btn.focus());
        return;
      }
    }
  }

  /**
   * Navega al siguiente campo del formulario
   * @returns true si encontró y enfocó el siguiente campo, false si no hay más campos
   */
  private focusNext(current: HTMLElement): boolean {
    const form = current.closest('form');
    if (!form) return false;

    // Obtener inputs/textareas visibles y habilitados
    const elements = Array.from(form.querySelectorAll<HTMLElement>(
      'input:not([disabled]):not([type="hidden"]):not([type="radio"]), textarea:not([disabled])'
    )).filter(el => el.offsetParent !== null);

    const currentIndex = elements.indexOf(current);
    if (currentIndex === -1) return false;

    // Componentes de PrimeNG a ignorar (tienen inputs internos que no queremos navegar)
    const ignoreComponents = [
      'p-select',
      'p-datepicker',
      'p-selectbutton',
      'p-togglebutton',
      'p-checkbox',
      'p-radiobutton',
      'p-inputswitch'
    ];

    // Buscar siguiente que NO esté dentro de componentes a ignorar
    for (let i = currentIndex + 1; i < elements.length; i++) {
      const next = elements[i];
      const isInsideIgnoredComponent = ignoreComponents.some(comp => next.closest(comp));

      if (!isInsideIgnoredComponent) {
        setTimeout(() => {
          next.focus();
          if (next instanceof HTMLInputElement) next.select();
        });
        return true;
      }
    }

    // No se encontró siguiente campo
    return false;
  }
}
