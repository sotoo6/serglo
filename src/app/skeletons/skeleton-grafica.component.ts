import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
   selector: 'app-skeleton-grafica',
   standalone: true,
   imports: [
      CommonModule,
      SkeletonModule
   ],
   templateUrl: './skeleton-grafica.component.html',
   styleUrls: []
})
export class SkeletonGraficaComponent {

   constructor() { }
}
