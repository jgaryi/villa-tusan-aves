# Aves de Villa Tusán · Ecosonus

## Revisar y publicar la actualización

1. Usa el repositorio existente de las aves. Descomprime el ZIP. Abre el archivo `index.html` dentro de la carpeta descomprimida. Las fotografías, el mapa y las 18 grabaciones están incluidas.
Verás el alcaraván huerequeque en la portada y la foto de la sede en «El territorio». En «Sobre nosotros», el texto de Ecosonus aparece sobre «¿Quiénes somos?». Pulsa esa pregunta para abrir o cerrar los retratos y las biografías de Jaqueline y Hendrik. Sube el archivo `contacto.js` de este paquete para actualizar el enlace de Hendrik. Si personalizaste otros contactos, incorpora esos cambios al nuevo archivo antes de subirlo.

2. Entra con tu cuenta en [jgaryi/villa-tusan-aves](https://github.com/jgaryi/villa-tusan-aves). En la pestaña **Code**, selecciona la rama **main** y la carpeta raíz.
3. Elige **Add file → Upload files**. Desde la carpeta descomprimida, arrastra todos los archivos y carpetas que están al mismo nivel que `index.html`, incluidos `audio`, `fotos`, `equipo`, `datos` y `vendor`. Asegúrate de que `index.html` aparezca en la raíz. Confirma con **Commit changes**.
4. Cuando finalice el despliegue de GitHub Pages, abre [el dashboard](https://jgaryi.github.io/villa-tusan-aves/) y actualiza la página. Abre la ficha de un ave, comprueba el crédito bajo la foto y pulsa el reproductor.
5. El archivo `actualizar.html` del ZIP sustituye la antigua herramienta pública por una página que remite a GitHub. Incluye también `editor.js` en la actualización. El sitio público no recibe cambios del inventario. Solo las cuentas autorizadas pueden guardar cambios en el repositorio publicado.

## Mantener las especies

1. Abre `campana.js` en GitHub y pulsa el lápiz. La lista `especiesPublicadas` determina qué especies se muestran. Para retirar una, borra su nombre de la lista. Para agregar una, añade su nombre científico entre comillas, separado por una coma del anterior. Los indicadores de especies confirmadas y vulnerables se calculan a partir de la lista y las fichas. Para cambiar las grabadoras, edita `equiposInstalados`. El esfuerzo acústico se guarda en `esfuerzo.segundos` (217 horas = 781200 segundos). Cambia la fecha de actualización en `fecha` con formato AAAA-MM-DD.
2. Las fichas se guardan en `catalogo.js`; las del huerequeque y el huaco están en `catalogo-adiciones.js`. Para crear una ficha, copia la estructura de otra con el nuevo nombre científico. Completa el nombre peruano, descripción, hábitat, alimentación, dónde buscarla, actividad, estado global de conservación y datos fotográficos. Usa `grupoDieta` y `ritmo` para las etiquetas. En `aves-idiomas.js` puedes incorporar sus traducciones. Para las dos fichas adicionales, las traducciones están en el mismo archivo que la ficha.
3. Sube la foto a `fotos/`. Registra en la ficha el nombre del archivo, el autor, la licencia y los enlaces correspondientes. Para un audio de referencia, sube el archivo autorizado a `audio/` y copia una entrada de `audios-publicos.js`. Usa solo un registro de categoría A comprobada en xeno-canto (campo `calidad: 5`), indica el país ISO en `pais` y conserva autor, lugar, enlace original y licencia. La guía muestra los créditos bajo la foto y el reproductor.
4. El campo `clips` de `campana.js` conserva horas documentadas por el monitoreo local. Las grabaciones de referencia se reproducen por separado. Los valores de la tabla comparativa corresponden a la evaluación inicial de 2026. Si incorporas otra campaña, conserva la fila fechada como resultado histórico y actualiza el texto del monitoreo en `index.html` e `idiomas.js`.
5. Antes de subir una edición, abre el tablero con sus carpetas y revisa la búsqueda, los idiomas, el sonido y el crédito de cada foto nueva.

## Equipo y contacto

Los retratos originales están en `equipo/jaqueline.webp` y `equipo/hendrik.webp`. La foto de la sede, en `fotos/villa-tusan.webp`, mide 291 × 222 píxeles después del recorte. La página limita su tamaño para conservar el detalle. El correo y los enlaces de LinkedIn se editan en `contacto.js`. El texto del correo prellenado se traduce en `idiomas.js`.

## Medios de referencia

Las 18 grabaciones proceden de xeno-canto y tienen categoría A. Diecisiete se grabaron en Perú y el audio del huaco común en Ecuador. Los archivos se incluyen en el formato original. Cada ficha enlaza el registro y la licencia del autor. En la guía se distinguen estas grabaciones de los audios usados para confirmar la presencia en Villa Tusan. La cartografía local incluye la atribución a OpenStreetMap.
