import { Injectable, signal, Type } from '@angular/core';
import { StorageService } from './storage.service';

// GENÉRICO - Acepta cualquier string para soportar componentes personalizados
export type SidebarContentType = string | null;

const SIDEBAR_STATE_KEY = 'sidebar_state';

@Injectable({
  providedIn: 'root'
})
export class LayoutSidebarService {
  // Signals para el estado - inicializa con true por defecto
  showSidebar = signal<boolean>(true);
  sidebarContent = signal<SidebarContentType>(null);

  // Soporte para componentes dinámicos
  dynamicSidebarComponent = signal<Type<any> | null>(null);

  constructor(private storageService: StorageService) {
    // Cargar el estado del localStorage al inicializar
    this.loadSidebarStateFromStorage();
  }

  /**
   * Carga el estado de la sidebar desde localStorage
   */
  private loadSidebarStateFromStorage(): void {
    const saved = this.storageService.getItem(SIDEBAR_STATE_KEY);
    if (saved !== null && typeof saved === 'boolean') {
      this.showSidebar.set(saved);
    }
  }

  // Métodos para actualizar el estado
  setShowSidebar(esVisible: boolean): void {
    this.showSidebar.set(esVisible);
    // Guardar en localStorage cuando cambia
    this.storageService.setItem(SIDEBAR_STATE_KEY, esVisible);
  }

  setSidebarContent(contenido: SidebarContentType): void {
    this.sidebarContent.set(contenido);
  }

  /**
   * Permite cargar dinámicamente cualquier componente en la sidebar
   * @param component Componente standalone a cargar
   */
  setDynamicComponent(component: Type<any> | null): void {
    this.dynamicSidebarComponent.set(component);
  }

  /**
   * Limpia completamente el contenido de la sidebar
   */
  clearSidebar(): void {
    this.sidebarContent.set(null);
    this.dynamicSidebarComponent.set(null);
  }
}
