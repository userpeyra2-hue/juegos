// ============================================================
//  LISTA DE JUEGOS
//  Para añadir un juego nuevo:
//    1. Crea la carpeta juegos/<id>/ con su index.html
//       (copia la estructura de juegos/serpiente/index.html)
//       y su portada vertical (portada.svg, .png o .jpg, formato 3:4).
//    2. Copia uno de los bloques de abajo y cambia los datos.
//
//  Campos:
//    id         -> nombre de la carpeta dentro de juegos/
//    titulo     -> nombre del juego
//    categoria  -> aparece en la barra lateral (Arcade, Puzle, ...)
//    portada    -> imagen vertical de la tarjeta
//    portada_en -> (opcional) portada para cuando la página está en inglés
//    color      -> color del brillo al pasar el ratón
//    fecha      -> 'AAAA-MM-DD' (para ordenar por Recientes)
// ============================================================

const JUEGOS = [
  {
    id: 'derrape',
    titulo: 'Derrape',
    categoria: 'Carreras',
    portada: 'juegos/derrape/portada.svg',
    color: '#ff3b6b',
    fecha: '2026-12-01',
  },
  {
    id: 'pulso',
    titulo: 'Pulso Neón',
    categoria: 'Ritmo',
    portada: 'juegos/pulso/portada.svg',
    color: '#5dff8a',
    fecha: '2026-12-01',
  },
  {
    id: 'serpiente',
    titulo: 'Serpiente',
    categoria: 'Arcade',
    portada: 'juegos/serpiente/portada.svg',
    portada_en: 'juegos/serpiente/portada-en.svg',
    color: '#4dff8f',
    fecha: '2026-11-30',
  },
  {
    id: 'memoria',
    titulo: 'Memoria',
    categoria: 'Puzle',
    portada: 'juegos/memoria/portada.svg',
    portada_en: 'juegos/memoria/portada-en.svg',
    color: '#ff5bf0',
    fecha: '2026-11-29',
  },
];
