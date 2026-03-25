import { Component, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LayoutSidebarService } from '../../../../services/layoutSidebar.service';
import { DashboardSidebarComponent } from '@features/sidebars/dashboard-sidebar.component';
import { Feature1SidebarComponent } from '@features/sidebars/feature1-sidebar.component';
import { Feature2SidebarComponent } from '@features/sidebars/feature2-sidebar.component';
import { Feature3SidebarComponent } from '@features/sidebars/feature3-sidebar.component';
import { Feature4SidebarComponent } from '@features/sidebars/feature4-sidebar.component';
import { Feature5SidebarComponent } from '@features/sidebars/feature5-sidebar.component';
import { Feature6SidebarComponent } from '@features/sidebars/feature6-sidebar.component';

@Component({
   selector: 'app-sidebar',
   standalone: true,
   imports: [
      CommonModule,
      DashboardSidebarComponent,
      Feature1SidebarComponent,
      Feature2SidebarComponent,
      Feature3SidebarComponent,
      Feature4SidebarComponent,
      Feature5SidebarComponent,
      Feature6SidebarComponent
   ],
   template: `
      <div class="layout-sidebar">
         <ng-container [ngSwitch]="layoutSidebarService.sidebarContent()">
            <app-dashboard-sidebar *ngSwitchCase="'dashboard'"></app-dashboard-sidebar>
            <app-feature1-sidebar *ngSwitchCase="'feature1'"></app-feature1-sidebar>
            <app-feature2-sidebar *ngSwitchCase="'feature2'"></app-feature2-sidebar>
            <app-feature3-sidebar *ngSwitchCase="'feature3'"></app-feature3-sidebar>
            <app-feature4-sidebar *ngSwitchCase="'feature4'"></app-feature4-sidebar>
            <app-feature5-sidebar *ngSwitchCase="'feature5'"></app-feature5-sidebar>
            <app-feature6-sidebar *ngSwitchCase="'feature6'"></app-feature6-sidebar>
            <div *ngSwitchDefault>Contenido por defecto</div>
         </ng-container>
      </div>
   `,
   styles: [`
      .layout-sidebar {
         height: calc(100vh - 8rem);
         overflow-y: auto;
      }
   `]
})
export class AppSidebar {
   constructor(
      public layoutSidebarService: LayoutSidebarService,
      public el: ElementRef
   ) { }
}
