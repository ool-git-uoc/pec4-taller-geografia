import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  input,
} from '@angular/core';

import { Chart, registerables } from 'chart.js';

import { ResumenEstadisticas } from '../../models/estadisticas.model';

/**
 * Registramos los elementos necesarios
 * para utilizar Chart.js.
 */
Chart.register(...registerables);

/**
 * Gráfico de distribución por grupos.
 *
 * Representa el número de estudiantes
 * de los grupos A, B, C y D.
 */
@Component({
  selector: 'app-grafico-grupos',

  standalone: true,

  imports: [],

  templateUrl: './grafico-grupos.html',

  styleUrl: './grafico-grupos.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraficoGrupos implements AfterViewInit, OnDestroy {
  /**
   * Resumen recibido desde Estadisticas.
   */
  readonly resumen = input.required<ResumenEstadisticas>();

  /**
   * Referencia al elemento canvas
   * de la plantilla.
   */
  @ViewChild('canvasGrupos')
  canvasGrupos!: ElementRef<HTMLCanvasElement>;

  /**
   * Instancia del gráfico.
   *
   * La conservamos para destruirla
   * cuando desaparezca el componente.
   */
  private grafico?: Chart;

  // ==========================================
  // CREAR EL GRÁFICO
  // ==========================================

  /**
   * Se ejecuta cuando Angular ha creado
   * los elementos de la plantilla.
   *
   * En este momento el canvas ya existe.
   */
  ngAfterViewInit(): void {
    this.crearGrafico();
  }

  /**
   * Construye el gráfico de barras.
   */
  private crearGrafico(): void {
    /**
     * Recuperamos los datos.
     */
    const grupos = this.resumen().grupos;

    /**
     * Creamos el gráfico.
     */
    this.grafico = new Chart(this.canvasGrupos.nativeElement, {
      type: 'bar',

      data: {
        /**
         * Etiquetas del eje horizontal.
         */
        labels: ['Grupo A', 'Grupo B', 'Grupo C', 'Grupo D'],

        datasets: [
          {
            label: 'Estudiantes',

            /**
             * Número de estudiantes por grupo.
             */
            data: [grupos.A, grupos.B, grupos.C, grupos.D],

            /**
             * Colores de las barras.
             */
            backgroundColor: ['#1976d2', '#388e3c', '#f57c00', '#7b1fa2'],

            borderWidth: 1,
          },
        ],
      },

      options: {
        responsive: true,

        maintainAspectRatio: false,

        plugins: {
          /**
           * Título del gráfico.
           */
          title: {
            display: true,
            text: 'Distribución de estudiantes por grupo',
          },

          /**
           * Permite consultar el valor
           * de cada barra al pasar el cursor.
           */
          tooltip: {
            enabled: true,
          },

          legend: {
            display: false,
          },
        },

        scales: {
          y: {
            beginAtZero: true,

            /**
             * El eje vertical representa
             * cantidades enteras.
             */
            ticks: {
              precision: 0,
            },
          },
        },
      },
    });
  }

  // ==========================================
  // LIBERAR RECURSOS
  // ==========================================

  /**
   * Destruimos el gráfico cuando Angular
   * elimina el componente.
   *
   * Evitamos mantener recursos gráficos
   * innecesarios en memoria.
   */
  ngOnDestroy(): void {
    this.grafico?.destroy();
  }
}
