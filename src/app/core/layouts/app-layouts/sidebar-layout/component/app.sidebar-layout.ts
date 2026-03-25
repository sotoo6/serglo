import { Component, Renderer2, ViewChild, OnInit, OnDestroy, computed, Signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NavigationEnd, Data, Event as RouterEvent, Router, RouterModule, ActivatedRoute, Scroll } from '@angular/router';
import { filter, Subscription, Subject, map, mergeMap, takeUntil } from 'rxjs';
import { AppTopbar } from './app.topbar';
import { AppSidebar } from './app.sidebar';
import { AppFooter } from './app.footer';
import { LayoutService } from '../service/layout.service';
import { LayoutSidebarService, SidebarContentType } from '@core/services/layoutSidebar.service'; // Servicio Sidebar

@Component({
   selector: 'app-layout',
   standalone: true,
   imports: [
      CommonModule,
      AppTopbar,
      AppSidebar,
      RouterModule,
      AppFooter
   ],
   template: `<div class="layout-wrapper" [ngClass]="containerClass"
         [class.sidebar-is-actually-hidden]="!sidebarVisible()"> <!-- REGLA CSS OCULTAR -->
         <app-topbar></app-topbar>
         <app-sidebar *ngIf="sidebarVisible()"></app-sidebar>
         <div class="layout-main-container">
            <div class="layout-main">
                <router-outlet></router-outlet>
            </div>
            <app-footer></app-footer>
         </div>
         <div class="layout-mask animate-fadein"></div>
      </div> `,
   styles: [`host {
      --sidebar-width: 280px; // Define el ancho de tu sidebar aquí
   }

   .layout-main-container {
      // Este es el estado POR DEFECTO cuando la sidebar ES VISIBLE
      margin-left: var(--sidebar-width);
      transition: margin-left 0.25s ease-in-out; // Transición suave
   }

   // Cuando la sidebar está oculta (la clase está en .layout-wrapper)
   .layout-wrapper.sidebar-is-actually-hidden .layout-main-container {
      margin-left: 0; // El contenido principal ocupa el espacio
   }
   `]
})

export class AppSidebarLayout implements OnInit, OnDestroy {
   overlayMenuOpenSubscription: Subscription;
   menuOutsideClickListener: any;

   @ViewChild(AppSidebar) appSidebar!: AppSidebar;
   @ViewChild(AppTopbar) appTopBar!: AppTopbar;

   private destroy$ = new Subject<void>();
   private routeDataSubscription?: Subscription;
   sidebarVisible: Signal<boolean> = computed(() => this.layoutSidebarService.showSidebar());

   constructor(
      public layoutService: LayoutService,
      public renderer: Renderer2,
      public router: Router,
      private activatedRoute: ActivatedRoute,
      private layoutSidebarService: LayoutSidebarService // Servicio Sidebar
   ) {
      this.overlayMenuOpenSubscription = this.layoutService.overlayOpen$.subscribe(() => {
         if (!this.menuOutsideClickListener) {
            this.menuOutsideClickListener = this.renderer.listen('document', 'click', (event) => {
               if (this.isOutsideClicked(event)) {
                  this.hideMenu();
               }
            });
         }

         if (this.layoutService.layoutState().staticMenuMobileActive) {
            this.blockBodyScroll();
         }
      });

      this.router.events.pipe(
         filter((event): event is NavigationEnd => event instanceof NavigationEnd),
         takeUntil(this.destroy$)
      ).subscribe(() => {
         this.hideMenu();
      });
   }

