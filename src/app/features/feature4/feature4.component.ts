import { Component, OnInit, signal, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { NgxEchartsDirective } from 'ngx-echarts';
import { ButtonModule } from 'primeng/button';
import type { EChartsOption } from 'echarts';

@Component({
   selector: 'app-feature4',
   standalone: true,
   imports: [CommonModule, NgxEchartsDirective, ButtonModule],
   templateUrl: './feature4.component.html',
   styles: [`
    :host {
      display: block;
    }
  `]
})
export class Feature4Component implements OnInit, OnDestroy {

   graficaBarras = signal<EChartsOption>({});
   graficaPie = signal<EChartsOption>({});
   graficaDoughnut = signal<EChartsOption>({});

   private isDark = false;
   private observer: MutationObserver | null = null;

   constructor(private router: Router) {}

   volver(): void {
      this.router.navigate(['/app']);
   }

   ngOnInit(): void {
      this.isDark = document.documentElement.classList.contains('app-dark');
      this.construirGraficas();

      // Observar cambios de tema para reconstruir gráficas
      this.observer = new MutationObserver(() => {
         const nuevoDark = document.documentElement.classList.contains('app-dark');
         if (nuevoDark !== this.isDark) {
            this.isDark = nuevoDark;
            this.construirGraficas();
         }
      });
      this.observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
   }

   ngOnDestroy(): void {
      this.observer?.disconnect();
   }

   private get textColor(): string {
      return this.isDark ? '#d1d5db' : '#374151';
   }

   private get axisColor(): string {
      return this.isDark ? '#9ca3af' : '#6b7280';
   }

   private construirGraficas(): void {
      this.construirBarras();
      this.construirPie();
      this.construirDoughnut();
   }

   /**
    * Gráfica de barras: Usuarios por departamento
    * (Basada en chart 5 de ErimsApp - Toneladas por ruta)
    */
   private construirBarras(): void {
      const departamentos = ['Desarrollo', 'Diseño', 'Marketing', 'Contabilidad'];
      const cantidades = [6, 2, 5, 1];

      this.graficaBarras.set({
         backgroundColor: 'transparent',
         tooltip: {
            trigger: 'axis',
            formatter: (params: any) => {
               const p = Array.isArray(params) ? params[0] : params;
               return `<b>${p.name}</b><br/>${p.value} usuarios`;
            }
         },
         grid: {
            left: 10,
            right: 10,
            top: 30,
            bottom: 10,
            containLabel: true
         },
         xAxis: {
            type: 'category',
            data: departamentos,
            axisLabel: {
               color: this.axisColor,
               fontSize: 11,
               rotate: 0
            },
            axisLine: { show: false },
            axisTick: { show: false }
         },
         yAxis: {
            type: 'value',
            axisLabel: {
               color: this.axisColor,
               formatter: '{value}'
            },
            splitLine: {
               lineStyle: {
                  color: this.isDark ? '#374151' : '#e5e7eb'
               }
            }
         },
         series: [{
            type: 'bar',
            data: cantidades,
            barMaxWidth: 40,
            itemStyle: {
               borderRadius: [4, 4, 0, 0],
               color: {
                  type: 'linear',
                  x: 0, y: 0, x2: 0, y2: 1,
                  colorStops: [
                     { offset: 0, color: '#10b981' },
                     { offset: 1, color: '#059669' }
                  ]
               }
            }
         }]
      });
   }

   /**
    * Gráfica de pie: Distribución por departamento
    * (Basada en chart 2 de ErimsApp - Ventas por producto)
    */
   private construirPie(): void {
      const datos = [
         { value: 6, name: 'Desarrollo' },
         { value: 2, name: 'Diseño' },
         { value: 5, name: 'Marketing' },
         { value: 1, name: 'Contabilidad' },
      ];

      const colores = ['#3b82f6', '#10b981', '#ef4444', '#8b5cf6'];

      this.graficaPie.set({
         backgroundColor: 'transparent',
         tooltip: {
            trigger: 'item',
            formatter: (params: any) => {
               return `<b>${params.name}</b><br/>${params.value} usuarios (${params.percent}%)`;
            }
         },
         legend: {
            bottom: 0,
            left: 'center',
            textStyle: { color: this.textColor }
         },
         color: colores,
         series: [{
            type: 'pie',
            radius: ['35%', '65%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            itemStyle: {
               borderRadius: 6,
               borderColor: this.isDark ? '#1f2937' : '#ffffff',
               borderWidth: 2
            },
            label: { show: false },
            emphasis: {
               label: { show: true, fontSize: 14, fontWeight: 'bold' }
            },
            data: datos
         }]
      });
   }

   /**
    * Gráfica doughnut: Estado de usuarios (Activos vs Inactivos)
    * (Basada en chart 3 de ErimsApp - Estado de albaranes)
    */
   private construirDoughnut(): void {
      const activos = 12;
      const inactivos = 2;

      this.graficaDoughnut.set({
         backgroundColor: 'transparent',
         tooltip: {
            trigger: 'item',
            formatter: (params: any) => {
               return `<b>${params.name}</b><br/>${params.value} usuarios (${params.percent}%)`;
            }
         },
         legend: {
            bottom: 0,
            left: 'center',
            textStyle: { color: this.textColor }
         },
         color: ['#10b981', '#f59e0b'],
         series: [{
            type: 'pie',
            radius: ['45%', '65%'],
            center: ['50%', '45%'],
            avoidLabelOverlap: false,
            label: { show: false },
            data: [
               { value: activos, name: 'Activos' },
               { value: inactivos, name: 'Inactivos' }
            ]
         }]
      });
   }
}
