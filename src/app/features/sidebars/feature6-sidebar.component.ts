import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
   selector: 'app-feature6-sidebar',
   standalone: true,
   imports: [CommonModule],
   template: `
      <div style="padding: 1rem; text-align: center;">
         <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0" style="margin-bottom: 0.5rem;">Feature 6</h3>
         <p class="text-surface-600 dark:text-surface-400" style="margin-bottom: 4rem;">Ejemplo de sidebar dinamica para la pantalla feature 6.</p>
         <i class="pi pi-cog" style="font-size: 6rem; color: var(--p-primary-color); display: block; margin-bottom: 2rem;"></i>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Agua que no has de beber, dejala correr."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"A buen entendedor, pocas palabras bastan."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Donde las dan, las toman."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm">"La union hace la fuerza."</p>
      </div>
   `
})
export class Feature6SidebarComponent {}
