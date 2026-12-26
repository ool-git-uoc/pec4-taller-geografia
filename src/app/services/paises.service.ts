import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map, throwError } from 'rxjs';

import { PaisApi, WorldBankPaisesResponse } from '../models/pais-api.model';
import { Pais } from '../models/pais.model';

/**
 * Servicio de acceso a los datos de países de World Bank API v2.
 *
 * Centraliza las peticiones HTTP y transforma la respuesta externa
 * al modelo Pais que utilizan los componentes de la aplicación.
 *
 * No contiene lógica de presentación ni de navegación.
 */
@Injectable({
  providedIn: 'root',
})
export class PaisesService {
  /**
   * HttpClient se obtiene mediante la inyección de dependencias
   * de Angular.
   *
   * Debe estar registrado con provideHttpClient()
   * en app.config.ts.
   */
  private readonly http = inject(HttpClient);

  /**
   * URL base de World Bank API v2.
   *
   * Utiliza HTTPS y no requiere incorporar claves privadas.
   */
  private readonly baseUrl = 'https://api.worldbank.org/v2/country';

  // =====================================================
  // OBTENER LISTADO DE PAÍSES
  // =====================================================

  /**
   * Obtiene todos los países y devuelve un Observable
   * de objetos Pais.
   *
   * La respuesta del Banco Mundial tiene dos elementos:
   *
   * [0] Metadatos de paginación.
   * [1] Listado de registros.
   *
   * Algunos registros son agregados estadísticos,
   * no países.
   *
   * @returns Observable con el listado de países.
   */
  obtenerPaises(): Observable<Pais[]> {
    /**
     * Construimos la URL de consulta.
     *
     * format=json:
     *   Solicita la respuesta en formato JSON.
     *
     * per_page=400:
     *   Solicita hasta 400 registros por página.
     *
     * En la respuesta que comprobamos, la API
     * devolvía 296 registros en una única página.
     */
    const url = `${this.baseUrl}?format=json&per_page=400`;

    /**
     * Realizamos la petición HTTP GET.
     *
     * Indicamos WorldBankPaisesResponse como tipo
     * esperado de la respuesta.
     *
     * El operador map permite transformar los datos
     * antes de entregarlos al componente.
     */
    return this.http.get<WorldBankPaisesResponse>(url).pipe(
      map((respuesta) => {
        /**
         * Extraemos el segundo elemento de la respuesta,
         * que contiene el listado de registros.
         *
         * El primer elemento contiene los metadatos
         * de paginación.
         */
        const paises = respuesta?.[1];

        /**
         * Comprobamos que los datos recibidos
         * sean realmente un array.
         *
         * Si la respuesta no tiene el formato esperado,
         * lanzamos un error.
         *
         * Así evitamos confundir una respuesta incorrecta
         * con un catálogo legítimamente vacío.
         */
        if (!Array.isArray(paises)) {
          throw new Error('La respuesta de la API no contiene un listado válido.');
        }

        /**
         * Procesamos los registros mediante:
         *
         * 1. filter: eliminar agregados estadísticos.
         * 2. map: transformar al modelo Pais.
         * 3. sort: ordenar alfabéticamente.
         */
        return (
          paises

            /**
             * Excluimos registros que no representan países.
             *
             * Por ejemplo:
             * Africa Eastern and Southern.
             */
            .filter((pais) => this.esPaisValido(pais))

            /**
             * Convertimos cada registro PaisApi
             * en un objeto de nuestro modelo Pais.
             */
            .map((pais) => this.convertirPais(pais))

            /**
             * Ordenamos alfabéticamente por nombre.
             *
             * localeCompare permite comparar cadenas
             * teniendo en cuenta las reglas del español.
             *
             * Tarjetas y tabla utilizarán este mismo orden.
             */
            .sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'))
        );
      }),
    );
  }

  // =====================================================
  // OBTENER UN PAÍS POR IDENTIFICADOR
  // =====================================================

