import { TestBed } from '@angular/core/testing';

import { EstadisticasService } from './estadisticas.service';

import { Nota } from '../models/nota.model';

/**
 * Pruebas automáticas del cálculo estadístico.
 *
 * Ejercicio 5.5: Contiene los casos 9 y 10.
 *
 * No depende de HttpClient ni de la API externa.
 */
describe('EstadisticasService - Ejercicio 5.5', () => {
  let service: EstadisticasService;

  /**
   * Configuramos el servicio antes de cada prueba.
   */
  beforeEach(() => {
    TestBed.configureTestingModule({});

    service = TestBed.inject(EstadisticasService);
  });

  /**
   * CASO 9
   *
   * Comprueba los cuatro indicadores
   * utilizando las notas 4, 5 y 9.
   */
  it('9. calcula correctamente el resumen de tres notas', () => {
    const notas: Nota[] = [
      {
        idAlumno: 1,
        grupo: 'A',
        notaFinal: 4,
        faltasAsistencia: 0,
      },
      {
        idAlumno: 2,
        grupo: 'B',
        notaFinal: 5,
        faltasAsistencia: 1,
      },
      {
        idAlumno: 3,
        grupo: 'C',
        notaFinal: 9,
        faltasAsistencia: 0,
      },
    ];

    const resultado = service.calcularResumen(notas);

    expect(resultado.totalEstudiantes).toBe(3);
    expect(resultado.aprobados).toBe(2);
    expect(resultado.suspensos).toBe(1);
    expect(resultado.notaMedia).toBe(6);
  });

  /**
   * CASO 10
   *
   * Comprueba el comportamiento
   * cuando no existen estudiantes.
   */
  it('10. trata correctamente una colección vacía', () => {
    const resultado = service.calcularResumen([]);

    expect(resultado.totalEstudiantes).toBe(0);
    expect(resultado.aprobados).toBe(0);
    expect(resultado.suspensos).toBe(0);
    expect(resultado.notaMedia).toBeNull();
  });
});
