import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
   selector: 'app-feature3-sidebar',
   standalone: true,
   imports: [CommonModule],
   template: `
      <div style="padding: 1rem; text-align: center;">
         <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0" style="margin-bottom: 0.5rem;">Feature 3</h3>
         <p class="text-surface-600 dark:text-surface-400" style="margin-bottom: 4rem;">Ejemplo de sidebar dinamica para la pantalla feature 3.</p>
         <i class="pi pi-server" style="font-size: 6rem; color: var(--p-primary-color); display: block; margin-bottom: 2rem;"></i>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Mas vale pajaro en mano que ciento volando."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Al mal tiempo, buena cara."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Ojos que no ven, corazon que no siente."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm">"Cada maestrillo tiene su librillo."</p>
      </div>
   `
})
export class Feature3SidebarComponent {}
