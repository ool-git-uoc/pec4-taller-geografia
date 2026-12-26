import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';

import { Observable, map } from 'rxjs';

import { Nota } from '../models/nota.model';

/**
 * Servicio encargado de leer y transformar
 * las calificaciones del taller.
 *
 * Se reutilizará en:
 *
 * - Resultados (ejercicio 2).
 * - Estadísticas (ejercicio 3).
 */
@Injectable({
  providedIn: 'root',
})
export class NotasService {
  /**
   * Cliente HTTP de Angular.
   */
  private readonly http = inject(HttpClient);

  /**
   * Ruta relativa al fichero CSV.
   *
   * Usamos una ruta relativa para facilitar
   * el despliegue en subdirectorios.
   */
  private readonly url = 'notas_pec4.csv';

  /**
   * Recupera las calificaciones.
   *
   * El CSV se solicita como texto y después
   * se transforma en un array de objetos Nota.
   */
  obtenerNotas(): Observable<Nota[]> {
    return this.http
      .get(this.url, {
        responseType: 'text',
      })
      .pipe(
        /**
         * Convertimos el texto CSV
         * en una colección tipada.
         */
        map((csv) => this.convertirCsv(csv)),
      );
  }

  /**
   * Convierte el contenido del CSV en objetos Nota.
   *
   * El fichero utiliza:
   *
   * - Comas como separador.
   * - Punto como separador decimal.
   * - Una primera fila de cabecera.
   *
   * También ignoramos las líneas vacías.
   */
  private convertirCsv(csv: string): Nota[] {
    /**
     * Dividimos el texto en líneas.
     *
     * La expresión admite saltos de línea
     * de Windows y Unix.
     */
    const lineas = csv
      .replace(/^\uFEFF/, '')
      .split(/\r?\n/)
      .filter((linea) => linea.trim() !== '');

    /**
     * Comprobamos que existe una cabecera.
     */
    if (lineas.length === 0) {
      return [];
    }

    /**
     * Validamos las columnas esperadas.
     */
    const cabecera = lineas[0].split(',').map((campo) => campo.trim());

    const columnasEsperadas = ['ID_Alumno', 'Grupo', 'Nota_Final', 'Faltas_Asistencia'];

    if (
      cabecera.length !== columnasEsperadas.length ||
      !columnasEsperadas.every((columna, indice) => cabecera[indice] === columna)
    ) {
      throw new Error('La cabecera del CSV no es válida.');
    }

    /**
     * Eliminamos la cabecera.
     */
    const filas = lineas.slice(1);

    /**
     * Convertimos cada fila.
     */
    return filas.map((linea, indice) => {
      const campos = linea.split(',');

      /**
       * Comprobamos el número de columnas.
       */
      if (campos.length !== 4) {
        throw new Error(`Número de columnas incorrecto en la fila ${indice + 2}.`);
      }

      /**
       * Extraemos los campos originales.
       */
      const [idTexto, grupoTexto, notaTexto, faltasTexto] = campos.map((campo) => campo.trim());

      /**
       * Convertimos los valores numéricos.
       *
       * Number interpreta correctamente
       * el punto decimal del CSV.
       */
      const idAlumno = Number(idTexto);
      const notaFinal = Number(notaTexto);
      const faltasAsistencia = Number(faltasTexto);

      /**
       * Validamos los valores recibidos.
       */
      if (
        !idTexto ||
        !notaTexto ||
        !faltasTexto ||
        !Number.isInteger(idAlumno) ||
        idAlumno <= 0 ||
        !Number.isFinite(notaFinal) ||
        !Number.isInteger(faltasAsistencia) ||
        faltasAsistencia < 0 ||
        !grupoTexto
      ) {
        throw new Error(`Datos incorrectos en la fila ${indice + 2}.`);
      }

      /**
       * Construimos el objeto tipado.
       */
      return {
        idAlumno,
        grupo: grupoTexto,
        notaFinal,
        faltasAsistencia,
      };
    });
  }
}
