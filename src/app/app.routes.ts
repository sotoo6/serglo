import { Routes } from '@angular/router';
import { AuthGuard } from './core/auth/guards/auth.guard';

export const appRoutes: Routes = [
   { path: '', redirectTo: '/app', pathMatch: 'full' },

   // ============================================================================
   // ESPACIO PARA RUTAS PÚBLICAS PERSONALIZADAS (sin autenticación)
   // ============================================================================
   // Ejemplo de ruta pública:
   // {
   //    path: 'public/mi-feature/:param',
   //    loadComponent: () => import('./features/mi-feature/mi-feature.component')
   //       .then(m => m.MiFeatureComponent),
   //    data: {
   //       titulo: 'Mi Feature Pública',
   //       showSidebar: false
   //    }
   // },

   // ============================================================================
   // RUTAS PRIVADAS (requieren autenticación)
   // ============================================================================
   {
      path: 'app',
      canActivate: [AuthGuard],
      loadChildren: () => import('./features/features.routes').then(m => m.featuresRoutes)
   },
   {
      path: 'error',
      loadChildren: () => import('./core/errors/errors.routes').then(m => m.errorsRoutes)
   },
   {
      path: 'auth',
      loadChildren: () => import('./core/auth/auth.routes').then(m => m.authRoutes)
   },
   { path: '**', redirectTo: '/error/404' }
];
