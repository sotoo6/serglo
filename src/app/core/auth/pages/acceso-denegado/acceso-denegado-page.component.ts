import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { LayoutService } from '@core/layouts/app-layouts/sidebar-layout/service/layout.service';

@Component({
  selector: 'app-acceso-denegado-page',
  imports: [ButtonModule, RouterModule],
  templateUrl: './acceso-denegado-page.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccesoDenegadoPageComponent {
   constructor(public layoutService: LayoutService) { }
}
