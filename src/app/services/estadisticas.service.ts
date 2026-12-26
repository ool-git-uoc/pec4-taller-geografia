import { Injectable } from '@angular/core';

import { Nota } from '../models/nota.model';

import { ResumenEstadisticas } from '../models/estadisticas.model';

/**
 * Servicio encargado de calcular
 * las estadísticas del taller.
 *
 * Recibe una colección de objetos Nota
 * y devuelve los resultados calculados.
 *
 * No realiza peticiones HTTP.
 *
 * Los datos proceden de NotasService.
 */
@Injectable({
  providedIn: 'root',
})
export class EstadisticasService {
  /**
   * Calcula el resumen completo de calificaciones.
   *
   * Incluye:
   *
   * 1. Total de estudiantes.
   * 2. Número de aprobados.
   * 3. Número de suspensos.
   * 4. Nota media.
   * 5. Distribución por grupos.
   *
   * @param notas Colección completa de calificaciones.
   *
   * @returns Resumen estadístico.
   */
  calcularResumen(notas: Nota[]): ResumenEstadisticas {
    /**
     * Número total de estudiantes.
     */
    const totalEstudiantes = notas.length;

    /**
     * Inicializamos los contadores.
     */
    let aprobados = 0;
    let suspensos = 0;

    /**
     * Acumulador de las calificaciones.
     */
    let sumaNotas = 0;

    /**
     * Inicializamos los grupos a cero.
     *
     * Así también aparecerán los grupos
     * que no tengan estudiantes.
     */
    const grupos = {
      A: 0,
      B: 0,
      C: 0,
      D: 0,
    };

    // ==========================================
    // RECORRER LAS CALIFICACIONES
    // ==========================================

    /**
     * Recorremos todas las notas del CSV.
     *
     * No utilizamos las filas visibles
     * del desplazamiento virtual.
     *
     * De esta forma, los cálculos incluyen
     * a todos los estudiantes.
     */
    for (const nota of notas) {
      /**
       * Acumulamos la nota original.
       *
       * No aplicamos redondeos.
       */
      sumaNotas += nota.notaFinal;

      /**
       * Clasificamos al estudiante.
       *
       * Utilizamos exactamente el mismo
       * criterio que ResultadoPipe.
       */
      if (nota.notaFinal >= 5) {
        aprobados++;
      } else {
        suspensos++;
      }

      /**
       * Incrementamos el contador
       * correspondiente al grupo.
       */
      switch (nota.grupo) {
        case 'A':
          grupos.A++;
          break;

        case 'B':
          grupos.B++;
          break;

        case 'C':
          grupos.C++;
          break;

        case 'D':
          grupos.D++;
          break;
      }
    }

    // ==========================================
    // CALCULAR LA MEDIA
    // ==========================================

    /**
     * Si no existen estudiantes,
     * la media no está disponible.
     *
     * Evitamos dividir entre cero.
     *
     * No redondeamos aquí.
     */
    const notaMedia = totalEstudiantes > 0 ? sumaNotas / totalEstudiantes : null;

    // ==========================================
    // DEVOLVER EL RESULTADO
    // ==========================================

    return {
      totalEstudiantes,

      aprobados,

      suspensos,

      notaMedia,

      grupos,
    };
  }
}
