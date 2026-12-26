import { Component } from '@angular/core';

import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

/**
 * Componente raíz de la aplicación.
 *
 * Contiene el menú común y el router-outlet.
 *
 * El menú permanece visible mientras Angular
 * cambia el contenido de las distintas páginas.
 */
@Component({
  selector: 'app-root',
  standalone: true,

  imports: [RouterOutlet, RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule],

  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  /**
   * Nombre mostrado en la cabecera.
   */
  readonly titulo = 'Taller de Geografía';
}
