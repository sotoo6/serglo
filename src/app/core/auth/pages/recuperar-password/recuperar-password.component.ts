import { ChangeDetectionStrategy, Component, OnInit, signal, ChangeDetectorRef } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ToastModule } from 'primeng/toast';
import { DialogService, DynamicDialogRef } from 'primeng/dynamicdialog';
import { MessageService } from 'primeng/api';
import { AuthService } from '@core/auth/services/auth.service';
import { LayoutService } from '@core/layouts/app-layouts/sidebar-layout/service/layout.service';
import { CambiarPasswordDialogComponent } from './cambiar-password-dialog.component';

@Component({
   selector: 'app-recuperar-password',
   imports: [
      CommonModule,
      ReactiveFormsModule,
      RouterModule,
      InputTextModule,
      ButtonModule,
      PasswordModule,
      ToastModule
   ],
   providers: [DialogService, MessageService],
   templateUrl: './recuperar-password.component.html',
   styles: `
    :host {
      display: block;
    }
  `,
   changeDetection: ChangeDetectionStrategy.OnPush,
})

export class RecuperarPasswordComponent implements OnInit {
   loginForm!: FormGroup;
   isLoading = signal<boolean>(false);
   ref: DynamicDialogRef | undefined;

   constructor(
      private fb: FormBuilder,
      private authService: AuthService,
      public layoutService: LayoutService,
      private messageService: MessageService,
      private dialogService: DialogService,
      private router: Router,
      private cdr: ChangeDetectorRef
   ) {
      this.initializeForm();
   }

   ngOnInit(): void {
      setTimeout(() => {
         const loginInput = document.getElementById('login');
         loginInput?.focus();
      }, 100);
   }

   private initializeForm(): void {
      this.loginForm = this.fb.group({
         login: ['', [Validators.required]],
         password: ['', [Validators.required]]
      });
   }

   onLogin(): void {
      if (this.loginForm.invalid) {
         this.loginForm.markAllAsTouched();
         return;
      }

      this.isLoading.set(true);
      this.loginForm.disable();
      this.cdr.markForCheck();

      const { login, password } = this.loginForm.value;

      this.authService.login(login, password).subscribe({
         next: (response) => {
            // Login exitoso - abrir diálogo para cambiar password
            this.abrirDialogoCambiarPassword();
            this.isLoading.set(false);
            this.loginForm.enable();
            this.cdr.markForCheck();
         },
         error: (error) => {
            this.isLoading.set(false);
            this.loginForm.enable();

            this.messageService.add({
               severity: 'error',
               summary: 'Error',
               detail: 'Datos incorrectos',
               life: 3000
            });
            this.cdr.markForCheck();
         }
      });
   }

   private abrirDialogoCambiarPassword(): void {
      this.ref = this.dialogService.open(CambiarPasswordDialogComponent, {
         header: 'Cambiar contraseña',
         width: '400px',
         modal: true,
         closable: false
      });

      this.ref.onClose.subscribe((nuevaPassword: string | null) => {
         if (nuevaPassword) {
            this.cambiarPassword(nuevaPassword);
         } else {
            // Usuario canceló - volver al dashboard
            this.router.navigate(['/app']);
         }
      });
   }

   private cambiarPassword(nuevaPassword: string): void {
      this.authService.cambiarPasswordConToken(nuevaPassword).subscribe({
         next: () => {
            this.messageService.add({
               severity: 'success',
               summary: 'Contraseña actualizada',
               detail: 'Tu contraseña ha sido cambiada exitosamente.',
               life: 3000
            });

            // Redirigir al dashboard (la sesión actual se mantiene)
            setTimeout(() => {
               this.router.navigate(['/app']);
            }, 2000);
         },
         error: (error) => {
            let errorMessage = 'Error al cambiar la contraseña.';
            if (error?.error?.response?.message) {
               errorMessage = error.error.response.message;
            } else if (error?.error?.message) {
               errorMessage = error.error.message;
            }

            this.messageService.add({
               severity: 'error',
               summary: 'Error',
               detail: errorMessage,
               life: 3000
            });

            // Volver al dashboard
            this.router.navigate(['/app']);
         }
      });
   }

   isFieldInvalid(fieldName: string): boolean {
      const field = this.loginForm.get(fieldName);
      return !!(field?.invalid && (field?.dirty || field?.touched));
   }

   getFieldError(fieldName: string): string {
      const field = this.loginForm.get(fieldName);
      if (field?.errors?.['required']) {
         if (fieldName === 'login') {
            return 'Ingrese su usuario';
         } else if (fieldName === 'password') {
            return 'Ingrese su contraseña';
         }
      }
      return '';
   }

   volverAlDashboard(): void {
      this.router.navigate(['/app']);
   }
}
