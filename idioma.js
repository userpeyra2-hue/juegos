// Idioma de toda la página (portal y juegos). Se guarda en el navegador y lo
// comparten todos los juegos. Para traducir un texto: t('Texto en español').
// Para añadir un idioma: agrégalo a IDIOMAS y crea su diccionario en TEXTOS.
(function () {
  const CLAVE = 'misjuegos.idioma';
  const IDIOMAS = { es: 'Español', en: 'English' };

  let idioma;
  try { idioma = localStorage.getItem(CLAVE); } catch (e) { /* sin acceso */ }
  if (!IDIOMAS[idioma]) idioma = (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
  document.documentElement.lang = idioma;

  const TEXTOS = {
    en: {
      // Portal
      'Buscar juegos…': 'Search games…', 'Buscar': 'Search', 'Recientes': 'Newest', 'A–Z': 'A–Z',
      'Últimos jugados': 'Recently played', 'Aquí verás los juegos que abras.': "Games you open will show up here.",
      'Categorías': 'Categories', 'Todos': 'All', 'Pulsa ♡ en un juego para guardarlo aquí.': 'Tap ♡ on a game to save it here.',
      'No se encontraron juegos.': 'No games found.', 'Más juegos': 'More games', '▶ JUGAR': '▶ PLAY',
      'Volver': 'Back', 'Favorito': 'Favorite', 'Pantalla completa': 'Fullscreen', 'Idioma': 'Language',
      'Mis Juegos': 'My Games',
      // Categorías y juegos
      'Arcade': 'Arcade', 'Puzle': 'Puzzle', 'Ritmo': 'Rhythm', 'Carreras': 'Racing',
      'Serpiente': 'Snake', 'Memoria': 'Memory',
      // Serpiente
      'Puntos': 'Score', 'Récord': 'Best', 'Jugar': 'Play', 'Reiniciar': 'Restart', 'Jugar otra vez': 'Play again',
      '¡Fin del juego!': 'Game over!', 'Pulsa "Jugar" para empezar': 'Press "Play" to start', 'Pausa': 'Paused',
      'Flechas o WASD para moverte': 'Arrow keys or WASD to move',
      // Memoria
      'Intentos': 'Tries', 'Parejas': 'Pairs', 'Nueva partida': 'New game',
      '🎉 ¡Ganaste en {n} intentos!': '🎉 You won in {n} tries!',
    },
  };

  /** Traduce un texto escrito en español. Admite {variables}: t('Hola {n}', { n: 3 }). */
  function t(texto, vars) {
    let s = (TEXTOS[idioma] && TEXTOS[idioma][texto]) || texto;
    if (vars) for (const k in vars) s = s.split('{' + k + '}').join(vars[k]);
    return s;
  }

  function setIdioma(nuevo) {
    if (!IDIOMAS[nuevo] || nuevo === idioma) return;
    try { localStorage.setItem(CLAVE, nuevo); } catch (e) { /* sin acceso */ }
    location.reload();
  }

  /** Traduce los elementos con data-t="Texto" (y data-t-attr="placeholder" para atributos). */
  function traducirPagina(raiz) {
    (raiz || document).querySelectorAll('[data-t]').forEach(el => {
      const attr = el.dataset.tAttr;
      if (attr) el.setAttribute(attr, t(el.dataset.t));
      else el.textContent = t(el.dataset.t);
    });
  }

  window.IDIOMA = idioma;
  window.IDIOMAS = IDIOMAS;
  window.t = t;
  window.setIdioma = setIdioma;
  window.traducirPagina = traducirPagina;
  document.addEventListener('DOMContentLoaded', () => traducirPagina());
})();
