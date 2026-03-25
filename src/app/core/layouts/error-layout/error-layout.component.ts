import { Component, OnInit } from '@angular/core';
import { RouterModule } from '@angular/router';
import { STORAGE_KEYS, StorageService } from '../../services/storage.service';
import { LayoutService } from '../app-layouts/sidebar-layout/service/layout.service';

@Component({
   templateUrl: 'error-layout.component.html',
   imports: [RouterModule],
   styles: [`
     :host {
       display: block;
     }
   `]
})

export class ErrorLayoutComponent implements OnInit {

   constructor(private storageService: StorageService, public layoutService: LayoutService) {
      // Cargar tema inicial del storage
      const darkModeEnabled = this.storageService.getItem(STORAGE_KEYS.DARK_MODE_ENABLED)
      if (darkModeEnabled) {
         document.documentElement.classList.add('app-dark');
      } else {
         document.documentElement.classList.remove('app-dark');
      } // Cambiar el color de la superficie en función del tema oscuro o claro
   }

   ngOnInit() { }

}
