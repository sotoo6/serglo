import { Component } from '@angular/core';
import { environment } from '../../../../../../environments/environment';

@Component({
   standalone: true,
   selector: 'app-footer',
   template: `
      <div class="layout-footer">
         Serglo {{version}} by<span class="text-current">🚀</span><a href="https://emerxente.es" target="_blank" rel="noopener noreferrer" class="font-bold hover:text-red-300 text-red-400 -ml-1">Emerxente</a>
         - © {{currentYear}}
      </div>
   `
})
export class AppFooter {

   version: string = '';
   currentYear = new Date().getFullYear();

   constructor() {
      if (environment.mostrarVersion) {
         this.version = `v${environment.version}`;
      }
   }
}
