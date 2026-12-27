# PEC4. Taller de Geografía

## Aplicación publicada

- **URL de la PWA:** https://ool-git-uoc.github.io/pec4-taller-geografia/
- **Tema del taller:** Taller de geografía que permite consultar un catálogo
  de países, visualizar sus fichas y consultar las calificaciones y estadísticas
  de los estudiantes.
- **API pública:** World Bank API v2.
- **URL de la API:** https://api.worldbank.org/v2/country?format=json&per_page=400

La aplicación está desarrollada con Angular y utiliza una API pública para obtener información de los países.

## Entorno

- **Node.js:** 24.21.0
- **Angular:** 22.3.4 (Angular CLI 22.3.2)
- **Gestor de paquetes:** npm 11.12.1
- **Sistema de desarrollo:** Windows x64
- **Pruebas:** Jasmine + Karma 6.4.4, ejecutadas en Chrome 159.0.0.0 (Windows 10, según la salida de Karma).

## Cómo ejecutar el proyecto

Desde la carpeta que contiene `package.json`:

| Paso                               | Comando                                                                           |
| ---------------------------------- | --------------------------------------------------------------------------------- |
| Instalar las dependencias          | `npm ci`                                                                          |
| Arrancar la aplicación en local    | `npm start`                                                                       |
| Compilar para producción           | `npm run build -- --configuration production`                                     |
| Compilar para GitHub Pages         | `npm run build -- --configuration production --base-href /pec4-taller-geografia/` |
| Ejecutar las pruebas con cobertura | `npm test -- --watch=false --code-coverage`                                       |

## Resultado de las pruebas

Las pruebas automáticas se han desarrollado utilizando Jasmine y Karma. Se han preparado los diez casos funcionales exigidos en el ejercicio 5.

Comando utilizado: `ng test --watch=false --code-coverage`.

Salida real de la ejecución, facilitada desde la terminal:

```text
Chrome 159.0.0.0 (Windows 10): Executed 17 of 17 SUCCESS (0.397 secs / 0.351 secs)
TOTAL: 17 SUCCESS
Pruebas ejecutadas: 17
Pruebas superadas: 17
Pruebas fallidas: 0

=============================== Coverage summary ===============================
Statements   : 62.62% ( 124/198 )
Branches     : 43.13% ( 22/51 )
Functions    : 44.82% ( 26/58 )
Lines        : 62.29% ( 114/183 )
================================================================================
```

Se han preparado los diez casos funcionales del ejercicio 5:

1. El pipe devuelve "Suspenso" para una nota de 4,99.
2. El pipe devuelve "Aprobado" para una nota de 5,00.
3. El servicio HTTP realiza una petición GET y transforma correctamente los datos.
4. El servicio HTTP comunica un error 500 sin confundirlo con una lista vacía.
5. La tarjeta muestra el título del país recibido.
6. La tarjeta emite el identificador del país al hacer clic.
7. El catálogo navega a la ficha del país seleccionado.
8. El botón "Volver al catálogo" navega a la ruta correspondiente.
9. El servicio de estadísticas calcula correctamente el resumen con las notas 4, 5 y 9.
10. El servicio de estadísticas trata correctamente una colección vacía.

La ejecución mostrada contiene 17 pruebas en total, incluidas pruebas adicionales.

## Funcionamiento sin conexión

La aplicación utiliza Angular Service Worker en producción.
La estrategia descrita corresponde a la configuración `ngsw-config.json`.

| Recurso                   | Qué se guarda en caché y por qué                                                                                                                                                                                                                                                        |
| ------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Archivos de la aplicación | Grupo `app`, `installMode: prefetch`: documento HTML, manifest, JavaScript y CSS necesarios para iniciar la aplicación sin red.                                                                                                                                                         |
| Fichero `notas_pec4.csv`  | Grupo `csv`, `installMode: prefetch`: se almacena anticipadamente para que Resultados y Estadísticas puedan leer todas las notas sin conexión.                                                                                                                                          |
| Respuestas de la API      | Grupo `world-bank-api`, `strategy: freshness`, `maxSize: 500`, `maxAge: 7d`, `timeout: 5s`: prioriza datos actualizados y recurre a respuestas previamente almacenadas si la red no está disponible o no responde a tiempo. Solo se pueden recuperar las respuestas que sigan en caché. |
| Imágenes e iconos locales | Grupo `assets`, `installMode: lazy`, `updateMode: prefetch`: almacena los recursos al solicitarse. Los iconos que deban estar siempre disponibles deben haberse solicitado o incluirse en `prefetch`.                                                                                   |

**Ficha utilizada para la prueba** — España (`ESP`)

1. **Con conexión:** abrir la aplicación publicada: https://ool-git-uoc.github.io/pec4-taller-geografia/

Realizar las siguientes operaciones:

1. Abrir las herramientas de desarrollo de Chrome.
2. Acceder a `Application > Service Workers`.
3. Comprobar que el Service Worker está registrado y activo.
4. Recargar la aplicación con conexión.
5. Acceder al apartado Catálogo.
6. Comprobar que aparece el listado de países.
7. Seleccionar España.
8. Abrir la ficha correspondiente al identificador `ESP`.
9. Pulsar el botón Mostrar detalles.
10. Comprobar que aparecen los datos adicionales del país.
11. Volver al catálogo.
12. Acceder al apartado Resultados.
13. Comprobar que se muestran las calificaciones.
14. Desplazarse hasta el estudiante con ID 1000.
15. Acceder al apartado Estadísticas.
16. Comprobar que aparece el resumen de calificaciones.
17. Desplazarse para visualizar los dos gráficos.

Estas operaciones permiten solicitar los recursos necesarios para su posterior consulta sin conexión.

2. **Sin conexión:** En las herramientas de desarrollo de Chrome:

   1. Abrir la pestaña `Network`.
   2. Seleccionar la opción `Offline`.
   3. Comprobar que no está activada la opción `Bypass for network` del Service Worker.
   4. Recargar normalmente la aplicación.

No debe utilizarse una recarga que omita el Service Worker.

3. **Resultados y limitaciones tras la prueba real:**
   Repetir las siguientes operaciones:

   1. Abrir el catálogo.
   2. Comprobar que se muestra el listado de países.
   3. Seleccionar España (`ESP`).
   4. Consultar su ficha y mostrar los detalles.
   5. Volver al catálogo.
   6. Abrir Resultados.
   7. Recorrer las calificaciones hasta el ID 1000.
   8. Abrir Estadísticas.
   9. Consultar el resumen.
   10. Desplazarse hasta visualizar los dos gráficos.

3.1. Datos que deben estar disponibles

Si los recursos se han almacenado correctamente, deben poder consultarse:

- El catálogo de países previamente solicitado.
- La ficha de España (`ESP`).
- Los datos adicionales de la ficha.
- Las 1.000 calificaciones del fichero CSV.
- El resumen estadístico.
- El gráfico de distribución por grupos.
- El gráfico de aprobados y suspensos.

3.2. Limitaciones

Las respuestas de la API que no se hayan consultado previamente pueden no estar disponibles sin conexión. Por ejemplo, países que no sean el consultado en la prueba inicial (`ESP`)

Si se intenta acceder a un recurso que no está almacenado, la aplicación informaa de que no puede recuperar los datos.

Los recursos externos, como las fuentes descargadas desde Google Fonts, pueden no estar disponibles si no se han almacenado previamente.
