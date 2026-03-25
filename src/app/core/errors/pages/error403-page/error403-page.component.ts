import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-error403-page',
  imports: [],
  templateUrl: './error403-page.component.html',
  styles: `
    :host {
      display: block;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Error403PageComponent { }
