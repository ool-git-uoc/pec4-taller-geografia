import { TestBed } from '@angular/core/testing';

import { provideHttpClient } from '@angular/common/http';

import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { HttpErrorResponse } from '@angular/common/http';

import { Pais } from '../models/pais.model';
import { PaisesService } from './paises.service';

/**
 * Pruebas del servicio HTTP de países.
 *
 * No se realizan peticiones reales a World Bank API.
 */
describe('PaisesService - Ejercicio 5.2', () => {
  let service: PaisesService;
  let httpMock: HttpTestingController;

  /**
   * URL utilizada por obtenerPaises().
   */
  const url = 'https://api.worldbank.org/v2/country?format=json&per_page=400';

  /**
   * Configuramos el entorno antes de cada prueba.
   */
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });

    service = TestBed.inject(PaisesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  /**
   * Verificamos que no quedan peticiones pendientes.
   */
  afterEach(() => {
    httpMock.verify();
  });

  /**
   * CASO 3
   *
   * Comprueba:
   * - Método GET.
   * - URL solicitada.
   * - Transformación de datos.
   */
  it('3. realiza GET y transforma correctamente la respuesta', () => {
    let resultado: Pais[] | undefined;

    /**
     * Ejecutamos el servicio.
     */
    service.obtenerPaises().subscribe((paises) => {
      resultado = paises;
    });

    /**
     * Interceptamos la petición HTTP.
     */
    const peticion = httpMock.expectOne(url);

    expect(peticion.request.method).toBe('GET');

    expect(peticion.request.urlWithParams).toBe(url);

    /**
     * Simulamos una respuesta de World Bank API.
     */
    peticion.flush([
      {
        page: 1,
        pages: 1,
        per_page: '400',
        total: 1,
      },
      [
        {
          id: 'ESP',
          iso2Code: 'ES',
          name: 'Spain',
          capitalCity: 'Madrid',

          region: {
            id: 'ECS',
            value: 'Europe & Central Asia',
          },

          adminregion: {
            id: '',
            value: '',
          },

          incomeLevel: {
            id: 'HIC',
            value: 'High income',
          },

          lendingType: {
            id: 'LNX',
            value: 'Not classified',
          },

          latitude: '40.4167',
          longitude: '-3.7033',
        },
      ],
    ]);

    /**
     * Comprobamos los datos transformados.
     */
    expect(resultado).toBeDefined();
    expect(resultado!.length).toBe(1);

    expect(resultado![0].id).toBe('ESP');
    expect(resultado![0].codigoIso2).toBe('ES');
    expect(resultado![0].nombre).toBe('Spain');
    expect(resultado![0].capital).toBe('Madrid');
    expect(resultado![0].region).toBe('Europe & Central Asia');
    expect(resultado![0].nivelIngresos).toBe('High income');
    expect(resultado![0].latitud).toBe(40.4167);
    expect(resultado![0].longitud).toBe(-3.7033);
  });

  /**
   * CASO 4
   *
   * Simulamos un error HTTP 500.
   *
   * El servicio debe comunicar el error
   * sin transformarlo en una lista vacía.
   */
  it('4. comunica un error HTTP 500', () => {
    let errorRecibido: HttpErrorResponse | undefined;

    let resultado: Pais[] | undefined;

    /**
     * Ejecutamos el servicio.
     */
    service.obtenerPaises().subscribe({
      next: (paises) => {
        resultado = paises;
      },

      error: (error: HttpErrorResponse) => {
        errorRecibido = error;
      },
    });

    /**
     * Interceptamos la petición.
     */
    const peticion = httpMock.expectOne(url);

    expect(peticion.request.method).toBe('GET');

    /**
     * Simulamos un error HTTP 500.
     */
    peticion.flush(
      {
        message: 'Error interno',
      },
      {
        status: 500,
        statusText: 'Internal Server Error',
      },
    );

    /**
     * Comprobamos que se comunica el error.
     */
    expect(errorRecibido).toBeDefined();

    expect(errorRecibido!.status).toBe(500);

    /**
     * No debe emitirse una lista vacía
     * como si fuera una respuesta correcta.
     */
    expect(resultado).toBeUndefined();
  });
});
