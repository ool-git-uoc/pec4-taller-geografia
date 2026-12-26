/**
 * Modelo de país utilizado por la aplicación.
 *
 * Los datos proceden de World Bank API v2.
 */
export interface Pais {
  /** Código ISO3 del país. Identificador estable. */
  id: string;

  /** Código ISO2 del país. */
  codigoIso2: string;

  /** Nombre del país. */
  nombre: string;

  /** Capital del país. */
  capital: string;

  /** Región geográfica. */
  region: string;

  /** Subregión administrativa. */
  subregion: string;

  /** Nivel de ingresos. */
  nivelIngresos: string;

  /** Tipo de financiación del Banco Mundial. */
  tipoPrestamo: string;

  /** Latitud geográfica. */
  latitud: number | null;

  /** Longitud geográfica. */
  longitud: number | null;
}
