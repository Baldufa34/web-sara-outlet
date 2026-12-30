# La Sara Outlet Boutique

Web de presentación de la boutique de moda de Sant Pol de Mar. Página estática en catalán, castellano e inglés, con colecciones, marcas, contacto, horario y ubicación.

## Uso

La versión compilada se encuentra en `index.html` y `assets/`. Para probarla, sirve la raíz del repositorio con un servidor HTTP estático. No necesita base de datos ni servicios de pago.

## Desarrollo

`npm ci` y `npm run build` regeneran la página y los archivos de JavaScript y CSS en `assets/`. La compilación también genera `public/` con los archivos listos para desplegar.

## Vercel

La configuración de `vercel.json` ejecuta `npm run build` y publica `public/`. No es necesario configurar manualmente el directorio de salida.

## Imágenes y datos

- Logotipo original: [web de La Sara Outlet](https://lasaraoutletboutique.wordpress.com/).
- Fotografía del bañador y monedero: [Ayuntamiento de Sant Pol de Mar](https://www.santpol.cat/document.php?id=53800).
- Portada: fotografía de la fachada real aportada por el usuario, con retoque mediante IA de luz, contraste y perspectiva.
- La imagen editorial de prendas es una imagen de inspiración generada por IA, no una fotografía de los productos ni del establecimiento.
- Información de contacto contrastada con la web original y el directorio municipal. El horario puede variar.

La web no modifica ni sustituye automáticamente la página actual del negocio.

