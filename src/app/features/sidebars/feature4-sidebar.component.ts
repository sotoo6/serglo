import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
   selector: 'app-feature4-sidebar',
   standalone: true,
   imports: [CommonModule],
   template: `
      <div style="padding: 1rem; text-align: center;">
         <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0" style="margin-bottom: 0.5rem;">Feature 4</h3>
         <p class="text-surface-600 dark:text-surface-400" style="margin-bottom: 4rem;">Ejemplo de sidebar dinamica para la pantalla feature 4.</p>
         <i class="pi pi-chart-bar" style="font-size: 6rem; color: var(--p-primary-color); display: block; margin-bottom: 2rem;"></i>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"En boca cerrada no entran moscas."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Mas vale tarde que nunca."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Quien siembra vientos, recoge tempestades."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm">"A falta de pan, buenas son tortas."</p>
      </div>
   `
})
export class Feature4SidebarComponent {}
