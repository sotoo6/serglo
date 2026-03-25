import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
   selector: 'app-skeleton-lista',
   standalone: true,
   imports: [
      CommonModule,
      SkeletonModule
   ],
   templateUrl: './skeleton-lista.component.html',
   styleUrls: []
})
export class SkeletonListaComponent {

   constructor() { }
}
