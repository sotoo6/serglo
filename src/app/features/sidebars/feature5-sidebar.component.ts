import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
   selector: 'app-feature5-sidebar',
   standalone: true,
   imports: [CommonModule],
   template: `
      <div style="padding: 1rem; text-align: center;">
         <h3 class="text-lg font-bold text-surface-900 dark:text-surface-0" style="margin-bottom: 0.5rem;">Feature 5</h3>
         <p class="text-surface-600 dark:text-surface-400" style="margin-bottom: 4rem;">Ejemplo de sidebar dinamica para la pantalla feature 5.</p>
         <i class="pi pi-truck" style="font-size: 6rem; color: var(--p-primary-color); display: block; margin-bottom: 2rem;"></i>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Quien mucho abarca, poco aprieta."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"De tal palo, tal astilla."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm" style="margin-bottom: 0.75rem;">"Cria cuervos y te sacaran los ojos."</p>
         <p class="text-surface-500 dark:text-surface-400 italic text-sm">"No hay mal que por bien no venga."</p>
      </div>
   `
})
export class Feature5SidebarComponent {}
