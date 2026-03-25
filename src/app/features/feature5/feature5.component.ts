import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
   selector: 'app-feature5',
   standalone: true,
   imports: [CommonModule, RouterModule],
   template: `
      <div class="card p-8">
         <h2 class="text-2xl font-bold text-surface-900 dark:text-surface-0 mb-4">Feature 5</h2>
         <p class="text-surface-600 dark:text-surface-400">Pagina del feature 5. Pendiente de implementar.</p>
      </div>
   `
})
export class Feature5Component {}
