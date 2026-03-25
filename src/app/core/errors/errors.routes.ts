import { Routes } from '@angular/router';
import { ErrorLayoutComponent } from '../layouts/error-layout/error-layout.component';
import { Error404PageComponent } from './pages/error404-page/error404-page.component';
import { Error403PageComponent } from './pages/error403-page/error403-page.component';
import { Error500PageComponent } from './pages/error500-page/error500-page.component';

// estamos dentro de path /error
export const errorsRoutes: Routes = [
  {
    path: '',
    component: ErrorLayoutComponent,
    children: [
      { path: '404', component: Error404PageComponent },
      { path: '403', component: Error403PageComponent },
      { path: '500', component: Error500PageComponent },
      { path: '', pathMatch: 'full', redirectTo: '404' }
    ]
  }
];
