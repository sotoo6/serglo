import { Component, OnInit, signal } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StyleClassModule } from 'primeng/styleclass';
import { StorageService } from '../../../../services/storage.service';
import { AuthService } from '../../../../auth/services/auth.service';
import { LayoutService } from '../service/layout.service';
import { AppConfigurator } from './app.configurator';
import { ThemeService } from '@shared/services/theme-service';
import { LayoutSidebarService } from '@core/services/layoutSidebar.service';

@Component({
   selector: 'app-topbar',
   standalone: true,
   imports: [RouterModule, CommonModule, StyleClassModule, AppConfigurator],
   template: ` <div class="layout-topbar">
        <div class="layout-topbar-logo-container">
            <button class="layout-menu-button layout-topbar-action" (click)="toggleSidebar()">
                <i class="pi pi-sliders-h"></i>
            </button>
            <a class="layout-topbar-logo" routerLink="/" style="margin-left: 1rem;">
                <img [src]="layoutService.isDarkTheme() ? 'assets/imgs/logo-serglo-dark.png' : 'assets/imgs/logo-serglo-light.png'" height="45px" width="45px" alt="logo" />
                <span></span>
            </a>
        </div>

        <div class="layout-topbar-actions">
            <div class="layout-config-menu gap-0!">
                <div class="relative">
                    <app-configurator />
                </div>
            </div>

            <div class="layout-topbar-menu hidden lg:block">
                <div class="layout-topbar-menu-content">
                     <!-- ============================================ -->
                     <!-- PERSONALIZA TUS BOTONES DE MENÚ AQUÍ -->
                     <!-- ============================================ -->

                     <!-- Botones de features -->
                     <button type="button" class="layout-topbar-action" routerLink="/app/feature1" aria-label="Feature 1">
                        <i class="pi pi-file-edit"></i>
                        <span>Feature 1</span>
                     </button>

                     <button type="button" class="layout-topbar-action" routerLink="/app/feature2" aria-label="Feature 2">
                        <i class="pi pi-users"></i>
                        <span>Feature 2</span>
                     </button>

                     <button type="button" class="layout-topbar-action" routerLink="/app/feature3" aria-label="Feature 3">
                        <i class="pi pi-server"></i>
                        <span>Feature 3</span>
                     </button>

                     <button type="button" class="layout-topbar-action" routerLink="/app/feature4" aria-label="Feature 4">
                        <i class="pi pi-chart-bar"></i>
                        <span>Feature 4</span>
                     </button>

                     <button type="button" class="layout-topbar-action" routerLink="/app/feature5" aria-label="Feature 5">
                        <i class="pi pi-truck"></i>
                        <span>Feature 5</span>
                     </button>

                     <button type="button" class="layout-topbar-action" routerLink="/app/feature6" aria-label="Feature 6">
                        <i class="pi pi-cog"></i>
                        <span>Feature 6</span>
                     </button>

                     <!-- Botones genericos de la plantilla -->
                     <button type="button" class="layout-topbar-action" (click)="toggleDarkMode()" aria-label="Modo oscuro">
                        <i [ngClass]="{ 'pi ': true, 'pi-moon': layoutService.isDarkTheme(), 'pi-sun': !layoutService.isDarkTheme() }"></i>
                     </button>

                     <button type="button" class="layout-topbar-action" (click)="irACambiarPassword()" aria-label="Cambiar contraseña">
                        <i class="pi pi-lock"></i>
                        <span>Cambiar contraseña</span>
                     </button>

                     <button type="button" class="layout-topbar-action" aria-label="Cerrar sesión" (click)="cerrarSesion()">
                        <i class="pi pi-power-off"></i>
                        <span>Cerrar sesión</span>
                     </button>
                </div>
            </div>
        </div>
    </div>`,
   styles: [`
      :host ::ng-deep .layout-topbar-empresa-container {
         flex: 1;
         display: flex;
         justify-content: center;
         align-items: center;
      }

      :host ::ng-deep .layout-topbar-empresa {
         align-items: center;
         font-size: 1.5rem;
         border-radius: var(--content-border-radius);
         color: var(--text-color);
         font-weight: 500;
         gap: 0.5rem;
      }
   `]
})

export class AppTopbar implements OnInit {

   items!: MenuItem[];
   nombreEmpresa = signal<string>('');

   constructor(
      public layoutService: LayoutService,
      private authService: AuthService,
      private themeService: ThemeService,
      private layoutSidebarService: LayoutSidebarService,
      private storageService: StorageService,
      private router: Router
   ) { }

   toggleSidebar() {
      const currentState = this.layoutSidebarService.showSidebar();
      this.layoutSidebarService.setShowSidebar(!currentState);
   }

   toggleDarkMode() {
      this.layoutService.layoutConfig.update((state) => ({ ...state, darkTheme: !state.darkTheme }));
      this.themeService.setTheme(this.layoutService.isDarkTheme() ? 'dark' : 'light');
   }

   cerrarSesion() {
      this.authService.logout();
   }

   irACambiarPassword() {
      this.router.navigate(['/auth/recuperar']);
   }

   ngOnInit() {
      // Obtener el nombre de la empresa del localStorage
      const usuario = this.storageService.getItem('usuario', true);
      if (usuario && usuario.nombre) {
         this.nombreEmpresa.set(usuario.nombre);
      }
   }
}
