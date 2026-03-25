import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        <ng-container *ngFor="let item of model; let i = index">
            <li app-menuitem *ngIf="!item.separator" [item]="item" [index]="i" [root]="true"></li>
            <li *ngIf="item.separator" class="menu-separator"></li>
        </ng-container>
    </ul> `
})
export class AppMenu {
    model: MenuItem[] = [];

    ngOnInit() {
        this.model = [
            // {
            //     // label: 'Inicio',
            //     items: [{ label: 'Inicio', icon: 'pi pi-fw pi-home', routerLink: ['/app'] }]
            // },
            // {
            //     // label: 'Pacientes',
            //     items: [{ label: 'Pacientes', icon: 'pi pi-fw pi-user', routerLink: ['/app/pacientes'] }]
            // },
            // {
            //     label: 'Cuestionarios',
            //     items: [
            //         { label: 'Ingreso', icon: 'pi pi-check-square', routerLink: ['/app/cuestionario/ingreso'] },
            //         { label: 'Biológico', icon: 'pi pi-check-square', routerLink: ['/app/cuestionario/biologico'] },
            //         { label: 'Conductual', icon: 'pi pi-check-square', routerLink: ['/app/cuestionario/conductual'] },
            //         { label: 'Social', icon: 'pi pi-check-square', routerLink: ['/app/cuestionario/social'] },
            //         { label: 'Existencial', icon: 'pi pi-check-square', routerLink: ['/app/cuestionario/existencial'] },
            //     ]
            // },
        ];
    }
}
