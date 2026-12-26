import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';

import { ActivatedRoute, Router } from '@angular/router';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { catchError, finalize, of, switchMap, tap } from 'rxjs';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

import { Pais } from '../../models/pais.model';
import { PaisesService } from '../../services/paises.service';

/**
 * Página que muestra la ficha individual de un país.
 *
 * Responsabilidades:
 *
 * 1. Recuperar el ID del país desde la URL.
 * 2. Consultar los datos mediante PaisesService.
 * 3. Gestionar los estados de carga y error.
 * 4. Mostrar u ocultar los detalles del país.
 * 5. Permitir regresar al catálogo.
 *
 * Ejemplo de URL: /catalogo/ESP
 *
 * ESP es el código ISO3 de España.
 */
@Component({
  selector: 'app-pais-detalle',
  standalone: true,

  /**
   * Módulos de Angular Material utilizados
   * directamente en la plantilla.
   */
  imports: [MatCardModule, MatButtonModule, MatExpansionModule, MatProgressSpinnerModule],

  templateUrl: './pais-detalle.html',
  styleUrl: './pais-detalle.scss',
})
export class PaisDetalle implements OnInit {
  /**
   * Servicio que consulta World Bank API v2.
   */
  private readonly paisesService = inject(PaisesService);

  /**
   * ActivatedRoute permite acceder a los parámetros
   * de la ruta actual.
   *
   * Ejemplo: /catalogo/ESP
   *
   * Recuperaremos el valor ESP mediante paramMap.
   */
  private readonly route = inject(ActivatedRoute);

  /**
   * Router permite navegar a otras páginas.
   */
  private readonly router = inject(Router);

  /**
   * Permite cancelar automáticamente las suscripciones
   * cuando Angular destruye el componente.
   */
  private readonly destroyRef = inject(DestroyRef);

  // ==========================================
  // ESTADO DEL COMPONENTE
  // ==========================================

  /**
   * País recuperado desde la API.
   *
   * Inicialmente es null porque todavía
   * no hemos recibido la respuesta HTTP.
   */
  readonly pais = signal<Pais | null>(null);

  /**
   * Indica si estamos esperando la respuesta.
   *
   * true  -> mostrar spinner.
   * false -> ocultar spinner.
   */
  readonly cargando = signal<boolean>(true);

  /**
   * Mensaje de error.
   *
   * null significa que no existe ningún error.
   */
  readonly error = signal<string | null>(null);

  /**
   * Controla si el panel de detalles está abierto.
   *
   * false -> detalles ocultos.
   * true  -> detalles visibles.
   *
   * Inicialmente permanece cerrado.
   */
  readonly mostrarDetalles = signal<boolean>(false);

  // ==========================================
  // CICLO DE VIDA
  // ==========================================

  /**
   * Se ejecuta cuando Angular inicializa el componente.
   *
   * Nos suscribimos a los parámetros de la URL.
   *
   * Utilizamos paramMap en lugar de snapshot porque
   * permite reaccionar si cambia el ID de la ruta
   * sin destruir el componente.
   */
  ngOnInit(): void {
    this.route.paramMap

      .pipe(
        /**
         * Antes de consultar un país:
         *
         * - Activamos el spinner.
         * - Limpiamos el error anterior.
         * - Eliminamos los datos del país anterior.
         * - Cerramos el panel de detalles.
         */
        tap(() => {
          this.cargando.set(true);
          this.error.set(null);
          this.pais.set(null);
          this.mostrarDetalles.set(false);
        }),

        /**
         * switchMap transforma el ID de la URL
         * en una consulta HTTP.
         *
         * Si cambia el ID antes de terminar la petición,
         * cancela la suscripción a la petición anterior.
         */
        switchMap((parametros) => {
          const id = parametros.get('id');

          /**
           * Comprobamos que la ruta contiene un ID.
           */
          if (!id) {
            this.error.set('No se ha indicado ningún país.');

            this.cargando.set(false);

            return of(null);
          }

          /**
           * Consultamos el país mediante su código ISO3.
           *
           * Ejemplo: obtenerPaisPorId('ESP')
           */
          return this.paisesService.obtenerPaisPorId(id).pipe(
            /**
             * Si falla la petición HTTP o el ID no es válido,
             * mostramos un mensaje de error.
             *
             * catchError evita que se cierre la suscripción
             * a los parámetros de la ruta.
             */
            catchError((error) => {
              console.error('Error al recuperar el país:', error);

              this.error.set('No se ha podido recuperar la información del país.');

              return of(null);
            }),

            /**
             * Se ejecuta al terminar la petición,
             * tanto si finaliza correctamente como si falla.
             */
            finalize(() => {
              this.cargando.set(false);
            }),
          );
        }),

        /**
         * Cancela la suscripción cuando el componente
         * deja de existir.
         */
        takeUntilDestroyed(this.destroyRef),
      )

      .subscribe((pais) => {
        /**
         * Guardamos el país recuperado.
         */
        this.pais.set(pais);

        /**
         * Si la API no devuelve un país y no existe
         * un error anterior, mostramos un mensaje.
         */
        if (!pais && !this.error()) {
          this.error.set('No se ha encontrado el país solicitado.');
        }
      });
  }

  // ==========================================
  // PANEL DE DETALLES
  // ==========================================

  /**
   * Alterna la visibilidad del panel.
   *
   * Si está cerrado, lo abre.
   * Si está abierto, lo cierra.
   */
  cambiarDetalles(): void {
    this.mostrarDetalles.update((valor) => !valor);
  }

  // ==========================================
  // NAVEGACIÓN
  // ==========================================

  /**
   * Regresa al listado de países.
   *
   * Destino: /catalogo
   */
  volverCatalogo(): void {
    this.router.navigate(['/catalogo']);
  }
}
