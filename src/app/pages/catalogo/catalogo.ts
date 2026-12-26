import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { Router } from '@angular/router';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { finalize } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Pais } from '../../models/pais.model';

import { PaisesService } from '../../services/paises.service';

import { PaisCard } from '../../components/pais-card/pais-card';
import { PaisTable } from '../../components/pais-table/pais-table';

/**
 * Página principal del catálogo de países.
 *
 * Responsabilidades:
 *
 * 1. Consultar World Bank API mediante PaisesService.
 * 2. Gestionar los estados de carga y error.
 * 3. Almacenar los países recuperados.
 * 4. Alternar entre tarjetas y tabla.
 * 5. Gestionar la navegación a la ficha seleccionada.
 *
 * PaisCard y PaisTable solo se encargan de presentar
 * los datos y comunicar los eventos de selección.
 */
@Component({
  selector: 'app-catalogo',
  standalone: true,

  /**
   * Importamos los componentes y módulos utilizados
   * directamente en la plantilla HTML.
   */
  imports: [MatProgressSpinnerModule, MatButtonModule, PaisCard, PaisTable],

  templateUrl: './catalogo.html',
  styleUrl: './catalogo.scss',
})
export class Catalogo implements OnInit {
  /**
   * Servicio responsable de consultar World Bank API.
   */
  private readonly paisesService = inject(PaisesService);

  /**
   * Router de Angular.
   *
   * Permite navegar programáticamente a otras páginas.
   */
  private readonly router = inject(Router);

  /**
   * Referencia al ciclo de vida del componente.
   *
   * La utilizaremos para cancelar automáticamente
   * las suscripciones cuando el componente se destruya.
   */
  private readonly destroyRef = inject(DestroyRef);

  // ==========================================
  // ESTADO DEL COMPONENTE
  // ==========================================

  /**
   * Colección de países recuperados de la API.
   *
   * Inicialmente está vacía.
   *
   * Utilizamos signal para que Angular actualice
   * automáticamente la plantilla cuando cambie.
   */
  readonly paises = signal<Pais[]>([]);

  /**
   * Indica si existe una petición HTTP en curso.
   *
   * true  -> mostrar spinner.
   * false -> ocultar spinner.
   */
  readonly cargando = signal<boolean>(false);

  /**
   * Almacena el mensaje de error.
   *
   * null indica que no existe ningún error.
   */
  readonly error = signal<string | null>(null);

  /**
   * Controla el tipo de presentación.
   *
   * false -> Vista de tarjetas.
   * true  -> Vista de tabla.
   *
   * Inicialmente mostraremos tarjetas.
   */
  readonly vistaTabla = signal<boolean>(false);

  // ==========================================
  // CICLO DE VIDA
  // ==========================================

  /**
   * ngOnInit se ejecuta al inicializar el componente.
   *
   * Recuperamos los países cuando el usuario
   * accede al catálogo.
   */
  ngOnInit(): void {
    this.cargarPaises();
  }

  // ==========================================
  // CONSULTA DE PAÍSES
  // ==========================================

  /**
   * Recupera el listado de países desde PaisesService.
   *
   * Gestiona:
   * - Inicio de carga.
   * - Respuesta correcta.
   * - Error HTTP.
   * - Finalización de la petición.
   */
  cargarPaises(): void {
    /**
     * Antes de realizar la petición:
     *
     * - Activamos el spinner.
     * - Eliminamos cualquier error anterior.
     */
    this.cargando.set(true);
    this.error.set(null);

    /**
     * Llamamos al servicio.
     *
     * obtenerPaises() devuelve Observable<Pais[]>.
     */
    this.paisesService
      .obtenerPaises()

      .pipe(
        /**
         * Cancela la suscripción cuando Angular
         * destruye el componente.
         *
         * Evita mantener suscripciones innecesarias.
         */
        takeUntilDestroyed(this.destroyRef),

        /**
         * finalize se ejecuta al finalizar la petición,
         * tanto si termina correctamente como si falla.
         *
         * También se ejecuta si se cancela la suscripción.
         *
         * Desactivamos el spinner.
         */
        finalize(() => {
          this.cargando.set(false);
        }),
      )

      .subscribe({
        /**
         * NEXT
         *
         * Se ejecuta cuando recibimos correctamente
         * el listado de países.
         *
         * Actualizamos el signal con los datos recibidos.
         */
        next: (paises: Pais[]) => {
          this.paises.set(paises);
        },

        /**
         * ERROR
         *
         * Se ejecuta cuando falla la petición HTTP
         * o el procesamiento de la respuesta.
         */
        error: (error) => {
          // Registramos el error técnico.
          console.error('Error al recuperar países:', error);

          // Eliminamos posibles datos anteriores.
          this.paises.set([]);

          // Mostramos un mensaje comprensible.
          this.error.set('No se ha podido cargar el catálogo de países.');
        },
      });
  }

  // ==========================================
  // CAMBIO ENTRE TARJETAS Y TABLA
  // ==========================================

  /**
   * Alterna entre las dos representaciones.
   *
   * Si vistaTabla es false, pasa a true.
   * Si vistaTabla es true, pasa a false.
   *
   * No se realiza ninguna petición HTTP adicional.
   *
   * Ambas vistas utilizan el mismo signal paises.
   */
  cambiarVista(): void {
    this.vistaTabla.update((valor) => !valor);
  }

  // ==========================================
  // NAVEGACIÓN
  // ==========================================

  /**
   * Abre la ficha del país seleccionado.
   *
   * Este método recibe el ID emitido por:
   *
   * - PaisCard
   * - PaisTable
   *
   * Ejemplo: abrirDetalle('ESP')
   * Navegará a: /catalogo/ESP
   *
   * @param id Código ISO3 del país.
   */
  abrirDetalle(id: string): void {
    this.router.navigate(['/catalogo', id]);
  }
}
