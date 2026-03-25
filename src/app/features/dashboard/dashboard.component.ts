import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
   selector: 'app-dashboard',
   standalone: true,
   imports: [RouterModule, CommonModule],
   templateUrl: './dashboard.component.html'
})
export class DashboardComponent {

   constructor() {
      console.log('🎉 Dashboard cargado');
   }
}
