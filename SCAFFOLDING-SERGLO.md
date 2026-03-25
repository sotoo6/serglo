# Scaffolding Serglo — Guia de Preparacion

> Documento de referencia para crear el proyecto **Serglo** a partir del scaffolding de **EMXFAC Frontend**.

---

## Indice

1. [Stack Tecnologico](#stack-tecnologico)
2. [Arquitectura del Proyecto Original](#arquitectura-del-proyecto-original)
3. [Que se conserva en el scaffolding](#que-se-conserva-en-el-scaffolding)
4. [Que se elimina](#que-se-elimina)
5. [Tareas de Preparacion (17 Fases)](#tareas-de-preparacion)
6. [Archivos Criticos a Modificar](#archivos-criticos-a-modificar)
7. [Inventario de Eliminacion](#inventario-de-eliminacion)
8. [Inventario de Conservacion](#inventario-de-conservacion)
9. [Checklist de Verificacion Final](#checklist-de-verificacion-final)
10. [Guia Rapida: Como Crear un Nuevo Feature](#guia-rapida-como-crear-un-nuevo-feature)

---

## Stack Tecnologico

| Tecnologia | Version | Proposito |
|---|---|---|
| Angular | 19.1.0 | Framework principal |
| PrimeNG | 19.0.5 | Libreria de componentes UI |
| @primeng/themes | 19.0.5 | Sistema de theming PrimeNG |
| Tailwind CSS | 4.0.3 | Utilidades CSS |
| tailwindcss-primeui | 0.3.4 | Integracion Tailwind + PrimeNG |
| PrimeIcons | 7.0.0 | Iconos |
| RxJS | 7.8.0 | Programacion reactiva |
| CryptoJS | 4.2.0 | Encriptacion de tokens/storage |
| SweetAlert2 | 11.15.10 | Dialogos/alertas |
| ECharts | 5.6.0 | Graficos (opcional) |
| FontAwesome | 6.7.2 | Iconos adicionales |
| TypeScript | 5.7.2 | Lenguaje |
| Zone.js | 0.15.0 | Change detection |

---

## Arquitectura del Proyecto Original

```
src/
├── app/
│   ├── core/                              # Servicios singleton, guards, interceptors
│   │   ├── auth/
│   │   │   ├── guards/
│   │   │   │   ├── auth.guard.ts          # Guard de autenticacion (canActivate)
│   │   │   │   ├── modulo-articulos.guard.ts   ← ELIMINAR
│   │   │   │   └── modulo-tickets.guard.ts     ← ELIMINAR
│   │   │   ├── interceptors/
│   │   │   │   ├── auth-token.interceptor.ts   # Inyecta token JWT en requests
│   │   │   │   └── auth-error.interceptor.ts   # Maneja 401 (sesion expirada)
│   │   │   ├── models/
│   │   │   │   └── usuario.model.ts       # Interfaz Usuario
│   │   │   ├── pages/
│   │   │   │   ├── login/                 # Pagina de login
│   │   │   │   ├── recuperar-password/    # Recuperacion de contraseña
│   │   │   │   ├── mantenimiento/         # Pagina de mantenimiento
│   │   │   │   └── acceso-denegado/       # Pagina de acceso denegado
│   │   │   ├── services/
│   │   │   │   └── auth.service.ts        # Servicio de autenticacion
│   │   │   └── auth.routes.ts
│   │   ├── config/
│   │   ├── errors/                        # Paginas de error (404, 403, 500)
│   │   ├── interceptors/
│   │   │   └── console.interceptor.ts     # Interceptor de consola (prod)
│   │   ├── layouts/
│   │   │   ├── app-layouts/
│   │   │   │   └── sidebar-layout/
│   │   │   │       ├── component/
│   │   │   │       │   ├── app.sidebar-layout.ts   # Layout principal
│   │   │   │       │   ├── app.topbar.ts           # Barra superior
│   │   │   │       │   ├── app.sidebar.ts          # Barra lateral
│   │   │   │       │   ├── app.footer.ts           # Pie de pagina
│   │   │   │       │   ├── app.menu.ts             # Menu
│   │   │   │       │   ├── app.menuitem.ts         # Item de menu
│   │   │   │       │   ├── app.configurator.ts     # Configurador PrimeNG
│   │   │   │       │   └── app.floatingconfigurator.ts
│   │   │   │       └── service/
│   │   │   │           └── layout.service.ts       # Servicio de layout
│   │   │   ├── auth-layout/
│   │   │   └── error-layout/
│   │   ├── models/
│   │   │   └── api-response.model.ts      # Wrapper generico ApiResponse<T>
│   │   └── services/
│   │       ├── auth.service.ts
│   │       ├── api.service.ts             # Servicio HTTP base (CRUD)
│   │       ├── storage.service.ts         # Almacenamiento encriptado
│   │       ├── external-conf.service.ts   # Config externa (debug)
│   │       └── layoutSidebar.service.ts   # Servicio del sidebar
│   │
│   ├── features/                          # Modulos de funcionalidad
│   │   ├── articulos/          ← ELIMINAR
│   │   ├── clientes/           ← ELIMINAR
│   │   ├── facturas/           ← ELIMINAR
│   │   ├── formas-pago/        ← ELIMINAR
│   │   ├── series-facturacion/ ← ELIMINAR
│   │   ├── tickets/            ← ELIMINAR
│   │   ├── instrucciones/      ← ELIMINAR
│   │   ├── dashboard.component.ts         # Pagina principal → SIMPLIFICAR
│   │   ├── dashboard.component.html       # Template dashboard → SIMPLIFICAR
│   │   └── features.routes.ts             # Rutas features → LIMPIAR
│   │
│   ├── shared/                            # Componentes/servicios compartidos
│   │   ├── components/
│   │   │   ├── pdf-selector-dialog/  ← ELIMINAR
│   │   │   └── spinner/              # Conservar
│   │   ├── directives/                # Conservar
│   │   ├── models/                    # Conservar
│   │   ├── pipes/                     # Conservar
│   │   ├── services/
│   │   │   └── theme-service.ts       # Conservar
│   │   └── utils/                     # Conservar
│   │
│   ├── skeletons/                     # Revisar
│   ├── app.component.ts
│   ├── app.component.html
│   ├── app.config.ts                  # Configuracion de providers
│   ├── app.routes.ts                  # Rutas principales
│   └── app.palette.ts                 # Preset de colores PrimeNG
│
├── environments/
│   ├── environment.ts                 # Desarrollo
│   ├── environment.prod.ts            # Produccion
│   └── environment.demo.ts            # Demo
│
├── assets/
│   ├── conf/external-conf.json        # Config de debug
│   ├── imgs/                          # Logos e imagenes
│   └── layout/                        # SCSS del layout completo
│       ├── layout.scss
│       ├── _core.scss, _topbar.scss, _menu.scss, _footer.scss
│       ├── _main.scss, _responsive.scss, _typography.scss
│       ├── _utils.scss, _mixins.scss, _preloading.scss
│       └── variables/ (_common.scss, _dark.scss, _light.scss)
│
├── styles.scss                        # Estilos globales
├── tailwind.css                       # Tailwind entry
├── main.ts                            # Bootstrap
└── index.html                         # HTML principal
```

---

## Que se conserva en el scaffolding

### Autenticacion completa
- Login (componente + template)
- AuthService (login, logout, token management, session expiration)
- AuthGuard (proteccion de rutas)
- AuthTokenInterceptor (inyeccion de token en requests)
- AuthErrorInterceptor (manejo de 401)
- Recuperar contraseña, mantenimiento, acceso denegado
- Modelo Usuario

### Layout completo
- **Topbar**: logo, nombre empresa, toggle dark mode, cambiar contraseña, cerrar sesion
- **Sidebar**: estructura con visibilidad toggle y persistencia en localStorage
- **Footer**: branding + version + copyright
- **Sidebar Layout**: contenedor principal con responsive design

### Servicios core
- `ApiService`: HTTP generico con CRUD, conversion automatica de tipos, wrapper ApiResponse
- `StorageService`: localStorage/sessionStorage encriptado con CryptoJS, BroadcastChannel para tabs
- `ExternalConfService`: configuracion externa via JSON (debug)
- `LayoutService`: estado del layout (tema, menu)
- `LayoutSidebarService`: visibilidad y contenido del sidebar
- `ThemeService`: cambio de tema dark/light

### Infraestructura
- Routing con lazy loading
- Paginas de error (404, 403, 500)
- Console interceptor (niveles de debug en produccion)
- Theming PrimeNG + Tailwind CSS
- Path aliases (`@core/`, `@shared/`, `@features/`, `@env/`)
- Build configurations (dev, prod, demo)
- ESLint + Prettier

### Componentes shared
- Spinner
- Directivas: SelectOnClick, EnterAsTab
- Pipe: EnumToLabel
- Utilidades genericas

### Dashboard (simplificado)
- 2 cards de ejemplo (Feature 1, Feature 2) para preservar la estructura de navegacion

---

## Que se elimina

| Elemento | Razon |
|---|---|
| `features/articulos/` | Logica de negocio EMXFAC |
| `features/clientes/` | Logica de negocio EMXFAC |
| `features/facturas/` | Logica de negocio EMXFAC |
| `features/formas-pago/` | Logica de negocio EMXFAC |
| `features/series-facturacion/` | Logica de negocio EMXFAC |
| `features/tickets/` | Logica de negocio EMXFAC |
| `features/instrucciones/` | Instrucciones contextuales EMXFAC |
| `guards/modulo-articulos.guard.ts` | Guard especifico de feature |
| `guards/modulo-tickets.guard.ts` | Guard especifico de feature |
| `shared/components/pdf-selector-dialog/` | Componente especifico EMXFAC |
| `assets/*.pdf` | Documentos de declaracion EMXFAC |
| Botones topbar de features | Navegacion especifica EMXFAC |
| Contenido contextual del sidebar | ngSwitch de instrucciones EMXFAC |
| Señales de configuracion (`mostrarArticulos`, etc.) | Feature flags EMXFAC |
| Credenciales hardcodeadas de dev | Seguridad |

---

## Tareas de Preparacion

### FASE 1 — Crear el proyecto

| # | Tarea | Detalle |
|---|---|---|
| 1 | Copiar proyecto base | Copiar `frontend/` a `serglo/`. Excluir `node_modules/`, `dist/`, `.angular/` |

### FASE 2 — Eliminar features de negocio

| # | Tarea | Detalle |
|---|---|---|
| 2 | Eliminar features | Eliminar carpetas: `articulos/`, `clientes/`, `facturas/`, `formas-pago/`, `series-facturacion/`, `tickets/`, `instrucciones/` |
| 3 | Eliminar guards especificos | Eliminar `modulo-articulos.guard.ts`, `modulo-tickets.guard.ts`. Conservar `auth.guard.ts` |
| 4 | Eliminar shared especificos | Eliminar `pdf-selector-dialog/`. Conservar spinner, directives, pipes, utils, theme-service |
| 5 | Eliminar assets especificos | Eliminar archivos PDF de declaraciones. Conservar logos, layout SCSS, external-conf |
| 6 | Eliminar skeletons especificos | Revisar `skeletons/` y eliminar contenido EMXFAC |

### FASE 3 — Simplificar Dashboard

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 7 | Simplificar TS | `src/app/features/dashboard.component.ts` | Eliminar señales `mostrarArticulos`, `mostrarTickets`, `mostrarFormasPago`. Eliminar logica de `configuracion`. Dejar estructura basica |
| 8 | Simplificar HTML | `src/app/features/dashboard.component.html` | Titulo → "Serglo". Conservar solo 2 cards de ejemplo. Eliminar 4 cards restantes y bloques `@if` |

### FASE 4 — Simplificar Topbar

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 9 | Limpiar topbar | `src/app/core/layouts/.../app.topbar.ts` | Eliminar 6 botones de features EMXFAC. Cambiar logo a "Serglo". Conservar: toggle sidebar, dark mode, cambiar contraseña, cerrar sesion. Añadir 2 botones ejemplo. Eliminar PdfSelectorDialogComponent, señales de config, `abrirDialogoDeclaraciones()` |

### FASE 5 — Simplificar Sidebar

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 10 | Limpiar sidebar | `src/app/core/layouts/.../app.sidebar.ts` | Eliminar todos los ngSwitch cases EMXFAC. Dejar placeholder generico. Eliminar imports de instrucciones |

### FASE 6 — Simplificar Footer

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 11 | Actualizar footer | `src/app/core/layouts/.../app.footer.ts` | Cambiar "EMXFAC" por "Serglo". Conservar link a Emerxente |

### FASE 7 — Limpiar rutas

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 12 | Limpiar features.routes | `src/app/features/features.routes.ts` | Eliminar rutas de negocio. Conservar Dashboard + wildcard. Conservar comentarios de ejemplo |
| 13 | Verificar app.routes | `src/app/app.routes.ts` | Ya es generico — verificar que no requiere cambios |

### FASE 8 — Limpiar servicios y modelos core

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 14 | Generalizar auth.service | `src/app/core/auth/services/auth.service.ts` | Cambiar endpoint `/Empresa/login` → `/Auth/login`. Generalizar comentarios del mapeo |
| 15 | Verificar api.service | `src/app/core/services/api.service.ts` | Es generico — sin cambios |
| 16 | Cambiar prefijo storage | `src/app/core/services/storage.service.ts` | Prefijo `EMXFAC_` → `SERGLO_` |
| 17 | Limpiar token interceptor | `src/app/core/auth/interceptors/auth-token.interceptor.ts` | Eliminar rutas publicas especificas de EMXFAC |
| 18 | Limpiar error interceptor | `src/app/core/auth/interceptors/auth-error.interceptor.ts` | Eliminar exclusiones de rutas EMXFAC |
| 19 | Verificar usuario.model | `src/app/core/auth/models/usuario.model.ts` | Conservar — es generico. Documentar campo `idempresa` |
| 20 | Verificar api-response.model | `src/app/core/models/api-response.model.ts` | Sin cambios |

### FASE 9 — Limpiar configuracion y theming

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 21 | Renombrar preset + dark theme | `src/app/app.palette.ts` | `EMXFACPrimengPreset` → `SergloPrimengPreset`. **Cambiar fondo dark mode a `#4c153d`** (surface palette dark: 900 y derivados). Actualizar tambien `_dark.scss` si referencia colores de superficie |
| 22 | Actualizar config | `src/app/app.config.ts` | Actualizar import del preset renombrado |
| 23 | Verificar app.component | `src/app/app.component.ts` | Verificar que no tenga logica EMXFAC |

### FASE 10 — Actualizar environments

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 24 | Environment dev | `src/environments/environment.ts` | `URL_SERVICIOS` → `http://localhost:3000/api`, version → `0.0.1` |
| 25 | Environment prod | `src/environments/environment.prod.ts` | `URL_SERVICIOS` → `https://api.serglo.com`, version → `0.0.1` |
| 26 | Environment demo | `src/environments/environment.demo.ts` | `URL_SERVICIOS` → `https://api-demo.serglo.com`, version → `0.0.1` |

### FASE 11 — Actualizar metadatos del proyecto

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 27 | package.json | `package.json` | name → `serglo`, version → `0.0.1` |
| 28 | angular.json | `angular.json` | Nombre proyecto → `serglo`, output → `dist/serglo` |
| 29 | index.html | `src/index.html` | `<title>` → "Serglo" |
| 30 | tsconfig.json | `tsconfig.json` | Sin cambios — path aliases son genericos |

### FASE 12 — Limpiar Login

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 31 | Actualizar login | `src/app/core/auth/pages/login/` | Branding → "Serglo". **CONSERVAR credenciales hardcodeadas de dev** (se necesitan para trabajar sin backend) |
| 32 | Verificar auth auxiliares | `recuperar-password/`, `mantenimiento/`, `acceso-denegado/` | Conservar — son genericos |

### FASE 13 — Limpiar paginas de error

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 33 | Verificar error pages | `src/app/core/errors/` | 404, 403, 500 — verificar sin branding EMXFAC |

### FASE 14 — Limpieza de configuracion

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 34 | Revisar ESLint | `eslint.config.js` | Considerar cambiar prefijo selector de `'p'` a `'app'` |
| 35 | Verificar Prettier | `.prettierrc.json` | Sin cambios |
| 36 | Limpiar secretos | `storage.service.ts` y global | Cambiar clave AES. Buscar API keys y credenciales |

### FASE 15 — Crear feature de ejemplo (opcional)

| # | Tarea | Archivo | Detalle |
|---|---|---|---|
| 37 | Feature ejemplo | `src/app/features/ejemplo/` | Crear modelo, servicio CRUD, listado (PrimeNG Table), formulario, rutas. Registrar en features.routes. Conectar con cards del dashboard |

**Estructura del feature de ejemplo:**
```
src/app/features/ejemplo/
├── models/
│   └── ejemplo.model.ts          # export interface Ejemplo { id: number; nombre: string; ... }
├── services/
│   └── ejemplo.service.ts        # CRUD con ApiService
├── pages/
│   ├── lista/
│   │   └── ejemplo-ls.component.ts   # Listado con p-table
│   └── edicion/
│       └── ejemplo-ed.component.ts   # Formulario con PrimeNG
└── ejemplo.routes.ts             # Rutas lazy loaded
```

### FASE 16 — Documentacion

| # | Tarea | Detalle |
|---|---|---|
| 38 | README.md | Descripcion, stack, estructura, guia de inicio, como crear features, theming, environments |
| 39 | CHANGELOG.md | v0.0.1 — Scaffolding inicial |

### FASE 17 — Verificacion final

| # | Tarea | Detalle |
|---|---|---|
| 40 | `npm install` | Verificar dependencias sin errores |
| 41 | `ng serve` | Verificar compilacion sin errores |
| 42 | Test funcional | Login → Dashboard (2 cards) → Topbar (dark mode, logout, sidebar) → Footer → 404 |
| 43 | `ng build` | Build de produccion exitoso |

No realizar esta ultima tarea hasta tener mi confirmacion: 

| 44 | Git init | Nuevo repo: `git init` + primer commit "feat: Serglo scaffolding Angular 19 + PrimeNG + Tailwind" |

---

## Archivos Criticos a Modificar

| Archivo | Accion | Prioridad |
|---|---|---|
| `src/app/features/dashboard.component.ts` | Simplificar (eliminar señales y logica config) | Alta |
| `src/app/features/dashboard.component.html` | Reducir a 2 cards, titulo "Serglo" | Alta |
| `src/app/features/features.routes.ts` | Eliminar rutas de negocio | Alta |
| `src/app/core/layouts/.../app.topbar.ts` | Eliminar botones EMXFAC, renombrar branding | Alta |
| `src/app/core/layouts/.../app.sidebar.ts` | Eliminar contenido contextual | Alta |
| `src/app/core/layouts/.../app.footer.ts` | Cambiar "EMXFAC" → "Serglo" | Media |
| `src/app/core/auth/services/auth.service.ts` | Generalizar endpoint login | Media |
| `src/app/core/services/storage.service.ts` | Prefijo `EMXFAC_` → `SERGLO_` | Media |
| `src/app/app.palette.ts` | Renombrar `EMXFACPrimengPreset` → `SergloPrimengPreset` | Media |
| `src/app/app.config.ts` | Actualizar import del preset | Media |
| `src/environments/environment*.ts` | URLs placeholder Serglo | Media |
| `package.json` | name → `serglo`, version → `0.0.1` | Media |
| `angular.json` | Proyecto → `serglo`, output → `dist/serglo` | Media |
| `src/index.html` | Titulo → "Serglo" | Baja |
| `src/app/core/auth/pages/login/` | Branding → "Serglo" | Baja |

---

## Inventario de Eliminacion

```
# Carpetas completas
src/app/features/articulos/
src/app/features/clientes/
src/app/features/facturas/
src/app/features/formas-pago/
src/app/features/series-facturacion/
src/app/features/tickets/
src/app/features/instrucciones/
src/app/shared/components/pdf-selector-dialog/

# Archivos individuales
src/app/core/auth/guards/modulo-articulos.guard.ts
src/app/core/auth/guards/modulo-tickets.guard.ts

# Assets
src/assets/DECLARACION RESPONSABLE EMXFAC V.1.pdf
src/assets/responsibility_declaration_fiskaly_test.pdf
```

---

## Inventario de Conservacion

```
# Core - Autenticacion
src/app/core/auth/guards/auth.guard.ts
src/app/core/auth/interceptors/auth-token.interceptor.ts    (tras limpieza)
src/app/core/auth/interceptors/auth-error.interceptor.ts    (tras limpieza)
src/app/core/auth/models/usuario.model.ts
src/app/core/auth/pages/login/
src/app/core/auth/pages/recuperar-password/
src/app/core/auth/pages/mantenimiento/
src/app/core/auth/pages/acceso-denegado/
src/app/core/auth/services/auth.service.ts                  (tras generalizar)
src/app/core/auth/auth.routes.ts

# Core - Servicios
src/app/core/services/api.service.ts
src/app/core/services/storage.service.ts                    (tras cambiar prefijo)
src/app/core/services/external-conf.service.ts
src/app/core/services/layoutSidebar.service.ts

# Core - Layout
src/app/core/layouts/                                        (toda la estructura)
src/app/core/interceptors/console.interceptor.ts

# Core - Modelos y Errores
src/app/core/models/api-response.model.ts
src/app/core/errors/                                         (404, 403, 500)

# Shared
src/app/shared/components/spinner/
src/app/shared/directives/select-on-click.directive.ts
src/app/shared/directives/enter-as-tab.directive.ts
src/app/shared/pipes/enum-to-label.pipe.ts
src/app/shared/services/theme-service.ts
src/app/shared/utils/utils.ts

# Assets
src/assets/layout/                                           (todos los SCSS)
src/assets/conf/external-conf.json
src/assets/imgs/logo-emer.svg
src/assets/imgs/logo-emer.png
src/assets/demo/                                             (opcional)

# Configuracion raiz
angular.json, package.json, tsconfig.json, tsconfig.app.json
eslint.config.js, .prettierrc.json, .prettierignore
.postcssrc.json, tailwind.css
```

---

## Checklist de Verificacion Final

- [ ] `npm install` ejecuta sin errores
- [ ] `ng serve` compila y arranca sin errores
- [ ] Pagina de login carga correctamente con branding "Serglo"
- [ ] Login funcional redirige al Dashboard
- [ ] Dashboard muestra 2 cards de ejemplo
- [ ] Topbar: logo "Serglo", toggle dark mode, cambiar contraseña, cerrar sesion
- [ ] Sidebar: se muestra/oculta correctamente con el toggle
- [ ] Footer: muestra "Serglo v0.0.1 by Emerxente"
- [ ] Cerrar sesion redirige a login
- [ ] URL inexistente redirige a pagina 404
- [ ] Paginas de error (404, 403, 500) cargan sin branding EMXFAC
- [ ] Interceptor de token inyecta JWT en requests POST
- [ ] Interceptor de error maneja 401 y redirige a login
- [ ] `ng build` build de produccion exitoso
- [ ] Busqueda global: cero referencias a "EMXFAC" (excepto comentarios de origen si los hay)
- [ ] Clave AES de encriptacion cambiada
- [ ] Credenciales de dev conservadas para trabajar sin backend
- [ ] Dark mode usa fondo `#4c153d`
- [ ] Prefijo de localStorage es `SERGLO_`
- [ ] Git: nuevo repositorio inicializado con commit inicial

---

## Guia Rapida: Como Crear un Nuevo Feature

### 1. Crear la estructura de carpetas

```
src/app/features/mi-feature/
├── models/
│   └── mi-feature.model.ts
├── services/
│   └── mi-feature.service.ts
├── pages/
│   ├── lista/
│   │   └── mi-feature-ls.component.ts
│   └── edicion/
│       └── mi-feature-ed.component.ts
└── mi-feature.routes.ts
```

### 2. Definir el modelo

```typescript
// src/app/features/mi-feature/models/mi-feature.model.ts
export interface MiFeature {
   id: number;
   nombre: string;
   // ... campos del modelo
}
```

### 3. Crear el servicio

```typescript
// src/app/features/mi-feature/services/mi-feature.service.ts
import { Injectable } from '@angular/core';
import { ApiService } from '@core/services/api.service';
import { MiFeature } from '../models/mi-feature.model';

@Injectable({ providedIn: 'root' })
export class MiFeatureService {
   private endpoint = 'MiFeature';

   constructor(private apiService: ApiService) {}

   getAll() { return this.apiService.get<MiFeature[]>(this.endpoint); }
   getById(id: number) { return this.apiService.get<MiFeature>(`${this.endpoint}/${id}`); }
   create(item: MiFeature) { return this.apiService.post<MiFeature>(this.endpoint, item); }
   update(id: number, item: MiFeature) { return this.apiService.put<MiFeature>(`${this.endpoint}/${id}`, item); }
   delete(id: number) { return this.apiService.delete(`${this.endpoint}/${id}`); }
}
```

### 4. Crear las rutas del feature

```typescript
// src/app/features/mi-feature/mi-feature.routes.ts
import { Routes } from '@angular/router';

export const miFeatureRoutes: Routes = [
   {
      path: '',
      loadComponent: () => import('./pages/lista/mi-feature-ls.component')
         .then(m => m.MiFeatureLsComponent),
      data: {
         titulo: 'Mi Feature',
         breadcrumb: [
            { nombre: 'Inicio', ruta: 'app' },
            { nombre: 'Mi Feature', ruta: 'app/mi-feature' }
         ],
         showSidebar: true,
         sidebarContent: 'mi-feature-list'
      }
   },
   {
      path: 'nuevo',
      loadComponent: () => import('./pages/edicion/mi-feature-ed.component')
         .then(m => m.MiFeatureEdComponent),
      data: {
         titulo: 'Nuevo Mi Feature',
         breadcrumb: [
            { nombre: 'Inicio', ruta: 'app' },
            { nombre: 'Mi Feature', ruta: 'app/mi-feature' },
            { nombre: 'Nuevo', ruta: null }
         ],
         showSidebar: false
      }
   },
   {
      path: ':id',
      loadComponent: () => import('./pages/edicion/mi-feature-ed.component')
         .then(m => m.MiFeatureEdComponent),
      data: {
         titulo: 'Editar Mi Feature',
         breadcrumb: [
            { nombre: 'Inicio', ruta: 'app' },
            { nombre: 'Mi Feature', ruta: 'app/mi-feature' },
            { nombre: 'Editar', ruta: null }
         ],
         showSidebar: false
      }
   }
];
```

### 5. Registrar en features.routes.ts

```typescript
// En src/app/features/features.routes.ts, dentro del array children:
{
   path: 'mi-feature',
   loadChildren: () => import('./mi-feature/mi-feature.routes')
      .then(m => m.miFeatureRoutes)
},
```

### 6. Añadir card en el Dashboard (opcional)

Añadir un nuevo bloque `<a routerLink="/app/mi-feature">` en `dashboard.component.html` siguiendo el patron de las cards existentes.

### 7. Añadir boton en el Topbar (opcional)

Añadir un nuevo `<button>` en la seccion de botones de `app.topbar.ts`:

```html
<button type="button" class="layout-topbar-action" routerLink="/app/mi-feature" aria-label="Mi Feature">
   <i class="pi pi-star"></i>
   <span>Mi Feature</span>
</button>
```

---

> **Nota:** Este documento fue generado como guia de referencia para el scaffolding del proyecto Serglo a partir de la base de EMXFAC. Ultima actualizacion: 2026-03-24.