   ngOnInit(): void {
      this.routeDataSubscription = this.router.events.pipe(
         // 1. Intentamos extraer el objeto NavigationEnd relevante
         map((event: RouterEvent): NavigationEnd | null => {
            if (event instanceof NavigationEnd) {
               return event; // Es un NavigationEnd directo
            }
            // Si es un evento Scroll y contiene un routerEvent que es NavigationEnd
            if (event instanceof Scroll && event.routerEvent instanceof NavigationEnd) {
               return event.routerEvent; // Devolvemos el NavigationEnd anidado
            }
            return null;
         }),
         // 2. Filtramos los nulos, ahora solo tenemos objetos NavigationEnd
         filter((event): event is NavigationEnd => event !== null),
         // 3. Mapeamos al ActivatedRoute más profundo
         map((navigationEndEvent: NavigationEnd) => {
            let route = this.activatedRoute;
            while (route.firstChild) {
               route = route.firstChild;
            }
            return route;
         }),
         // 4. Filtramos para asegurarnos que la ruta es válida y del outlet primario
         filter(route => !!route && route.outlet === 'primary'),
         // 5. Obtenemos la data (que es un Observable) de la ruta y cambiamos a ese observable
         mergeMap(route => route.data),
         // 6. Nos desuscribimos automáticamente cuando el componente se destruye
         takeUntil(this.destroy$)
      ).subscribe({
         next: (data: Data) => {
            // Si la ruta especifica showSidebar, úsalo (sin guardar en localStorage)
            if (data.hasOwnProperty('showSidebar')) {
               const showSidebar = data['showSidebar'];
               this.layoutSidebarService.showSidebar.set(showSidebar);
            }
            // Si no lo especifica, mantiene el estado actual (del localStorage)

            // Para sidebarContent, si no se provee, usamos 'filtros' por defecto.
            const sidebarContent = data.hasOwnProperty('sidebarContent')
               ? data['sidebarContent'] as SidebarContentType
               : 'filtros' as SidebarContentType; // Default
            this.layoutSidebarService.setSidebarContent(sidebarContent);
         },
         error: err => {
            // Opcional: En caso de error, establecer un estado de sidebar por defecto
            this.layoutSidebarService.showSidebar.set(true);
            this.layoutSidebarService.setSidebarContent('filtros');
         }
      });


   }

   isOutsideClicked(event: MouseEvent) {
      const sidebarEl = document.querySelector('.layout-sidebar');
      const topbarEl = document.querySelector('.layout-menu-button');
      const eventTarget = event.target as Node;

      return !(sidebarEl?.isSameNode(eventTarget) || sidebarEl?.contains(eventTarget) || topbarEl?.isSameNode(eventTarget) || topbarEl?.contains(eventTarget));
   }

   hideMenu() {
      this.layoutService.layoutState.update((prev) => ({ ...prev, overlayMenuActive: false, staticMenuMobileActive: false, menuHoverActive: false }));
      if (this.menuOutsideClickListener) {
         this.menuOutsideClickListener();
         this.menuOutsideClickListener = null;
      }
      this.unblockBodyScroll();
   }

   blockBodyScroll(): void {
      if (document.body.classList) {
         document.body.classList.add('blocked-scroll');
      } else {
         document.body.className += 'blocked-scroll';
      }
   }

   unblockBodyScroll(): void {
      if (document.body.classList) {
         document.body.classList.remove('blocked-scroll');
      } else {
         document.body.className = document.body.className.replace(new RegExp('(^|\\b)' + 'blocked-scroll'.split(' ').join('|') + '(\\b|$)', 'gi'), ' ');
      }
   }

   get containerClass() {
      const retorno = {
         'layout-overlay': this.layoutService.layoutConfig().menuMode === 'overlay',
         'layout-static': this.layoutService.layoutConfig().menuMode === 'static',
         'layout-static-inactive': this.layoutService.layoutState().staticMenuDesktopInactive && this.layoutService.layoutConfig().menuMode === 'static',
         'layout-overlay-active': this.layoutService.layoutState().overlayMenuActive,
         'layout-mobile-active': this.layoutService.layoutState().staticMenuMobileActive
      };
      return retorno;
   }

   ngOnDestroy() {
      const currentTime = new Date().toISOString();

      // Desuscribe tus otras suscripciones si las tienes aquí, como this.overlayMenuOpenSubscription
      if (this.overlayMenuOpenSubscription) {
         this.overlayMenuOpenSubscription.unsubscribe();
      }

      this.destroy$.next();
      this.destroy$.complete();

   }
}
