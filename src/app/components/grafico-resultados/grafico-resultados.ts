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
 * Registramos los elementos de Chart.js.
 */
Chart.register(...registerables);

/**
 * Gráfico de aprobados y suspensos.
 *
 * Utilizamos un gráfico circular tipo doughnut
 * para representar ambas cantidades.
 */
@Component({
  selector: 'app-grafico-resultados',

  standalone: true,

  imports: [],

  templateUrl: './grafico-resultados.html',

  styleUrl: './grafico-resultados.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GraficoResultados implements AfterViewInit, OnDestroy {
  /**
   * Resumen recibido desde la página padre.
   */
  readonly resumen = input.required<ResumenEstadisticas>();

  /**
   * Referencia al canvas.
   */
  @ViewChild('canvasResultados')
  canvasResultados!: ElementRef<HTMLCanvasElement>;

  /**
   * Instancia del gráfico.
   */
  private grafico?: Chart;

  // ==========================================
  // CREAR EL GRÁFICO
  // ==========================================

  ngAfterViewInit(): void {
    this.crearGrafico();
  }

  /**
   * Construye el gráfico circular.
   */
  private crearGrafico(): void {
    const datos = this.resumen();

    this.grafico = new Chart(this.canvasResultados.nativeElement, {
      type: 'doughnut',

      data: {
        /**
         * Categorías representadas.
         */
        labels: ['Aprobados', 'Suspensos'],

        datasets: [
          {
            /**
             * Cantidades calculadas
             * desde todas las notas.
             */
            data: [datos.aprobados, datos.suspensos],

            /**
             * Verde para aprobados.
             * Rojo para suspensos.
             */
            backgroundColor: ['#388e3c', '#d32f2f'],

            borderWidth: 1,
          },
        ],
      },

      options: {
        responsive: true,

        maintainAspectRatio: false,

        plugins: {
          title: {
            display: true,
            text: 'Aprobados y suspensos',
          },

          /**
           * Mostramos las categorías.
           */
          legend: {
            display: true,
            position: 'bottom',
          },

          /**
           * Permite consultar las cantidades.
           */
          tooltip: {
            enabled: true,
          },
        },
      },
    });
  }

  // ==========================================
  // LIBERAR RECURSOS
  // ==========================================

  ngOnDestroy(): void {
    this.grafico?.destroy();
  }
}
