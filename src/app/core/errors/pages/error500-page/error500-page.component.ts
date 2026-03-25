import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-error500-page',
  imports: [],
  templateUrl: './error500-page.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error500PageComponent { }
