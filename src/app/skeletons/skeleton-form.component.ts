import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkeletonModule } from 'primeng/skeleton';

@Component({
   selector: 'app-skeleton-form',
   standalone: true,
   imports: [
      CommonModule,
      SkeletonModule
   ],
   templateUrl: './skeleton-form.component.html',
   styleUrls: []
})
export class SkeletonFormComponent {

   constructor() { }
}
