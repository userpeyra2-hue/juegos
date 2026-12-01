// ============================================================
//  LISTA DE JUEGOS
//  Para añadir un juego nuevo:
//    1. Crea la carpeta juegos/<id>/ con su index.html
//       (copia la estructura de juegos/serpiente/index.html).
//    2. Copia uno de los bloques de abajo y cambia los datos.
//
//  Campos:
//    id          -> nombre de la carpeta dentro de juegos/
//    titulo      -> nombre que se muestra
//    categoria   -> aparece en la barra lateral (Arcade, Puzle, ...)
//    etiquetas   -> etiquetas que se ven en la página del juego
//    emoji       -> dibujo de la portada (si no hay imagen)
//    colores     -> degradado de la portada [arriba, abajo]
//    portada     -> (opcional) imagen, ej: 'juegos/serpiente/portada.png'
//    controles   -> 'teclado', 'raton', 'tactil', 'mando'
//    fecha       -> fecha 'AAAA-MM-DD' (para ordenar por Recientes)
// ============================================================

const JUEGOS = [
  {
    id: 'serpiente',
    titulo: 'Serpiente',
    categoria: 'Arcade',
    etiquetas: ['Arcade', 'Clásico'],
    emoji: '🐍',
    colores: ['#22a35a', '#0b3320'],
    descripcion: 'Come manzanas para crecer sin chocar contra las paredes ni contra tu propia cola. ¿Hasta dónde llegarás?',
    controles: ['teclado', 'tactil'],
    fecha: '2026-11-30',
  },
  {
    id: 'memoria',
    titulo: 'Memoria',
    categoria: 'Puzle',
    etiquetas: ['Puzle', 'Cartas'],
    emoji: '🧠',
    colores: ['#a04be0', '#2a1240'],
    descripcion: 'Da la vuelta a las cartas de dos en dos y encuentra todas las parejas de frutas en el menor número de intentos.',
    controles: ['raton', 'tactil'],
    fecha: '2026-11-29',
  },
];
