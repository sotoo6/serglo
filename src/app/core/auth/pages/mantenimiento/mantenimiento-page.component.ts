import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FontAwesomeModule, FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { faScrewdriverWrench } from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-mantenimiento-page',
  imports: [FontAwesomeModule],
  templateUrl: './mantenimiento-page.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MantenimientoPageComponent {
   constructor(library: FaIconLibrary) {
      library.addIcons(faScrewdriverWrench);
   }
}
