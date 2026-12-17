# El mundo de Renata — v0.2

Un taller de personajes 2D, con ilustraciones vectoriales originales generadas por código. No necesita Internet ni instalar dependencias.

## Jugar
1. Extraer el archivo ZIP completo.
2. Abrir `index.html` con Chrome, Firefox, Edge o Safari.
3. Elegir el tipo de personaje, personalizar cara y cuerpo, vestirlo y elegir un fondo.
4. Guardar en el álbum o descargar la imagen en PNG.

El álbum se almacena en el navegador de ese dispositivo (localStorage). Algunos navegadores limitan el almacenamiento en páginas abiertas como archivo local. Si ocurre, el juego funciona igualmente y se puede descargar cada imagen. No se sincroniza entre dispositivos.

## Publicar en GitHub Pages
Crear un repositorio, subir el contenido de esta carpeta a la raíz (conservar las subcarpetas css y js) y activar Settings → Pages → Deploy from a branch → main → / (root). El juego usa rutas relativas, así que también funciona en una subcarpeta de un sitio.

## Ampliar el juego
- `js/catalog.js`: nombres de las opciones, colores y personaje inicial.
- `js/draw.js`: dibujos vectoriales y orden de superposición de piezas; las prendas comparten coordenadas.
- `js/game.js`: interfaz, manejo de estado, azar, deshacer, álbum y exportación.
- `css/style.css`: diseño adaptable a computadora y celular.
- `index.html`: estructura de la interfaz.

Para agregar una prenda se añade un nombre al catálogo y la rama correspondiente de la función de dibujo. La miniatura se genera automáticamente a partir del mismo dibujo.

Esta versión es un prototipo: utiliza animales antropomorfos, con cabeza y detalles de especie propios pero con una estructura corporal común. Todavía no incorpora música, efectos sonoros, animaciones de juego ni una PWA instalable.

## Novedades v0.2
- Ropa → Disfraces: diez conjuntos completos intercambiables, con casco o tocado a juego. Al elegir una prenda individual se vuelve al guardarropas normal. El color principal de cada disfraz se puede personalizar.
- Vestidos, pantalones y sombreros adicionales.
- Accesorios → Guantes y Joyas → Aritos, Pulseras, Collares y Anillos (combinables).
- Se mantiene el formato de almacenamiento del álbum original, con nuevos campos opcionales. Los navegadores pueden aislar localStorage entre distintas rutas de archivo.
