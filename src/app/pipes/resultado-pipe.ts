import { Pipe, PipeTransform } from '@angular/core';

/**
 * Pipe que determina el resultado académico.
 *
 * Criterio:
 *
 * nota >= 5 -> Aprobado
 * nota < 5  -> Suspenso
 *
 * La comparación utiliza el valor original.
 *
 * No se redondea la nota.
 */
@Pipe({
  name: 'resultado',
  standalone: true,
  pure: true,
})
export class ResultadoPipe implements PipeTransform {
  /**
   * Transforma una nota numérica
   * en su resultado académico.
   *
   * Ejemplos:
   *
   * 4.99 -> Suspenso
   * 5.00 -> Aprobado
   * 7.25 -> Aprobado
   */
  transform(nota: number): string {
    return nota >= 5 ? 'Aprobado' : 'Suspenso';
  }
}
