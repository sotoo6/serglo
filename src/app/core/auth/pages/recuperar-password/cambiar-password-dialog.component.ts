import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DynamicDialogRef } from 'primeng/dynamicdialog';
import { ButtonModule } from 'primeng/button';
import { PasswordModule } from 'primeng/password';

@Component({
   selector: 'app-cambiar-password-dialog',
   imports: [CommonModule, FormsModule, ButtonModule, PasswordModule],
   template: `
      <div class="flex flex-col gap-4">
         <p class="text-muted-color mb-2">
            Por favor, introduce tu nueva contraseña dos veces para confirmar.
         </p>

         <div class="flex flex-col gap-2">
            <label for="password1" class="font-medium">Nueva Contraseña</label>
            <p-password
               id="password1"
               [(ngModel)]="password1"
               [feedback]="false"
               [toggleMask]="true"
               placeholder="Mínimo 6 caracteres"
               styleClass="w-full"
               [fluid]="true"
            />
         </div>

         <div class="flex flex-col gap-2">
            <label for="password2" class="font-medium">Confirmar Contraseña</label>
            <p-password
               id="password2"
               [(ngModel)]="password2"
               [feedback]="false"
               [toggleMask]="true"
               placeholder="Repite la contraseña"
               styleClass="w-full"
               [fluid]="true"
            />
         </div>

         @if (errorMsg()) {
            <small class="p-error">{{ errorMsg() }}</small>
         }

         <div class="flex gap-2 justify-end mt-4">
            <p-button
               label="Cancelar"
               severity="secondary"
               [outlined]="true"
               (onClick)="cancelar()"
            />
            <p-button
               label="Confirmar"
               (onClick)="confirmar()"
               [disabled]="!password1 || !password2"
            />
         </div>
      </div>
   `,
   styles: ``
})
export class CambiarPasswordDialogComponent {
   password1 = '';
   password2 = '';
   errorMsg = signal<string>('');

   constructor(private ref: DynamicDialogRef) {}

   confirmar(): void {
      this.errorMsg.set('');

      if (this.password1.length < 6) {
         this.errorMsg.set('La contraseña debe tener al menos 6 caracteres');
         return;
      }

      if (this.password1 !== this.password2) {
         this.errorMsg.set('Las contraseñas no coinciden');
         return;
      }

      this.ref.close(this.password1);
   }

   cancelar(): void {
      this.ref.close(null);
   }
}
