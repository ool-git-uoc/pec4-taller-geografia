/**
 * Representa una fila del fichero notas_pec4.csv.
 *
 * Los campos numéricos se convierten desde texto
 * durante la lectura del fichero.
 */
export interface Nota {
  /**
   * Identificador numérico del estudiante.
   */
  idAlumno: number;

  /**
   * Grupo al que pertenece.
   */
  grupo: string;

  /**
   * Calificación original.
   *
   * No debemos redondearla antes de comprobar
   * si el estudiante ha aprobado.
   */
  notaFinal: number;

  /**
   * Número de faltas de asistencia.
   */
  faltasAsistencia: number;
}
