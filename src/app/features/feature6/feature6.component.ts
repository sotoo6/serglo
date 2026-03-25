import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// PrimeNG
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputSwitchChangeEvent } from 'primeng/inputswitch';
import { ToastModule } from 'primeng/toast';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { MessageService } from 'primeng/api';

import { ConsejoAngular } from './models/consejo-angular.model';

@Component({
   selector: 'app-feature6',
   standalone: true,
   imports: [
      CommonModule,
      FormsModule,
      TableModule,
      ButtonModule,
      InputTextModule,
      InputSwitchModule,
      ToastModule,
      IconFieldModule,
      InputIconModule
   ],
   providers: [MessageService],
   templateUrl: './feature6.component.html',
   styles: [`
      :host { display: block; }
      .codigo-snippet {
         background-color: var(--p-surface-100);
         border: 1px solid var(--p-surface-200);
         border-radius: 6px;
         padding: 0.5rem 0.75rem;
         font-family: 'Consolas', 'Monaco', 'Courier New', monospace;
         font-size: 0.8rem;
         white-space: pre-wrap;
         word-break: break-word;
         margin: 0;
         line-height: 1.5;
         color: var(--p-surface-700);
      }
      :host-context(.app-dark) .codigo-snippet {
         background-color: var(--p-surface-800);
         border-color: var(--p-surface-700);
         color: var(--p-surface-200);
      }
   `]
})
export class Feature6Component {
   consejos = signal<ConsejoAngular[]>([]);

