import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

// PrimeNG
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { SelectModule } from 'primeng/select';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';

@Component({
   selector: 'app-feature1',
   standalone: true,
   imports: [
      CommonModule,
      ReactiveFormsModule,
      ButtonModule,
      InputTextModule,
      SelectModule,
      SelectButtonModule,
      ToastModule
   ],
   providers: [MessageService],
   templateUrl: './feature1.component.html',
   styles: [`
    :host {
      display: block;
    }
  `]
})
export class Feature1Component {
   form: FormGroup;
   guardando = signal(false);

   departamentos = [
      { label: 'Desarrollo', value: 'Desarrollo' },
      { label: 'Diseño', value: 'Diseño' },
      { label: 'Marketing', value: 'Marketing' },
      { label: 'Contabilidad', value: 'Contabilidad' },
   ];

   roles = [
      { label: 'Administrador', value: 'admin' },
      { label: 'Trabajador', value: 'trab' },
   ];

   opcionesEstado = [
      { label: 'Activo', value: 1 },
      { label: 'Inactivo', value: 0 },
   ];

   constructor(
      private fb: FormBuilder,
      private router: Router,
      private messageService: MessageService
   ) {
      this.form = this.fb.group({
         codigo: [{ value: 1013, disabled: true }],
         nombre: ['', [Validators.required, Validators.maxLength(100)]],
         apellidos: ['', [Validators.required, Validators.maxLength(150)]],
         departamento: ['', [Validators.required]],
         direccion: ['', [Validators.maxLength(255)]],
         poblacion: ['', [Validators.maxLength(100)]],
         provincia: ['', [Validators.maxLength(100)]],
         codpostal: ['', [Validators.pattern(/^\d{5}$/)]],
         telefono: ['', [Validators.maxLength(20), Validators.pattern(/^[0-9+\s()-]*$/)]],
         email: ['', [Validators.email, Validators.maxLength(100)]],
         rol: ['editor', [Validators.required]],
         activo: [1],
      });
   }

   /**
    * Simula el guardado del formulario (sin backend)
    */
   guardar(): void {
      if (this.form.invalid) {
         this.form.markAllAsTouched();
         return;
      }

      this.guardando.set(true);

      // Simular retardo de red
      setTimeout(() => {
         this.guardando.set(false);
         this.messageService.add({
            severity: 'success',
            summary: 'Éxito',
            detail: 'Usuario guardado correctamente (simulado)',
            life: 3000
         });
         console.log('Datos del formulario:', this.form.getRawValue());
      }, 1000);
   }

   /**
    * Volver al listado de usuarios
    */
   volver(): void {
      this.router.navigate(['/app']);
   }

   /**
    * Comprueba si un campo del formulario es inválido y ha sido tocado
    */
   esInvalido(campo: string): boolean {
      const control = this.form.get(campo);
      return !!(control && control.invalid && (control.dirty || control.touched));
   }

   /**
    * Obtiene el mensaje de error para un campo del formulario
    */
   obtenerError(campo: string): string {
      const control = this.form.get(campo);
      if (!control || !control.errors) return '';

      if (control.errors['required']) return 'Este campo es obligatorio';
      if (control.errors['maxlength']) return `Máximo ${control.errors['maxlength'].requiredLength} caracteres`;
      if (control.errors['pattern']) {
         if (campo === 'codpostal') return 'El código postal debe tener 5 dígitos';
         if (campo === 'telefono') return 'Formato de teléfono no válido';
         return 'Formato no válido';
      }
      if (control.errors['email']) return 'Email no válido';

      return 'Campo no válido';
   }
}
