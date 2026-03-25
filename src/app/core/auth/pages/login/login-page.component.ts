import { ChangeDetectionStrategy, Component, OnInit, AfterViewInit, HostListener, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { RippleModule } from 'primeng/ripple';
import { AuthService } from '@core/auth/services/auth.service';
import { LayoutService } from '@core/layouts/app-layouts/sidebar-layout/service/layout.service';
import { MessageService } from 'primeng/api'; // TOAST
import { environment } from '@env/environment';
import { UTILS } from '@shared/utils/utils';

@Component({
   imports: [ButtonModule, CheckboxModule, InputTextModule, PasswordModule, FormsModule, RippleModule, RouterModule],
   templateUrl: './login-page.component.html',
   standalone: true, // STANDALONE
   styles: `
    :host {
      display: block;
    }
  `,
   changeDetection: ChangeDetectionStrategy.OnPush,
})

export class LoginPageComponentComponent implements OnInit, AfterViewInit {
   usuario: string = '';
   password: string = '';
   checked: boolean = false;
   logueando = signal(false);
   version: string = '';
   currentYear = new Date().getFullYear();

   private _entornoDesarrollo: boolean = (environment.production || environment.demo) ? false : true; // Para desarrollo
   private UTILS = new UTILS()

   @HostListener('document:keydown', ['$event'])
   onKeydown(event: KeyboardEvent) {
      if (event.key === 'Enter') {
         event.preventDefault();
         if (this.usuario && this.password) {
            this.login();
         }
      }
   }

   constructor(
      private authService: AuthService,
      public layoutService: LayoutService,
      private router: Router,
      private messageService: MessageService
   ) {
      if (this._entornoDesarrollo) {
         this.usuario = 'emerxente';
         this.password = 'Desarrollo';
      }
      if (environment.mostrarVersion) {
         this.version = `v${environment.version}`;
      }
   }

   // SESION EXPIRADA
   ngOnInit(): void {
      // Leer directamente de window.history.state
      const historyState = window.history.state as { sessionExpired?: boolean | string, navigationId?: number, usr?: { sessionExpired?: boolean | string } };
      let sessionExpiredFlag: boolean | string | undefined = undefined;
      if (historyState) {
         if (historyState.sessionExpired !== undefined) {
            sessionExpiredFlag = historyState.sessionExpired;
         } else if (historyState.usr && historyState.usr.sessionExpired !== undefined) {
            sessionExpiredFlag = historyState.usr.sessionExpired;
         }
      }

      // Solo mostrar el toast si había sesión previa
      const hadSession = !!this.authService.getToken();

      if ((sessionExpiredFlag === true || sessionExpiredFlag === 'true') && hadSession) {
         this.messageService.add({
            severity: 'warn',
            summary: 'Sesión Expirada',
            detail: 'Tu sesión ha expirado. Por favor, inicia sesión de nuevo.',
            life: 5000
         });

         // "Limpiar" la bandera sessionExpired del estado del historial para evitar el toast si el usuario va atras y alante
         if (historyState) { // Solo si historyState no es null
            const newState = { ...historyState }; // Clonar el estado actual

            if (newState.sessionExpired !== undefined) {
               delete newState.sessionExpired;
            }
            if (newState.usr && newState.usr.sessionExpired !== undefined) {
               newState.usr = { ...newState.usr }; // Clonar para modificar el objeto anidado
               delete newState.usr.sessionExpired;
            }
            window.history.replaceState(newState, '');
         }
      }
   }
   // SESION EXPIRADA

   ngAfterViewInit(): void {
      const input = document.getElementById('usuario') as HTMLInputElement;
      if (input) { input.focus(); }
   }

   login() {
      this.logueando.set(true);
      this.authService.login(this.usuario, this.password).subscribe({
         next: (res) => {
            // toast de exito
            this.messageService.add({
               severity: 'success',
               summary: 'Éxito',
               detail: 'Inicio de sesión correcto.',
               life: 2000
            });
            // esperar para ver el toast
            setTimeout(() => {
               this.router.navigate(['/app']);
            }, 1000); // Espera
         },
         error: (error) => {
            // DEBUG: Ver el error real
            console.error('🔴 ERROR EN LOGIN:', error);
            console.error('🔴 ERROR COMPLETO:', JSON.stringify(error, null, 2));

            // toast de error
            this.messageService.add({
               severity: 'error',
               summary: 'Error',
               detail: 'Usuario o contraseña incorrectos.',
               life: 3000
            });
            this.logueando.set(false);
         }
      });
   }

   irARecuperarPassword() {
      this.router.navigate(['/auth/recuperar']);
   }
}