  /**
   * Recupera la ficha de un país mediante su código ISO3.
   *
   * Ejemplos:
   *
   * ESP -> España
   * FRA -> Francia
   * JPN -> Japón
   *
   * Devuelve:
   *
   * - Pais: si encuentra el país.
   * - null: si la respuesta válida no contiene el país.
   * - error del Observable: si falla la petición o los datos.
   *
   * @param id Código ISO3 del país.
   * @returns Observable con el país o null.
   */
  obtenerPaisPorId(id: string): Observable<Pais | null> {
    /**
     * Normalizamos el identificador.
     *
     * trim():
     *   Elimina espacios iniciales y finales.
     *
     * toUpperCase():
     *   Convierte el código a mayúsculas.
     *
     * Ejemplo:
     * " esp " -> "ESP"
     */
    const codigo = id.trim().toUpperCase();

    /**
     * Validamos el formato del identificador.
     *
     * La expresión regular comprueba que tenga
     * exactamente tres letras mayúsculas.
     *
     * No comprueba que el país exista realmente.
     */
    if (!/^[A-Z]{3}$/.test(codigo)) {
      /**
       * throwError crea un Observable que emite un error.
       *
       * Esto permite que el componente gestione el fallo
       * mediante catchError o el callback error.
       */
      return throwError(() => new Error('El identificador debe ser un código ISO3 válido.'));
    }

    /**
     * Construimos la URL para consultar un país concreto.
     *
     * Ejemplo:
     *
     * https://api.worldbank.org/v2/country/ESP?format=json
     *
     * encodeURIComponent protege el identificador
     * al incorporarlo a la URL.
     */
    const url = `${this.baseUrl}/${encodeURIComponent(codigo)}?format=json`;

    /**
     * Realizamos la petición HTTP GET.
     */
    return this.http.get<WorldBankPaisesResponse>(url).pipe(
      map((respuesta) => {
        /**
         * Extraemos el listado de países de la respuesta.
         *
         * Aunque consultamos un único código,
         * la API mantiene la estructura de respuesta
         * con metadatos y array de registros.
         */
        const paises = respuesta?.[1];

        /**
         * Validamos la estructura recibida.
         */
        if (!Array.isArray(paises)) {
          throw new Error('La respuesta de la API no contiene datos válidos.');
        }

        /**
         * Buscamos el país solicitado.
         *
         * Debe cumplir dos condiciones:
         *
         * 1. Su identificador coincide con el solicitado.
         * 2. No es un agregado estadístico.
         *
         * find() devuelve el primer elemento que cumple
         * ambas condiciones.
         */
        const pais = paises.find((p) => p.id === codigo && this.esPaisValido(p));

        /**
         * Si encontramos el país, lo transformamos
         * al modelo interno.
         *
         * Si no existe, devolvemos null.
         */
        return pais ? this.convertirPais(pais) : null;
      }),
    );
  }

  // =====================================================
  // FILTRAR AGREGADOS ESTADÍSTICOS
  // =====================================================

  /**
   * Comprueba si un registro representa un país.
   *
   * World Bank API incluye registros agregados,
   * por ejemplo regiones geográficas o grupos económicos.
   *
   * Estos registros no deben aparecer en nuestro catálogo.
   *
   * @param pais Registro original de World Bank API.
   * @returns true si es un país válido según el filtro.
   */
  private esPaisValido(pais: PaisApi): boolean {
    /**
     * Excluimos los registros cuya región:
     *
     * - Tiene el valor "Aggregates".
     * - Tiene el identificador "NA".
     *
     * Este criterio corresponde a la estructura
     * observada en la respuesta de World Bank API.
     */
    return pais.region?.value !== 'Aggregates' && pais.region?.id !== 'NA';
  }

  // =====================================================
  // TRANSFORMAR PAISAPI A PAIS
  // =====================================================

  /**
   * Transforma un registro de World Bank API
   * al modelo interno Pais.
   *
   * Esto permite desacoplar nuestros componentes
   * de los nombres originales de la API.
   *
   * @param pais Registro original de World Bank API.
   * @returns Objeto Pais utilizado por la aplicación.
   */
  private convertirPais(pais: PaisApi): Pais {
    return {
      /**
       * Código ISO3.
       *
       * Lo utilizaremos como identificador estable
       * en tarjetas, tablas y rutas.
       */
      id: pais.id,

      /**
       * Código ISO2.
       */
      codigoIso2: pais.iso2Code,

      /**
       * Nombre del país.
       */
      nombre: pais.name,

      /**
       * Capital del país.
       *
       * Si el campo está vacío, mostramos
       * un valor alternativo.
       */
      capital: pais.capitalCity || 'No disponible',

      /**
       * Región geográfica.
       */
      region: pais.region?.value || 'No disponible',

      /**
       * Región administrativa del Banco Mundial.
       *
       * El campo original se denomina adminregion.
       */
      subregion: pais.adminregion?.value || 'No disponible',

      /**
       * Clasificación del país según su nivel de ingresos.
       */
      nivelIngresos: pais.incomeLevel?.value || 'No disponible',

      /**
       * Tipo de financiación del Banco Mundial.
       */
      tipoPrestamo: pais.lendingType?.value || 'No disponible',

      /**
       * Coordenadas geográficas.
       *
       * La API devuelve estos valores como cadenas.
       * Los convertimos a number o null.
       */
      latitud: this.convertirCoordenada(pais.latitude),

      longitud: this.convertirCoordenada(pais.longitude),
    };
  }

  // =====================================================
  // CONVERTIR COORDENADAS
  // =====================================================

  /**
   * Convierte una coordenada de texto a número.
   *
   * Ejemplos:
   *
   * "40.4167" -> 40.4167
   * "-3.7033" -> -3.7033
   * "" -> null
   *
   * @param valor Coordenada recibida de la API.
   * @returns Número válido o null.
   */
  private convertirCoordenada(valor: string): number | null {
    /**
     * Si no existe el valor o contiene únicamente
     * espacios, devolvemos null.
     */
    if (!valor?.trim()) {
      return null;
    }

    /**
     * Convertimos la cadena a número.
     */
    const numero = Number(valor);

    /**
     * Number.isFinite comprueba que el resultado
     * sea un número finito.
     *
     * Evitamos devolver NaN o Infinity.
     */
    return Number.isFinite(numero) ? numero : null;
  }
}
