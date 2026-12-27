import { ResultadoPipe } from './resultado-pipe';

/**
 * Ejercicio 5.1. Pruebas automáticas del pipe de calificaciones.
 *
 * Verificamos el límite entre aprobado y suspenso.
 *
 * La comparación debe realizarse sobre
 * la nota original, sin redondear.
 */
describe('ResultadoPipe', () => {
  let pipe: ResultadoPipe;

  /**
   * Creamos una nueva instancia antes de cada prueba.
   */
  beforeEach(() => {
    pipe = new ResultadoPipe();
  });

  /**
   * CASO 1
   *
   * Una nota de 4,99 debe considerarse suspenso.
   */
  it('1. devuelve Suspenso para 4.99', () => {
    const resultado = pipe.transform(4.99);

    expect(resultado).toBe('Suspenso');
  });

  /**
   * CASO 2
   *
   * Una nota exactamente igual a 5 debe aprobar.
   */
  it('2. devuelve Aprobado para 5.00', () => {
    const resultado = pipe.transform(5.0);

    expect(resultado).toBe('Aprobado');
  });
});
