import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from '@angular/core';

import { ScrollingModule } from '@angular/cdk/scrolling';

import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { MatCardModule } from '@angular/material/card';

import { MatButtonModule } from '@angular/material/button';

import { DecimalPipe } from '@angular/common';

import { finalize, take } from 'rxjs';

import { Nota } from '../../models/nota.model';

import { NotasService } from '../../services/notas.service';

import { ResultadoPipe } from '../../pipes/resultado-pipe';

/**
 * Componente Resultados.
 *
 * Muestra las calificaciones de los estudiantes
 * del taller de geografía.
 *
 * Funcionalidades:
 *
 * 1. Recuperar las notas desde el CSV local.
 * 2. Mostrar un spinner durante la carga.
 * 3. Gestionar posibles errores.
 * 4. Mostrar un mensaje si no existen resultados.
 * 5. Representar las notas mediante desplazamiento virtual.
 * 6. Mostrar el resultado académico mediante un pipe.
 *
 * Utilizamos Angular CDK Virtual Scrolling para evitar
 * crear simultáneamente las 1.000 filas en el DOM.
 */
@Component({
  selector: 'app-resultados',

  standalone: true,

  /**
   * Importaciones utilizadas por la plantilla.
   *
   * ScrollingModule:
   *   Permite utilizar cdk-virtual-scroll-viewport
   *   y *cdkVirtualFor.
   *
   * MatProgressSpinnerModule:
   *   Muestra el indicador de carga.
   *
   * MatCardModule:
   *   Presenta el listado dentro de una tarjeta.
   *
   * MatButtonModule:
   *   Permite utilizar botones de Angular Material.
   *
   * DecimalPipe:
   *   Formatea las notas con dos decimales.
   *
   * ResultadoPipe:
   *   Convierte las notas en Aprobado o Suspenso.
   */
  imports: [
    ScrollingModule,
    MatProgressSpinnerModule,
    MatCardModule,
    MatButtonModule,
    DecimalPipe,
    ResultadoPipe,
  ],

  templateUrl: './resultados.html',

  styleUrl: './resultados.scss',

  /**
   * Estrategia de detección de cambios OnPush.
   *
   * Reduce las comprobaciones innecesarias.
   *
   * Los Signals permiten actualizar la plantilla
   * cuando cambia el estado del componente.
   */
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Resultados implements OnInit {
  // =====================================================
  // INYECCIÓN DE DEPENDENCIAS
  // =====================================================

  /**
   * Servicio encargado de recuperar y transformar
   * el fichero notas_pec4.csv.
   */
  private readonly notasService = inject(NotasService);

  // =====================================================
  // ESTADO DEL COMPONENTE
  // =====================================================

  /**
   * Colección completa de calificaciones.
   *
   * Inicialmente está vacía.
   *
   * Cada elemento contiene:
   *
   * - idAlumno
   * - grupo
   * - notaFinal
   * - faltasAsistencia
   */
  readonly notas = signal<Nota[]>([]);

  /**
   * Controla el estado de carga.
   *
   * true:
   *   Se muestra el spinner.
   *
   * false:
   *   Se oculta el spinner.
   */
  readonly cargando = signal<boolean>(true);

  /**
   * Almacena el mensaje de error.
   *
   * null:
   *   No existe ningún error.
   *
   * string:
   *   Mensaje que debe mostrarse al usuario.
   */
  readonly error = signal<string | null>(null);

  /**
   * Altura de cada fila del listado virtual.
   *
   * Se expresa en píxeles.
   *
   * IMPORTANTE:
   *
   * Este valor debe coincidir exactamente
   * con la altura definida en resultados.scss.
   *
   * En nuestro caso:
   *
   * height: 56px;
   */
  readonly alturaFila = 56;

  // =====================================================
  // CICLO DE VIDA
  // =====================================================

  /**
   * Método ejecutado cuando Angular
   * inicializa el componente.
   *
   * Iniciamos la lectura del fichero CSV.
   */
  ngOnInit(): void {
    this.cargarNotas();
  }

  // =====================================================
  // CARGA DE CALIFICACIONES
  // =====================================================

  /**
   * Recupera las calificaciones mediante NotasService.
   *
   * El servicio:
   *
   * 1. Lee el fichero notas_pec4.csv.
   * 2. Ignora las líneas vacías.
   * 3. Convierte los campos numéricos.
   * 4. Devuelve un array de objetos Nota.
   *
   * Este componente únicamente gestiona
   * la presentación de los resultados.
   */
  cargarNotas(): void {
    /**
     * Activamos el indicador de carga.
     */
    this.cargando.set(true);

    /**
     * Eliminamos posibles errores anteriores.
     */
    this.error.set(null);

    /**
     * Limpiamos las calificaciones anteriores.
     *
     * Se proporciona una nueva referencia
     * de array vacío.
     */
    this.notas.set([]);

    /**
     * Solicitamos las notas al servicio.
     */
    this.notasService
      .obtenerNotas()

      .pipe(
        /**
         * take(1):
         *
         * Solo necesitamos la primera respuesta.
         *
         * Después de recibirla, RxJS completa
         * automáticamente la suscripción.
         */
        take(1),

        /**
         * finalize():
         *
         * Se ejecuta al finalizar la suscripción,
         * tanto si termina correctamente como
         * si se produce un error.
         *
         * Desactiva el spinner.
         */
        finalize(() => {
          this.cargando.set(false);
        }),
      )

      .subscribe({
        /**
         * Se ejecuta cuando el servicio devuelve
         * correctamente las calificaciones.
         */
        next: (notas) => {
          /**
           * Guardamos las notas.
           *
           * Utilizamos el operador spread (...)
           * para crear una nueva referencia.
           *
           * Esto es compatible con OnPush.
           */
          this.notas.set([...notas]);
        },

        /**
         * Se ejecuta cuando falla la lectura
         * o la transformación del CSV.
         */
        error: (error) => {
          /**
           * Registramos el error técnico
           * en la consola del navegador.
           */
          console.error('Error al cargar las notas:', error);

          /**
           * Mostramos un mensaje comprensible
           * para el usuario.
           */
          this.error.set('No se han podido cargar los resultados.');
        },
      });
  }

  // =====================================================
  // IDENTIFICACIÓN DE FILAS
  // =====================================================

  /**
   * Función trackBy utilizada por Angular CDK.
   *
   * Identifica cada fila mediante el ID del alumno.
   *
   * Esto permite reutilizar los elementos del DOM
   * cuando el usuario se desplaza por el listado.
   *
   * No utilizamos la posición del array como
   * identificador porque el ID_Alumno es estable.
   *
   * @param index Posición del elemento.
   * @param nota Calificación del estudiante.
   *
   * @returns Identificador numérico del estudiante.
   */
  trackByAlumno(index: number, nota: Nota): number {
    return nota.idAlumno;
  }
}
