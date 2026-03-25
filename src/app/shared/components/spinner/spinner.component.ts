// Angular import
import { Component, OnDestroy, ViewEncapsulation, input, inject, effect } from '@angular/core';
import { Router, NavigationStart, NavigationEnd, NavigationCancel, NavigationError } from '@angular/router';
import { DOCUMENT } from '@angular/common';

// project import
import { Spinkit } from './spinkits';

@Component({
  selector: 'app-spinner',
  templateUrl: './spinner.component.html',
  styleUrls: ['./spinner.component.css', './spinkit-css/sk-line-material.css'],
  encapsulation: ViewEncapsulation.None
})
export class SpinnerComponent implements OnDestroy {
  private router = inject(Router);
  private document = inject<Document>(DOCUMENT);

  // public props
  isSpinnerVisible = true;
  Spinkit = Spinkit;
  backgroundColor = input('#5da732');
  spinner = input(Spinkit.skLine);

  // Constructor
  constructor() {
   effect(() => {
     this.router.events.subscribe({
      next: (event) => {
        if (event instanceof NavigationStart) {
         this.isSpinnerVisible = true;
        } else if (event instanceof NavigationEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
         // this.isSpinnerVisible = false;
        }
      },
      error: () => {
      //   this.isSpinnerVisible = false;
      }
     });
   });
  }

  // life cycle event
  ngOnDestroy(): void {
    this.isSpinnerVisible = false;
  }
}
