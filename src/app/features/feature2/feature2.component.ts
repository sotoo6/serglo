import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

// PrimeNG
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { InputSwitchModule } from 'primeng/inputswitch';
import { InputSwitchChangeEvent } from 'primeng/inputswitch';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ToastModule } from 'primeng/toast';
import { TooltipModule } from 'primeng/tooltip';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { ConfirmationService, MessageService } from 'primeng/api';

// Modelos
import { Usuario } from './models/usuario.model';
import { SkeletonListaComponent } from 'app/skeletons/skeleton-lista.component';

@Component({
   selector: 'app-feature2',
   standalone: true,
   imports: [
      CommonModule,
      FormsModule,
      TableModule,
      ButtonModule,
      InputTextModule,
      InputSwitchModule,
      ConfirmDialogModule,
      ToastModule,
      TooltipModule,
      IconFieldModule,
      InputIconModule,
      SkeletonListaComponent
   ],
   providers: [ConfirmationService, MessageService],
   templateUrl: './feature2.component.html',
   styles: [`
    :host {
      display: block;
    }
  `]
})
export class Feature2Component implements OnInit {
   usuarios = signal<Usuario[]>([]);
   cargando = signal(false);

   /**
    * Datos hardcodeados de usuarios (sin backend)
    */
   private usuariosMock: Usuario[] = [
      { id: 1, codigo: 1, nombre: 'Pablo Alonso', departamento: 'Desarrollo', activo: 1 },
      { id: 2, codigo: 2, nombre: 'Javier', departamento: 'Desarrollo', activo: 1 },
      { id: 3, codigo: 3, nombre: 'Jorge', departamento: 'Marketing', activo: 1 },
      { id: 4, codigo: 4, nombre: 'Pablo Gundin', departamento: 'Desarrollo', activo: 1 },
      { id: 5, codigo: 5, nombre: 'Maite', departamento: 'Marketing', activo: 1 },
      { id: 6, codigo: 6, nombre: 'Rosa', departamento: 'Contabilidad', activo: 1 },
      { id: 7, codigo: 7, nombre: 'Paula Estevez', departamento: 'Diseño', activo: 1 },
      { id: 8, codigo: 8, nombre: 'Paula Oro', departamento: 'Diseño', activo: 1 },
      { id: 9, codigo: 9, nombre: 'Zaira', departamento: 'Marketing', activo: 1 },
      { id: 10, codigo: 10, nombre: 'Laura', departamento: 'Marketing', activo: 1 },
      { id: 11, codigo: 11, nombre: 'Yago', departamento: 'Desarrollo', activo: 0 },
      { id: 12, codigo: 12, nombre: 'Lucia', departamento: 'Desarrollo', activo: 1 },
      { id: 13, codigo: 13, nombre: 'Xoel', departamento: 'Desarrollo', activo: 1 },
      { id: 14, codigo: 14, nombre: 'Mario', departamento: 'Marketing', activo: 0 },
   ];

   constructor(
      private router: Router,
      private confirmationService: ConfirmationService,
      private messageService: MessageService
   ) { }

   volver(): void {
      this.router.navigate(['/app']);
   }

   ngOnInit(): void {
      this.cargarUsuarios();
   }

   /**
    * Carga los usuarios (simulando llamada al backend)
    */
   cargarUsuarios(): void {
      this.cargando.set(true);

      // Simular retardo de red
      setTimeout(() => {
         this.usuarios.set([...this.usuariosMock]);
         this.cargando.set(false);
      }, 600);
   }

   /**
    * Placeholder: Navegar a formulario de nuevo usuario
    */
   nuevoUsuario(): void {
      this.messageService.add({
         severity: 'info',
         summary: 'Info',
         detail: 'Formulario de nuevo usuario pendiente de implementar',
         life: 3000
      });
   }

   /**
    * Placeholder: Navegar a formulario de edición
    */
   editarUsuario(usuario: Usuario): void {
      this.messageService.add({
         severity: 'info',
         summary: 'Info',
         detail: `Editar usuario "${usuario.nombre}" pendiente de implementar`,
         life: 3000
      });
   }

   /**
    * Elimina un usuario con confirmación previa
    */
   borrarUsuario(usuario: Usuario): void {
      this.confirmationService.confirm({
         message: `¿Está seguro de eliminar el usuario "${usuario.nombre}"?`,
         header: 'Confirmar eliminación',
         icon: 'pi pi-exclamation-triangle',
         acceptLabel: 'Sí, eliminar',
         rejectLabel: 'Cancelar',
         accept: () => {
            // Eliminar del array local (sin backend)
            this.usuariosMock = this.usuariosMock.filter(u => u.id !== usuario.id);
            this.usuarios.set([...this.usuariosMock]);

            this.messageService.add({
               severity: 'success',
               summary: 'Éxito',
               detail: 'Usuario eliminado correctamente',
               life: 2000
            });
         }
      });
   }

   /**
    * Cambia el estado activo/inactivo de un usuario
    */
   cambiarEstado(usuario: Usuario, event: InputSwitchChangeEvent): void {
      const nuevoEstado: 0 | 1 = event.checked ? 1 : 0;
      usuario.activo = nuevoEstado;

      // Actualizar también en el array mock
      const idx = this.usuariosMock.findIndex(u => u.id === usuario.id);
      if (idx !== -1) {
         this.usuariosMock[idx].activo = nuevoEstado;
      }

      this.messageService.add({
         severity: 'success',
         summary: 'Éxito',
         detail: `Usuario ${nuevoEstado === 1 ? 'activado' : 'desactivado'} correctamente`,
         life: 2000
      });
   }

   /**
    * Filtro global de la tabla
    */
   onGlobalFilter(table: any, event: Event) {
      table.filterGlobal((event.target as HTMLInputElement).value, 'contains');
   }
}
