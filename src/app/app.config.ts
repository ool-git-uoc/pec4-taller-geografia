import { provideHttpClient } from '@angular/common/http';
import { ApplicationConfig, LOCALE_ID, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';

import { registerLocaleData } from '@angular/common';

import localeEs from '@angular/common/locales/es';
import { provideServiceWorker } from '@angular/service-worker';

/**
 * Registramos la configuración regional española.
 *
 * Permite mostrar:
 *
 * 4.99 -> 4,99
 * 5.00 -> 5,00
 */
registerLocaleData(localeEs);

/**
 * Configuración global de la aplicación.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    /**
     * Habilita la navegación entre páginas.
     */
    provideRouter(routes),

    /**
     * Habilita HttpClient para consultar
     * World Bank API y leer el CSV.
     */
    provideHttpClient(),

    /**
     * Configura el idioma español para
     * el formato de números y fechas.
     */
    {
      provide: LOCALE_ID,
      useValue: 'es',
    },
    provideServiceWorker('ngsw-worker.js', {
      enabled: !isDevMode(),
      registrationStrategy: 'registerWhenStable:30000',
    }),
  ],
};
