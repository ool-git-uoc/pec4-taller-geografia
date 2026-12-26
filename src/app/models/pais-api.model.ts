/**
 * Estructura original de un país devuelto
 * por World Bank API v2.
 */
export interface PaisApi {
  id: string;

  iso2Code: string;

  name: string;

  region: {
    id: string;
    iso2code: string;
    value: string;
  };

  adminregion: {
    id: string;
    iso2code: string;
    value: string;
  };

  incomeLevel: {
    id: string;
    iso2code: string;
    value: string;
  };

  lendingType: {
    id: string;
    iso2code: string;
    value: string;
  };

  capitalCity: string;

  longitude: string;

  latitude: string;
}

export interface WorldBankMetadata {
  page: number;
  pages: number;
  per_page: string;
  total: number;
}

export type WorldBankPaisesResponse = [WorldBankMetadata, PaisApi[]];
