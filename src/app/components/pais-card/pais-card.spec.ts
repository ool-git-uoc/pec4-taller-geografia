import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaisCard } from './pais-card';

import { Pais } from '../../models/pais.model';

/**
 * Pruebas automáticas del componente PaisCard.
 *
 * Ejercicio 5.3:
 *
 * Verificamos:
 *
 * 5. El título del país aparece en el DOM.
 * 6. Al hacer clic, se emite el ID del país.
 *
 * Estas pruebas no necesitan realizar
 * peticiones HTTP.
 */
describe('PaisCard - Ejercicio 5.3', () => {
  /**
   * Referencia al componente de prueba.
   */
  let component: PaisCard;

  /**
   * Referencia al entorno de pruebas Angular.
   */
  let fixture: ComponentFixture<PaisCard>;

  // =====================================================
  // DATOS DE PRUEBA
  // =====================================================

  /**
   * País utilizado exclusivamente en las pruebas.
   *
   * Utilizamos un ID estable para comprobar
   * que el componente emite el identificador correcto.
   */
  const paisPrueba: Pais = {
    id: 'ESP',

    codigoIso2: 'ES',

    nombre: 'España',

    capital: 'Madrid',

    region: 'Europa',

    subregion: 'Europa meridional',

    nivelIngresos: 'Ingresos altos',

    tipoPrestamo: 'No clasificado',

    latitud: 40.4167,

    longitud: -3.7033,
  };

  // =====================================================
  // CONFIGURACIÓN DEL ENTORNO
  // =====================================================

  /**
   * Se ejecuta antes de cada prueba.
   *
   * Creamos una instancia nueva de PaisCard
   * para evitar que una prueba afecte a otra.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      /**
       * PaisCard es standalone.
       *
       * Por tanto, se incorpora en imports
       * y no en declarations.
       */
      imports: [PaisCard],
    }).compileComponents();

    /**
     * Creamos el componente.
     */
    fixture = TestBed.createComponent(PaisCard);

    /**
     * Recuperamos su instancia.
     */
    component = fixture.componentInstance;

    /**
     * Proporcionamos el país mediante su input.
     *
     * PaisCard utiliza:
     *
     * readonly pais = input.required<Pais>();
     *
     * setInput es la forma adecuada de asignar
     * entradas a componentes standalone con Signals.
     */
    fixture.componentRef.setInput('pais', paisPrueba);

    /**
     * Ejecutamos la detección de cambios.
     *
     * Angular procesa el input y actualiza
     * la plantilla HTML.
     */
    fixture.detectChanges();
  });

  // =====================================================
  // CASO 5: MOSTRAR EL TÍTULO
  // =====================================================

  /**
   * Comprobamos que el nombre del país
   * aparece realmente en el DOM.
   *
   * No basta con comprobar que el componente
   * se ha creado correctamente.
   */
  it('5. muestra el título del país recibido', () => {
    /**
     * Obtenemos el elemento HTML principal
     * generado por el componente.
     */
    const elemento: HTMLElement = fixture.nativeElement;

    /**
     * Recuperamos el contenido textual
     * que aparece en la tarjeta.
     */
    const contenido = elemento.textContent ?? '';

    /**
     * Comprobamos que el nombre del país
     * está presente en el DOM.
     */
    expect(contenido).toContain('España');
  });

  // =====================================================
  // CASO 6: EMITIR EL IDENTIFICADOR
  // =====================================================

  /**
   * Simulamos la selección de la tarjeta.
   *
   * El componente debe emitir el ID del país
   * recibido mediante su input.
   */
  it('6. emite el ID al hacer clic sobre la tarjeta', () => {
    /**
     * Creamos un espía sobre el método emit()
     * del output seleccionar.
     *
     * PaisCard utiliza:
     *
     * readonly seleccionar = output<string>();
     */
    const emitirSpy = spyOn(component.seleccionar, 'emit');

    /**
     * Buscamos la tarjeta de Angular Material.
     *
     * Suponemos que pais-card.html contiene:
     *
     * <mat-card (click)="seleccionarPais()">
     */
    const tarjeta: HTMLElement | null = fixture.nativeElement.querySelector('mat-card');

    /**
     * Comprobamos que existe el elemento.
     */
    expect(tarjeta).not.toBeNull();

    /**
     * Simulamos el clic del usuario.
     */
    tarjeta!.click();

    /**
     * Ejecutamos la detección de cambios.
     */
    fixture.detectChanges();

    /**
     * Comprobamos que se ha emitido
     * el identificador del país recibido.
     */
    expect(emitirSpy).toHaveBeenCalledWith('ESP');
  });
});
