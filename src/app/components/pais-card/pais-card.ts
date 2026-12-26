import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { MatCardModule } from '@angular/material/card';

import { Pais } from '../../models/pais.model';

@Component({
  selector: 'app-pais-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './pais-card.html',
  styleUrl: './pais-card.scss',
  /**
   * OnPush evita comprobaciones innecesarias
   * y permite actualizar el componente cuando
   * cambian sus entradas.
   */
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaisCard {
  // Recibe obligatoriamente un objeto Pais.
  readonly pais = input.required<Pais>();
  // Permite comunicar al componente padre el ID seleccionado.
  readonly seleccionar = output<string>();

  seleccionarPais(): void {
    this.seleccionar.emit(this.pais().id);
  }
}
