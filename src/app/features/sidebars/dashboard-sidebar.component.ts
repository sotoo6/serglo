import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
   selector: 'app-dashboard-sidebar',
   standalone: true,
   imports: [CommonModule],
   template: `
      <div style="padding: 1rem; text-align: center;">
         <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0" style="margin-bottom: 0.5rem;">Dashboard</h3>
         <p class="text-surface-600 dark:text-surface-400" style="margin-bottom: 4rem;">Ejemplo de sidebar dinamica para la pantalla dashboard.</p>
         <i class="pi pi-list-check" style="font-size: 6rem; color: var(--p-primary-color); display: block; margin-bottom: 2rem;"></i>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Quien buen arbol se arrima, buena sombra le cobija."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Dime con quien andas y te dire quien eres."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"El saber no ocupa lugar."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm">"Mas vale maña que fuerza."</p>
      </div>
   `
})
export class DashboardSidebarComponent {}
