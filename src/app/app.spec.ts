import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideRouter } from '@angular/router';

import { App } from './app';

/**
 * Pruebas del componente principal.
 *
 * Comprobamos que se crea correctamente
 * y que muestra el menú de navegación.
 */
describe('App', () => {
  let fixture: ComponentFixture<App>;
  let component: App;

  /**
   * Configuramos el entorno de pruebas.
   */
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],

      /**
       * Registramos los servicios del router.
       */
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(App);

    component = fixture.componentInstance;

    fixture.detectChanges();
  });

  /**
   * PRUEBA 1
   *
   * Comprobamos que Angular puede crear
   * el componente principal.
   */
  it('debe crear la aplicación', () => {
    expect(component).toBeTruthy();
  });

  /**
   * PRUEBA 2
   *
   * Comprobamos que aparecen las tres
   * opciones del menú principal.
   */
  it('debe mostrar el menú de navegación', () => {
    const contenido = fixture.nativeElement.textContent;

    expect(contenido).toContain('Catálogo');

    expect(contenido).toContain('Resultados');

    expect(contenido).toContain('Estadísticas');
  });
});
