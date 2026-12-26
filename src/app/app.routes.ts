import { Routes } from '@angular/router';

/**
 * Configuración de rutas de la aplicación.
 *
 * Utilizamos loadComponent para cargar los
 * componentes standalone bajo demanda.
 */
export const routes: Routes = [
  /**
   * Ruta inicial.
   *
   * Al acceder a la raíz de la aplicación,
   * redirigimos al catálogo.
   */
  {
    path: '',
    redirectTo: 'catalogo',
    pathMatch: 'full',
  },

  /**
   * Listado de países.
   *
   * URL: /catalogo
   */
  {
    path: 'catalogo',
    loadComponent: () => import('./pages/catalogo/catalogo').then((m) => m.Catalogo),
  },

  /**
   * Ficha individual de un país.
   *
   * :id representa un parámetro dinámico.
   *
   * Ejemplos:
   *
   * /catalogo/ESP
   * /catalogo/FRA
   * /catalogo/JPN
   *
   * PaisDetalle recuperará este valor
   * mediante ActivatedRoute.
   */
  {
    path: 'catalogo/:id',
    loadComponent: () => import('./pages/pais-detalle/pais-detalle').then((m) => m.PaisDetalle),
  },

  /**
   * Resultados académicos.
   */
  {
    path: 'resultados',
    loadComponent: () => import('./pages/resultados/resultados').then((m) => m.Resultados),
  },

  /**
   * Estadísticas.
   *
   * Implementaremos su contenido completo
   * en el ejercicio 3.
   */
  {
    path: 'estadisticas',
    loadComponent: () => import('./pages/estadisticas/estadisticas').then((m) => m.Estadisticas),
  },

  /**
   * Ruta comodín.
   *
   * Si la URL no coincide con ninguna ruta,
   * redirigimos al catálogo.
   *
   * Debe estar siempre al final.
   */
  {
    path: '**',
    redirectTo: 'catalogo',
  },
];
