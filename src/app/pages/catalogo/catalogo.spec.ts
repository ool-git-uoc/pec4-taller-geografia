import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Router, provideRouter } from '@angular/router';

import { provideHttpClient } from '@angular/common/http';

import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Catalogo } from './catalogo';

/**
 * Pruebas automáticas del componente Catalogo.
 *
 * Ejercicio 5.4 - Caso 7.
 *
 * Comprobamos que, al seleccionar un país
 * desde el catálogo, se navega a su ficha
 * utilizando el identificador correcto.
 *
 * La petición HTTP se simula mediante
 * HttpTestingController.
 */
describe('Catalogo - Ejercicio 5.4', () => {
  /**
   * Entorno de pruebas del componente.
   */
  let fixture: ComponentFixture<Catalogo>;

  /**
   * Controlador de peticiones HTTP simuladas.
   */
  let httpMock: HttpTestingController;

  /**
   * Router utilizado por el componente.
   */
  let router: Router;

  /**
   * URL utilizada por PaisesService.obtenerPaises().
   */
  const url = 'https://api.worldbank.org/v2/country?format=json&per_page=400';

  // =====================================================
  // CONFIGURACIÓN DEL ENTORNO
  // =====================================================

  /**
   * Configuramos las dependencias necesarias
   * antes de ejecutar cada prueba.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      /**
       * Catalogo es un componente standalone.
       */
      imports: [Catalogo],

      /**
       * Proveedores del router y HTTP.
       */
      providers: [
        /**
         * Registra Router y ActivatedRoute.
         */
        provideRouter([]),

        /**
         * Registra HttpClient.
         */
        provideHttpClient(),

        /**
         * Sustituye las peticiones HTTP reales.
         */
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    /**
     * Creamos el componente.
     */
    fixture = TestBed.createComponent(Catalogo);

    /**
     * Recuperamos las dependencias.
     */
    httpMock = TestBed.inject(HttpTestingController);

    router = TestBed.inject(Router);

    /**
     * No ejecutamos detectChanges() aquí.
     *
     * La prueba iniciará la carga del catálogo
     * cuando corresponda.
     */
  });

  // =====================================================
  // LIMPIEZA
  // =====================================================

  /**
   * Verificamos que no quedan peticiones
   * HTTP pendientes al terminar la prueba.
   */
  afterEach(() => {
    httpMock.verify();
  });

  // =====================================================
  // CASO 7: NAVEGACIÓN AL DETALLE
  // =====================================================

  /**
   * CASO 7 - EJERCICIO 5.4
   *
   * Simulamos la selección de un país
   * desde el catálogo.
   *
   * Verificamos que Angular solicita
   * navegar a la ficha con el ID correcto.
   */
  it('7. navega a la ficha al seleccionar un país', () => {
    /**
     * Interceptamos Router.navigate().
     *
     * Evitamos realizar una navegación real.
     */
    const navegarSpy = spyOn(router, 'navigate').and.returnValue(Promise.resolve(true));

    /**
     * Inicializamos el componente.
     *
     * Esto ejecuta ngOnInit() y comienza
     * la petición HTTP del catálogo.
     */
    fixture.detectChanges();

    /**
     * Interceptamos la petición a World Bank API.
     */
    const peticion = httpMock.expectOne(url);

    /**
     * Simulamos una respuesta HTTP correcta
     * con un único país: España.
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
     * Actualizamos la plantilla.
     *
     * Ahora debe aparecer la tarjeta.
     */
    fixture.detectChanges();

    /**
     * Localizamos la tarjeta del país.
     *
     * El selector presupone que PaisCard
     * utiliza un elemento mat-card.
     */
    const tarjeta: HTMLElement | null =
      fixture.nativeElement.querySelector('app-pais-card mat-card');

    /**
     * Comprobamos que existe.
     */
    expect(tarjeta).not.toBeNull();

    /**
     * Simulamos el clic sobre la tarjeta.
     */
    tarjeta!.click();

    /**
     * Comprobamos que se navega a la ficha
     * utilizando el ID recibido.
     */
    expect(navegarSpy).toHaveBeenCalledOnceWith(['/catalogo', 'ESP']);
  });
});
