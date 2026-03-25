# Serglo

Aplicacion web construida con Angular 19 + PrimeNG + Tailwind CSS.

Scaffolding generado a partir de EMXFAC Frontend por [Emerxente](https://emerxente.es).

## Stack Tecnologico

| Tecnologia | Version | Proposito |
|---|---|---|
| Angular | 19.1.0 | Framework principal |
| PrimeNG | 19.0.5 | Componentes UI |
| Tailwind CSS | 4.0.3 | Utilidades CSS |
| RxJS | 7.8.0 | Programacion reactiva |
| CryptoJS | 4.2.0 | Encriptacion storage |
| SweetAlert2 | 11.15.10 | Dialogos/alertas |
| ECharts | 5.6.0 | Graficos |
| TypeScript | 5.7.2 | Lenguaje |

## Estructura del Proyecto

```
src/app/
├── core/                     # Servicios singleton, guards, interceptors, layouts
│   ├── auth/                 # Autenticacion (login, guards, interceptors, modelos)
│   ├── config/               # Configuracion
│   ├── errors/               # Paginas de error (404, 403, 500)
│   ├── interceptors/         # Console interceptor
│   ├── layouts/              # Sidebar layout, topbar, footer, menu
│   ├── models/               # Modelos core (ApiResponse)
│   └── services/             # ApiService, StorageService, etc.
├── features/                 # Modulos de funcionalidad
│   ├── ejemplo/              # Feature CRUD de ejemplo
│   ├── dashboard.component   # Pagina principal
│   └── features.routes.ts    # Rutas de features
├── shared/                   # Componentes, directivas, pipes, utils compartidos
│   ├── components/spinner/
│   ├── directives/
│   ├── pipes/
│   ├── services/
│   └── utils/
└── skeletons/                # Componentes skeleton loading
```

## Guia de Inicio

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
ng serve

# Build de produccion
ng build

# Build demo
ng build --configuration demo
```

La app se sirve en `http://localhost:4200`.

### Credenciales de desarrollo

En entorno de desarrollo, el login se pre-rellena con credenciales de prueba.

## Environments

| Entorno | Archivo | URL API |
|---|---|---|
| Desarrollo | `environment.ts` | `http://localhost:3000/api` |
| Produccion | `environment.prod.ts` | `https://api.serglo.com` |
| Demo | `environment.demo.ts` | `https://api-demo.serglo.com` |

## Como Crear un Nuevo Feature

1. Crear estructura en `src/app/features/mi-feature/`:
   - `models/mi-feature.model.ts` — interfaz del modelo
   - `services/mi-feature.service.ts` — servicio CRUD con ApiService
   - `pages/lista/mi-feature-ls.component.ts` — listado con p-table
   - `pages/edicion/mi-feature-ed.component.ts` — formulario
   - `mi-feature.routes.ts` — rutas lazy loaded

2. Registrar en `features.routes.ts`:
   ```typescript
   {
      path: 'mi-feature',
      loadChildren: () => import('./mi-feature/mi-feature.routes')
         .then(m => m.miFeatureRoutes)
   },
   ```

3. (Opcional) Añadir card en `dashboard.component.html` y boton en `app.topbar.ts`.

Ver `src/app/features/ejemplo/` como referencia completa.

## Theming

- Preset PrimeNG: `src/app/app.palette.ts` (`SergloPrimengPreset`)
- Dark mode: fondo purpura `#4c153d`
- SCSS del layout: `src/assets/layout/`
- Variables dark/light: `src/assets/layout/variables/`

## Path Aliases

| Alias | Ruta |
|---|---|
| `@core/*` | `src/app/core/*` |
| `@shared/*` | `src/app/shared/*` |
| `@features/*` | `src/app/features/*` |
| `@env/*` | `src/environments/*` |

## Servicios Core

- **ApiService** — HTTP generico con CRUD y conversion automatica de tipos
- **StorageService** — localStorage/sessionStorage encriptado con CryptoJS (prefijo `SERGLO_`)
- **AuthService** — Login, logout, gestion de token JWT
- **LayoutService** — Estado del layout (tema, menu)
- **ThemeService** — Cambio de tema dark/light
