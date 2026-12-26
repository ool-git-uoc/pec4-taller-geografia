import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';

import { DecimalPipe } from '@angular/common';

import { MatCardModule } from '@angular/material/card';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MatButtonModule } from '@angular/material/button';

import { finalize, take } from 'rxjs';

import { NotasService } from '../../services/notas.service';

import { EstadisticasService } from '../../services/estadisticas.service';

import { ResumenEstadisticas } from '../../models/estadisticas.model';

import { GraficoGrupos } from '../../components/grafico-grupos/grafico-grupos';

import { GraficoResultados } from '../../components/grafico-resultados/grafico-resultados';

/**
 * Página de estadísticas del taller.
 *
 * Responsabilidades:
 *
 * 1. Recuperar todas las notas del CSV.
 * 2. Calcular el resumen estadístico.
 * 3. Mostrar los resultados principales.
 * 4. Cargar los gráficos de forma diferida.
 *
 * Los gráficos se encuentran en componentes
 * standalone independientes.
 */
@Component({
  selector: 'app-estadisticas',

  standalone: true,

  imports: [
    DecimalPipe,
    MatCardModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    GraficoGrupos,
    GraficoResultados,
  ],

  templateUrl: './estadisticas.html',

  styleUrl: './estadisticas.scss',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Estadisticas implements OnInit {
  // ==========================================
  // SERVICIOS
  // ==========================================

  /**
   * Recupera las calificaciones del CSV.
   */
  private readonly notasService = inject(NotasService);

  /**
   * Calcula el resumen estadístico.
   */
  private readonly estadisticasService = inject(EstadisticasService);

  // ==========================================
  // ESTADO
  // ==========================================

  /**
   * Resumen calculado.
   *
   * Inicialmente es null porque todavía
   * no hemos recuperado las calificaciones.
   */
  readonly resumen = signal<ResumenEstadisticas | null>(null);

  /**
   * Indica si estamos cargando los datos.
   */
  readonly cargando = signal<boolean>(true);

  /**
   * Mensaje de error.
   */
  readonly error = signal<string | null>(null);

  // ==========================================
  // CICLO DE VIDA
  // ==========================================

  /**
   * Al iniciar la página recuperamos
   * todas las calificaciones.
   */
  ngOnInit(): void {
    this.cargarEstadisticas();
  }

  // ==========================================
  // CARGA DE ESTADÍSTICAS
  // ==========================================

  /**
   * Recupera las notas y calcula el resumen.
   */
  cargarEstadisticas(): void {
    /**
     * Activamos el spinner.
     */
    this.cargando.set(true);

    /**
     * Eliminamos errores anteriores.
     */
    this.error.set(null);

    /**
     * Limpiamos el resumen anterior.
     */
    this.resumen.set(null);

    /**
     * Recuperamos todas las notas.
     */
    this.notasService
      .obtenerNotas()

      .pipe(
        /**
         * Solo necesitamos una respuesta.
         */
        take(1),

        /**
         * Desactivamos el spinner
         * cuando termina la operación.
         */
        finalize(() => {
          this.cargando.set(false);
        }),
      )

      .subscribe({
        /**
         * Respuesta correcta.
         */
        next: (notas) => {
          /**
           * Calculamos las estadísticas
           * utilizando todas las filas del CSV.
           */
          const resumenCalculado = this.estadisticasService.calcularResumen(notas);

          /**
           * Guardamos el resultado.
           */
          this.resumen.set(resumenCalculado);
        },

        /**
         * Error de lectura o transformación.
         */
        error: (error) => {
          console.error('Error al cargar estadísticas:', error);

          this.error.set('No se han podido cargar las estadísticas.');
        },
      });
  }
}
