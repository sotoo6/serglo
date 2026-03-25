import { Routes } from '@angular/router';
import { AppSidebarLayout } from '../core/layouts/app-layouts/sidebar-layout/component/app.sidebar-layout';

/**
 * FEATURES ROUTES
 *
 * Este archivo define las rutas de tu aplicación que requieren autenticación.
 * Todas las rutas aquí están protegidas por AuthGuard (configurado en app.routes.ts).
 *
 * ESTRUCTURA RECOMENDADA:
 * - Cada feature debe tener su propia carpeta en src/app/features/
 * - Usa lazy loading para optimizar el tamaño del bundle inicial
 * - Define data.titulo y data.breadcrumb para navegación coherente
 * - Usa data.showSidebar: false si no necesitas la sidebar en esa ruta
 *
 * EJEMPLO DE ESTRUCTURA DE FEATURE:
 *
 * src/app/features/
 * ├── mi-feature/
 * │   ├── models/
 * │   │   └── mi-modelo.model.ts
 * │   ├── services/
 * │   │   └── mi-feature.service.ts
 * │   ├── pages/
 * │   │   ├── lista/
 * │   │   │   └── mi-feature-ls.component.ts
 * │   │   └── edicion/
 * │   │       └── mi-feature-ed.component.ts
 * │   └── mi-feature.routes.ts  (opcional)
 *
 * EJEMPLO DE RUTA:
 *
 * {
 *    path: 'mi-feature',
 *    children: [
 *       {
 *          path: '',
 *          loadComponent: () => import('./mi-feature/pages/lista/mi-feature-ls.component')
 *             .then(m => m.MiFeatureLsComponent),
 *          data: {
 *             titulo: 'Mi Feature',
 *             breadcrumb: [
 *                { nombre: 'Inicio', ruta: 'app' },
 *                { nombre: 'Mi Feature', ruta: 'app/mi-feature' }
 *             ],
 *             showSidebar: true
 *          }
 *       },
 *       {
 *          path: ':id',
 *          loadComponent: () => import('./mi-feature/pages/edicion/mi-feature-ed.component')
 *             .then(m => m.MiFeatureEdComponent),
 *          data: {
 *             titulo: 'Editar Mi Feature',
 *             breadcrumb: [
 *                { nombre: 'Inicio', ruta: 'app' },
 *                { nombre: 'Mi Feature', ruta: 'app/mi-feature' },
 *                { nombre: 'Editar', ruta: null }
 *             ],
 *             showSidebar: true
 *          }
 *       }
 *    ]
 * }
 */

export const featuresRoutes: Routes = [
   {
      path: '',
      component: AppSidebarLayout,
      children: [
         // ============================================================================
         // DASHBOARD / PÁGINA DE INICIO
         // ============================================================================
         {
            path: '',
            loadComponent: () => import('./dashboard/dashboard.component')
               .then(m => m.DashboardComponent),
            data: {
               titulo: 'Dashboard',
               breadcrumb: [{ nombre: 'Inicio', ruta: 'app' }],
               /* showSidebar: false, */
               sidebarContent: 'dashboard'
            }
         },

         // ============================================================================
         // AGREGA TUS RUTAS DE FEATURES AQUÍ
         // ============================================================================

         {
            path: 'feature1',
            loadComponent: () => import('./feature1/feature1.component').then(m => m.Feature1Component),
            data: { titulo: 'Feature 1', breadcrumb: [{ nombre: 'Inicio', ruta: 'app' }, { nombre: 'Feature 1', ruta: null }], sidebarContent: 'feature1' }
         },
         {
            path: 'feature2',
            loadComponent: () => import('./feature2/feature2.component').then(m => m.Feature2Component),
            data: { titulo: 'Feature 2', breadcrumb: [{ nombre: 'Inicio', ruta: 'app' }, { nombre: 'Feature 2', ruta: null }], sidebarContent: 'feature2' }
         },
         {
            path: 'feature3',
            loadComponent: () => import('./feature3/feature3.component').then(m => m.Feature3Component),
            data: { titulo: 'Feature 3', breadcrumb: [{ nombre: 'Inicio', ruta: 'app' }, { nombre: 'Feature 3', ruta: null }], sidebarContent: 'feature3' }
         },
         {
            path: 'feature4',
            loadComponent: () => import('./feature4/feature4.component').then(m => m.Feature4Component),
            data: { titulo: 'Feature 4', breadcrumb: [{ nombre: 'Inicio', ruta: 'app' }, { nombre: 'Feature 4', ruta: null }], sidebarContent: 'feature4' }
         },
         {
            path: 'feature5',
            loadComponent: () => import('./feature5/feature5.component').then(m => m.Feature5Component),
            data: { titulo: 'Feature 5', breadcrumb: [{ nombre: 'Inicio', ruta: 'app' }, { nombre: 'Feature 5', ruta: null }], sidebarContent: 'feature5' }
         },
         {
            path: 'feature6',
            loadComponent: () => import('./feature6/feature6.component').then(m => m.Feature6Component),
            data: { titulo: 'Feature 6', breadcrumb: [{ nombre: 'Inicio', ruta: 'app' }, { nombre: 'Feature 6', ruta: null }], sidebarContent: 'feature6' }
         },

         // ============================================================================
         // RUTA 404 (dentro de /app)
         // ============================================================================
         {
            path: '**',
            redirectTo: ''
         }
      ]
   }
];
