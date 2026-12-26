/**
 * Representa el resumen estadístico
 * de las calificaciones del taller.
 */
export interface ResumenEstadisticas {
  /**
   * Número total de estudiantes.
   */
  totalEstudiantes: number;

  /**
   * Número de estudiantes aprobados.
   *
   * Se considera aprobado cuando:
   *
   * notaFinal >= 5
   */
  aprobados: number;

  /**
   * Número de estudiantes suspensos.
   *
   * Se considera suspenso cuando:
   *
   * notaFinal < 5
   */
  suspensos: number;

  /**
   * Nota media del conjunto.
   *
   * null indica que no existen calificaciones.
   *
   * Conservamos el valor original y aplicamos
   * el formato de dos decimales en la plantilla.
   */
  notaMedia: number | null;

  /**
   * Número de estudiantes por grupo.
   */
  grupos: {
    A: number;
    B: number;
    C: number;
    D: number;
  };
}
