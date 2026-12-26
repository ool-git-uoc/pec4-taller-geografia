import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { MatTableModule } from '@angular/material/table';

import { Pais } from '../../models/pais.model';

/**
 * Componente reutilizable que representa una lista de países
 * mediante una tabla de Angular Material.
 *
 * Responsabilidades:
 * - Recibir la colección de países desde el componente padre.
 * - Mostrar los países en formato tabla.
 * - Comunicar el ID del país seleccionado.
 *
 * Este componente no realiza peticiones HTTP ni gestiona rutas.
 */
@Component({
  selector: 'app-pais-table',
  standalone: true,

  // Importamos el módulo necesario para utilizar mat-table.
  imports: [MatTableModule],

  templateUrl: './pais-table.html',
  styleUrl: './pais-table.scss',

  /**
   * OnPush optimiza la detección de cambios.
   *
   * Angular actualiza el componente cuando cambian sus
   * entradas, se producen eventos o cambian las señales
   * utilizadas por la plantilla.
   *
   * Para actualizar una colección, utilizaremos una nueva
   * referencia en lugar de modificar el array original.
   */
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaisTable {
  /**
   * INPUT
   *
   * Recibe del componente Catalogo la lista completa
   * de países que debemos mostrar.
   *
   * input.required<Pais[]>() indica que esta entrada
   * es obligatoria.
   *
   * Para acceder a su valor utilizamos paises().
   */
  readonly paises = input.required<Pais[]>();

  /**
   * OUTPUT
   *
   * Evento que comunica al componente padre
   * el identificador del país seleccionado.
   *
   * El tipo string corresponde al código ISO3.
   *
   * Ejemplo: "ESP", "FRA", "JPN".
   */
  readonly seleccionar = output<string>();

  /**
   * Columnas que se mostrarán en la tabla.
   *
   * Los identificadores deben coincidir con los
   * valores definidos mediante matColumnDef en el HTML.
   *
   * El orden del array determina el orden de las columnas.
   */
  readonly columnas: string[] = ['id', 'nombre', 'capital', 'region', 'accion'];

  /**
   * Comunica el ID del país seleccionado.
   *
   * Este método se ejecuta cuando el usuario
   * pulsa una fila o la selecciona con el teclado.
   *
   * No realizamos la navegación directamente.
   * Esa responsabilidad corresponde a Catalogo.
   *
   * @param id Código ISO3 del país seleccionado.
   */
  seleccionarPais(id: string): void {
    this.seleccionar.emit(id);
  }
}
