import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';
import { STORAGE_KEYS, StorageService } from '../../services/storage.service';
import { LayoutService } from '../app-layouts/sidebar-layout/service/layout.service';

@Component({
   templateUrl: 'auth-layout.component.html',
   imports: [RouterModule],
   styles: [`
     :host {
       display: block;
     }
   `],
   encapsulation: ViewEncapsulation.None
})

export class AuthLayoutComponent implements OnInit {

   constructor(private storageService: StorageService, private layoutService: LayoutService) {
      // Cargar tema inicial del storage
      const darkModeEnabled = this.storageService.getItem(STORAGE_KEYS.DARK_MODE_ENABLED)
      // Si no hay configuración guardada, usar modo oscuro por defecto
      if (darkModeEnabled === null || darkModeEnabled === undefined) {
         document.documentElement.classList.add('app-dark');
         // Opcional: guardar la preferencia por defecto
         this.storageService.setItem(STORAGE_KEYS.DARK_MODE_ENABLED, true);
      } else if (darkModeEnabled) {
         document.documentElement.classList.add('app-dark');
      } else {
         document.documentElement.classList.remove('app-dark');
      }
   }

   ngOnInit() { }

}