   private consejosData: ConsejoAngular[] = [
      {
         id: 1,
         consejo: 'Usa [stripedRows] en p-table para alternar color de filas',
         codigo: `<p-table [value]="datos" [stripedRows]="true">
  ...
</p-table>`,
         aprendido: 0
      },
      {
         id: 2,
         consejo: 'Signals: estado reactivo sin RxJS',
         codigo: `// Declarar
usuarios = signal<Usuario[]>([]);

// Leer en template: {{ usuarios().length }}
// Escribir
this.usuarios.set([...nuevos]);

// Actualizar parcialmente
this.usuarios.update(prev => [...prev, nuevo]);`,
         aprendido: 0
      },
      {
         id: 3,
         consejo: 'Usa [rows] y [rowsPerPageOptions] para paginar',
         codigo: `<p-table [value]="datos"
   [paginator]="true"
   [rows]="10"
   [rowsPerPageOptions]="[5, 10, 20, 50]">`,
         aprendido: 0
      },
      {
         id: 4,
         consejo: 'Lazy loading de rutas con loadComponent',
         codigo: `{
  path: 'usuarios',
  loadComponent: () =>
    import('./usuarios/usuarios.component')
      .then(m => m.UsuariosComponent)
}`,
         aprendido: 0
      },
      {
         id: 5,
         consejo: '@if / @else reemplaza *ngIf desde Angular 17',
         codigo: `@if (cargando()) {
  <app-skeleton />
} @else {
  <div>Contenido cargado</div>
}`,
         aprendido: 0
      },
      {
         id: 6,
         consejo: '@for reemplaza *ngFor con track obligatorio',
         codigo: `@for (item of items(); track item.id) {
  <div>{{ item.nombre }}</div>
} @empty {
  <div>No hay datos</div>
}`,
         aprendido: 0
      },
      {
         id: 7,
         consejo: 'computed() para valores derivados de signals',
         codigo: `activos = computed(() =>
  this.usuarios().filter(u => u.activo === 1)
);

// En template: {{ activos().length }}
// Se recalcula solo cuando usuarios() cambia`,
         aprendido: 0
      },
      {
         id: 8,
         consejo: 'effect() para reaccionar a cambios de signals',
         codigo: `constructor() {
  effect(() => {
    console.log('Usuarios cambió:',
      this.usuarios().length);
    // Se ejecuta cada vez que usuarios() cambia
  });
}`,
         aprendido: 0
      },
      {
         id: 9,
         consejo: 'Filtro global en p-table con globalFilterFields',
         codigo: `<p-table #table
  [globalFilterFields]="['nombre','email']">
  <input pInputText
    (input)="table.filterGlobal(
      $event.target.value, 'contains')" />
</p-table>`,
         aprendido: 0
      },
      {
         id: 10,
         consejo: 'Reactive Forms: FormBuilder + Validators',
         codigo: `form = this.fb.group({
  nombre: ['', [Validators.required,
                Validators.maxLength(100)]],
  email:  ['', [Validators.email]],
});

// Validar: this.form.invalid
// Leer: this.form.getRawValue()`,
         aprendido: 0
      },
      {
         id: 11,
         consejo: 'pSortableColumn para ordenar columnas',
         codigo: `<th pSortableColumn="nombre">
  Nombre <p-sortIcon field="nombre" />
</th>`,
         aprendido: 0
      },
      {
         id: 12,
         consejo: 'Standalone components: sin NgModule',
         codigo: `@Component({
  selector: 'app-mi-comp',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  template: \`...\`
})
export class MiComponent {}`,
         aprendido: 0
      },
      {
         id: 13,
         consejo: 'inject() en lugar de constructor para DI',
         codigo: `// Moderno (Angular 14+)
private router = inject(Router);
private http = inject(HttpClient);

// Equivale a:
// constructor(private router: Router) {}`,
         aprendido: 0
      },
      {
         id: 14,
         consejo: 'p-toast para notificaciones con MessageService',
         codigo: `// En el template: <p-toast />

// En el componente:
this.messageService.add({
  severity: 'success',
  summary: 'Guardado',
  detail: 'Usuario creado correctamente',
  life: 3000
});`,
         aprendido: 0
      },
      {
         id: 15,
         consejo: 'Usa [scrollable] + scrollHeight="flex" en tablas',
         codigo: `<p-table [value]="datos"
  [scrollable]="true"
  scrollHeight="flex">
  <!-- La tabla se adapta al alto disponible
       y muestra scroll vertical si necesario -->
</p-table>`,
         aprendido: 0
      },
      {
         id: 16,
         consejo: 'Path aliases con @ en tsconfig.json',
         codigo: `// tsconfig.json
"paths": {
  "@core/*": ["src/app/core/*"],
  "@shared/*": ["src/app/shared/*"],
  "@features/*": ["src/app/features/*"]
}

// Uso: import { X } from '@core/services/x';`,
         aprendido: 0
      },
      {
         id: 17,
         consejo: 'p-select (dropdown) con optionLabel y optionValue',
         codigo: `<p-select
  [options]="departamentos"
  formControlName="depto"
  optionLabel="label"
  optionValue="value"
  placeholder="Seleccione..."
  [showClear]="true"
  styleClass="w-full" />`,
         aprendido: 0
      },
      {
         id: 18,
         consejo: 'ngOnInit vs constructor: cuándo usar cada uno',
         codigo: `constructor() {
  // Solo inyección de dependencias
  // NO llamar servicios aquí
}

ngOnInit(): void {
  // Aquí sí: cargar datos, suscripciones,
  // lógica de inicialización
  this.cargarDatos();
}`,
         aprendido: 0
      },
      {
         id: 19,
         consejo: 'p-inputSwitch para toggles booleanos',
         codigo: `<p-inputSwitch
  [ngModel]="item.activo"
  (onChange)="cambiar(item, $event)"
  [trueValue]="1"
  [falseValue]="0" />`,
         aprendido: 0
      },
      {
         id: 20,
         consejo: 'Usa markAllAsTouched() antes de validar el form',
         codigo: `guardar(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    // Esto muestra TODOS los errores de golpe
    return;
  }
  // Continuar con guardado...
}`,
         aprendido: 0
      },
      {
         id: 21,
         consejo: 'Template variables con #ref para acceder al componente',
         codigo: `<p-table #miTabla [value]="datos">
  <!-- #miTabla da acceso al componente Table -->
</p-table>

<!-- Ejemplo: resetear filtros -->
<button (click)="miTabla.clear()">
  Limpiar filtros
</button>`,
         aprendido: 0
      },
      {
         id: 22,
         consejo: 'Usa [disabled] con signals para estados reactivos',
         codigo: `guardando = signal(false);

<p-button label="Guardar"
  [loading]="guardando()"
  [disabled]="form.invalid || guardando()">
</p-button>

// Al guardar:
this.guardando.set(true);
// Al terminar:
this.guardando.set(false);`,
         aprendido: 0
      },
      {
         id: 23,
         consejo: 'Router.navigate para navegación programática',
         codigo: `// Navegar a ruta
this.router.navigate(['/app/usuarios']);

// Navegar con parámetro
this.router.navigate(['/app/usuarios', id]);

// Navegar con queryParams
this.router.navigate(['/app/buscar'],
  { queryParams: { q: 'texto' } });`,
         aprendido: 0
      },
      {
         id: 24,
         consejo: 'setTimeout para simular latencia de backend',
         codigo: `cargarDatos(): void {
  this.cargando.set(true);

  // Simula 600ms de red
  setTimeout(() => {
    this.datos.set([...this.datosMock]);
    this.cargando.set(false);
  }, 600);
}`,
         aprendido: 0
      },
      {
         id: 25,
         consejo: 'ECharts con backgroundColor transparent para dark mode',
         codigo: `this.grafica.set({
  backgroundColor: 'transparent',
  tooltip: { trigger: 'axis' },
  series: [{ type: 'bar', data: [...] }]
});

// Sin transparent, ECharts pone
// fondo oscuro fijo que no respeta el tema`,
         aprendido: 0
      },
   ];

   constructor(
      private router: Router,
      private messageService: MessageService
   ) {
      this.consejos.set([...this.consejosData]);
   }

   volver(): void {
      this.router.navigate(['/app']);
   }

   contarAprendidos(): number {
      return this.consejos().filter(c => c.aprendido === 1).length;
   }

   toggleAprendido(tip: ConsejoAngular, event: InputSwitchChangeEvent): void {
      const nuevo: 0 | 1 = event.checked ? 1 : 0;
      tip.aprendido = nuevo;

      const idx = this.consejosData.findIndex(c => c.id === tip.id);
      if (idx !== -1) {
         this.consejosData[idx].aprendido = nuevo;
      }

      this.messageService.add({
         severity: nuevo === 1 ? 'success' : 'info',
         summary: nuevo === 1 ? 'Aprendido' : 'Pendiente',
         detail: tip.consejo,
         life: 2000
      });
   }

   onGlobalFilter(table: any, event: Event) {
      table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
   }
}
