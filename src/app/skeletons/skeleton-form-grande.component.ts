import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
   selector: 'app-skeleton-form-grande',
   standalone: true,
   imports: [
      CommonModule,
      SkeletonModule
   ],
   templateUrl: './skeleton-form-grande.component.html',
   styleUrls: []
})
export class SkeletonFormGrandeComponent {

   constructor() { }
}
