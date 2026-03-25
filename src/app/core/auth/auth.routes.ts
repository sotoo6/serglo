import { Routes } from '@angular/router';
import { AuthLayoutComponent } from '../layouts/auth-layout/auth-layout.component';
import { LoginPageComponentComponent } from './pages/login/login-page.component';
import { RecuperarPasswordComponent } from './pages/recuperar-password/recuperar-password.component';
import { MantenimientoPageComponent } from './pages/mantenimiento/mantenimiento-page.component';
import { AccesoDenegadoPageComponent } from './pages/acceso-denegado/acceso-denegado-page.component';

// estamos dentro de path /auth
export const authRoutes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginPageComponentComponent },
      { path: 'recuperar', component: RecuperarPasswordComponent },
      { path: 'mantenimiento', component: MantenimientoPageComponent },
      { path: 'denegado', component: AccesoDenegadoPageComponent },
      { path: '', pathMatch: 'full', redirectTo: 'login' }
    ]
  }
];
