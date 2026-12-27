import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';

import { provideHttpClient } from '@angular/common/http';

import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { of } from 'rxjs';

import { PaisDetalle } from './pais-detalle';

/**
 * Pruebas automáticas de PaisDetalle.
 *
 * Ejercicio 5.4 - Caso 8.
 *
 * Comprobamos que, al pulsar el botón
 * "Volver al catálogo" desde la ficha
 * de un país, Angular solicita navegar
 * a la ruta /catalogo.
 *
 * Utilizamos HttpTestingController para
 * evitar peticiones reales a World Bank API.
 */
describe('PaisDetalle - Ejercicio 5.4', () => {
  /**
   * Entorno de pruebas del componente.
   */
  let fixture: ComponentFixture<PaisDetalle>;

  /**
   * Router utilizado por el componente.
   */
  let router: Router;

  /**
   * Controlador HTTP de pruebas.
   */
  let httpMock: HttpTestingController;

  // =====================================================
  // CONFIGURACIÓN
  // =====================================================

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      /**
       * PaisDetalle es standalone.
       */
      imports: [PaisDetalle],

      /**
       * Configuramos las dependencias.
       */
      providers: [
        /**
         * Registra los servicios del router.
         */
        provideRouter([]),

        /**
         * Simulamos el parámetro de ruta.
         *
         * Representa:
         *
         * /catalogo/ESP
         */
        {
          provide: ActivatedRoute,

          useValue: {
            paramMap: of(
              convertToParamMap({
                id: 'ESP',
              }),
            ),
          },
        },

        /**
         * Registra HttpClient.
         */
        provideHttpClient(),

        /**
         * Intercepta las peticiones HTTP.
         */
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    /**
     * Creamos el componente.
     */
    fixture = TestBed.createComponent(PaisDetalle);

    /**
     * Recuperamos las dependencias.
     */
    router = TestBed.inject(Router);

    httpMock = TestBed.inject(HttpTestingController);
  });

  // =====================================================
  // LIMPIEZA
  // =====================================================

  /**
   * Comprobamos que no quedan peticiones
   * HTTP pendientes al finalizar.
   */
  afterEach(() => {
    httpMock.verify();
  });

  // =====================================================
  // CASO 8: VOLVER AL CATÁLOGO
  // =====================================================

  /**
   * CASO 8 - EJERCICIO 5.4
   *
   * Simulamos la carga de la ficha de España.
   *
   * Después pulsamos el botón
   * "Volver al catálogo" y comprobamos
   * que el destino es /catalogo.
   */
  it('8. vuelve al catálogo al pulsar el botón', () => {
    /**
     * Interceptamos Router.navigate().
     *
     * Evitamos realizar una navegación real.
     */
    const navegarSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

    /**
     * Inicializamos el componente.
     *
     * Se ejecuta ngOnInit() y comienza
     * la consulta HTTP del país ESP.
     */
    fixture.detectChanges();

    /**
     * Interceptamos la petición HTTP
     * correspondiente a España.
     */
    const peticion = httpMock.expectOne('https://api.worldbank.org/v2/country/ESP?format=json');

    /**
     * Comprobamos que utiliza GET.
     */
    expect(peticion.request.method).toBe('GET');

    /**
     * Simulamos una respuesta correcta
     * con los datos de España.
     */
    peticion.flush([
      {
        page: 1,
        pages: 1,
        per_page: '50',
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
     * Actualizamos la plantilla después
     * de recibir los datos.
     */
    fixture.detectChanges();

    /**
     * Buscamos los botones de la ficha.
     */
    const botones: HTMLButtonElement[] = Array.from(
      fixture.nativeElement.querySelectorAll('button'),
    );

    /**
     * Localizamos el botón por su texto.
     */
    const botonVolver = botones.find((boton) => boton.textContent?.includes('Volver al catálogo'));

    /**
     * Comprobamos que el botón existe.
     */
    expect(botonVolver).toBeDefined();

    /**
     * Simulamos el clic del usuario.
     */
    botonVolver!.click();

    /**
     * Verificamos que Angular solicita
     * regresar al catálogo.
     */
    expect(navegarSpy).toHaveBeenCalledOnceWith(['/catalogo']);
  });
});
