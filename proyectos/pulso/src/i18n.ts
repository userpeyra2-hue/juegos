// Idiomas. El idioma se guarda en localStorage ('misjuegos.idioma') y lo comparten
// el portal y todos los juegos de la página. Los textos se escriben en español en el
// código; si el idioma es otro, una capa de traducción los cambia al mostrarse.

export type Lang = 'es' | 'en';
export const LANGS: Record<Lang, string> = { es: 'Español', en: 'English' };
const KEY = 'misjuegos.idioma';

function detect(): Lang {
  try {
    const v = localStorage.getItem(KEY);
    if (v === 'es' || v === 'en') return v;
  } catch { /* sin acceso */ }
  return (navigator.language || 'es').toLowerCase().startsWith('es') ? 'es' : 'en';
}

export const lang: Lang = detect();

export function setLang(l: Lang) {
  localStorage.setItem(KEY, l);
  location.reload();
}

const EN: Record<string, string> = {
  // Menú
  '▶ JUGAR': '▶ PLAY', '◆ Íconos': '◆ Icons', '⚙ Opciones': '⚙ Options', 'ritmo · salto · luz': 'rhythm · jump · light',
  // Niveles
  'Niveles': 'Levels', 'Oficiales': 'Official', 'Mis niveles': 'My levels',
  'Fácil': 'Easy', 'Difícil': 'Hard', 'Más difícil': 'Harder', 'Insano': 'Insane',
  'Práctica': 'Practice', '▶ Jugar': '▶ Play', 'Abrir una copia en el editor': 'Open a copy in the editor',
  '+ Nuevo nivel': '+ New level', '⇪ Importar .json': '⇪ Import .json',
  'Todavía no tienes niveles. Crea uno con el editor.': "You don't have any levels yet. Make one in the editor.",
  'VERIFICADO': 'VERIFIED', 'SIN VERIFICAR': 'NOT VERIFIED', '¿Borrar este nivel?': 'Delete this level?',
  'No se puede deshacer.': 'This cannot be undone.', 'Borrar': 'Delete', 'Cancelar': 'Cancel', 'Nivel importado.': 'Level imported.',
  'Salta los pinchos al ritmo. Mantén presionado para saltar seguido.': 'Jump the spikes to the beat. Hold to keep jumping.',
  'Orbes: haz clic al tocarlos. Pads: te lanzan solos.': 'Orbs: click when you touch them. Pads launch you on their own.',
  'Mantén para subir con la nave, suelta para bajar.': 'Hold to fly the ship up, release to go down.',
  'Los portales amarillos te ponen cabeza abajo.': 'Yellow portals turn you upside down.',
  'Cada clic invierte la gravedad de la bola.': "Each click flips the ball's gravity.",
  'Los portales de flechas cambian tu velocidad.': 'Arrow portals change your speed.',
  'Cada clic da un pequeño impulso hacia arriba.': 'Each click gives you a small boost upward.',
  'Hazte pequeño y mira el mundo al revés.': 'Shrink down and see the world mirrored.',
  'La onda sube y baja en diagonal. ¡Sin inercia!': 'The wave moves diagonally up and down. No inertia!',
  'Cuanto más mantienes, más alto salta el robot.': 'The longer you hold, the higher the robot jumps.',
  'Todos los modos, uno tras otro, a velocidad rápida.': 'Every mode, one after another, at fast speed.',
  'El desafío final: todos los modos a velocidad extrema.': 'The final challenge: every mode at extreme speed.',
  'Lenta 0.8x': 'Slow 0.8x', 'Rápida 1.25x': 'Fast 1.25x', 'Muy rápida 1.6x': 'Very fast 1.6x', 'Extrema 2x': 'Extreme 2x',
  // Partida
  '¡Práctica completada!': 'Practice complete!', '¡Nivel completado!': 'Level complete!', 'intentos': 'attempts',
  'monedas': 'coins', 'intentos totales': 'total attempts', '↻ Otra vez': '↻ Again', 'Salir': 'Exit', 'Pausa': 'Pause',
  '▶ Seguir': '▶ Resume', '↻ Reiniciar': '↻ Restart', 'Salir de práctica': 'Leave practice', 'Modo práctica': 'Practice mode',
  'Intento': 'Attempt', 'MODO PRÁCTICA': 'PRACTICE MODE', 'poner checkpoint': 'place checkpoint', 'borrar': 'remove',
  // Opciones
  'Opciones': 'Options', 'Sonido': 'Sound', 'Volumen de la música': 'Music volume', 'Volumen de efectos': 'Effects volume',
  'Offset de audio': 'Audio offset', 'Si sientes que la música va adelantada o atrasada respecto al juego.': 'If the music feels ahead of or behind the game.',
  'Pantalla': 'Display', 'Mostrar hitboxes': 'Show hitboxes', 'Mostrar FPS': 'Show FPS', 'Nombre de jugador': 'Player name',
  'Idioma': 'Language', 'Controles': 'Controls', 'Saltar': 'Jump', 'Saltar (2)': 'Jump (2)', 'Saltar (3)': 'Jump (3)',
  'Poner checkpoint': 'Place checkpoint', 'Borrar checkpoint': 'Remove checkpoint', 'Reiniciar (en pausa)': 'Restart (while paused)',
  'Clic / toque para saltar': 'Click / tap to jump', 'Haz clic en un botón y pulsa la tecla nueva. Supr la quita, Esc cancela.': 'Click a button and press the new key. Delete clears it, Esc cancels.',
  'Pulsa una tecla…': 'Press a key…', 'Restablecer controles': 'Reset controls', 'Tiene que quedar al menos una forma de saltar.': 'There must be at least one way to jump.',
  'Espacio': 'Space', 'clic': 'click', 'Pausar': 'Pause', 'para saltar': 'to jump', 'para pausar': 'to pause', 'Esa tecla ya se usaba para otra acción; se cambió.': 'That key was used for another action; it was moved.',
  // Íconos
  'Íconos': 'Icons', 'Cubo': 'Cube', 'Nave': 'Ship', 'Bola': 'Ball', 'OVNI': 'UFO', 'Onda': 'Wave',
  'Color principal': 'Main color', 'Color secundario': 'Secondary color',
  'Liso': 'Plain', 'Núcleo': 'Core', 'Cruz': 'Cross', 'Ojo': 'Eyes', 'Rombo': 'Diamond', 'Rayas': 'Stripes', 'Puntos': 'Dots', 'Flecha': 'Arrow',
  // Editor
  '✚ Colocar': '✚ Place', '⬚ Selec.': '⬚ Select', '⌫ Borrar': '⌫ Erase', '▶ Probar': '▶ Test', '✔ Verificar': '✔ Verify',
  'Colocar (1)': 'Place (1)', 'Seleccionar (2)': 'Select (2)', 'Borrar (3)': 'Erase (3)', 'Deshacer (Ctrl+Z)': 'Undo (Ctrl+Z)',
  'Rehacer (Ctrl+Y)': 'Redo (Ctrl+Y)', 'Rotar (R)': 'Rotate (R)', 'Espejar (F)': 'Mirror (F)', 'Duplicar (Ctrl+D)': 'Duplicate (Ctrl+D)',
  'Borrar selección (Supr)': 'Delete selection (Del)', 'Probar (desde la línea de inicio si hay)': 'Test (from the start line if there is one)',
  'Completar en modo normal para publicar': 'Complete it in normal mode to publish', 'Configuración del nivel': 'Level settings',
  'Guardar (Ctrl+S)': 'Save (Ctrl+S)', 'Exportar .json': 'Export .json', 'Importar .json': 'Import .json',
  'Bloques': 'Blocks', 'Pinchos': 'Spikes', 'Sierras': 'Saws', 'Plataformas': 'Platforms', 'Portales': 'Portals', 'Orbes': 'Orbs',
  'Decoración': 'Decoration', 'Especiales': 'Special',
  'Bloque': 'Block', 'Bloque rejilla': 'Grid block', 'Bloque brillo': 'Glow block', 'Losa': 'Slab', 'Plataforma fina': 'Thin platform',
  'Pincho': 'Spike', 'Pincho chico': 'Small spike', 'Pinchos de suelo': 'Floor spikes', 'Sierra': 'Saw', 'Sierra chica': 'Small saw',
  'Orbe amarillo': 'Yellow orb', 'Orbe rosa': 'Pink orb', 'Orbe azul': 'Blue orb', 'Orbe verde': 'Green orb',
  'Pad amarillo': 'Yellow pad', 'Pad rosa': 'Pink pad', 'Pad azul': 'Blue pad', 'Gravedad invertida': 'Flipped gravity',
  'Gravedad normal': 'Normal gravity', 'Tamaño normal': 'Normal size', 'Espejo': 'Mirror', 'Sin espejo': 'No mirror',
  'Círculo': 'Circle', 'Anillo': 'Ring', 'Barra': 'Bar', 'Trigger de color': 'Color trigger', 'Moneda secreta': 'Secret coin',
  'Línea de inicio': 'Start line', 'Modo Cubo': 'Cube mode', 'Modo Nave': 'Ship mode', 'Modo Bola': 'Ball mode', 'Modo OVNI': 'UFO mode',
  'Modo Onda': 'Wave mode', 'Modo Robot': 'Robot mode', 'Vel. lenta': 'Slow speed', 'Vel. normal': 'Normal speed',
  'Vel. rápida': 'Fast speed', 'Vel. muy rápida': 'Very fast speed', 'Vel. extrema': 'Extreme speed',
  'Cambia': 'Changes', 'Fondo': 'Background', 'Suelo': 'Ground', 'Moneda número': 'Coin number', 'Modo': 'Mode',
  'Velocidad': 'Speed', 'Gravedad': 'Gravity', 'Invertida': 'Flipped',
  'Flechas: mover (Shift = ½ bloque) · R: rotar · F: espejar · Ctrl+D: duplicar · Supr: borrar': 'Arrows: move (Shift = ½ block) · R: rotate · F: mirror · Ctrl+D: duplicate · Del: delete',
  'Nombre': 'Name', 'Autor': 'Author', 'Música': 'Music', 'Archivo propio (assets/music)…': 'Own file (assets/music)…',
  'Archivo de música (si elegiste "archivo propio")': 'Music file (if you chose "own file")', 'Velocidad inicial': 'Starting speed',
  'Modo inicial': 'Starting mode', 'Color de fondo': 'Background color', 'Color del suelo': 'Ground color', 'Descripción': 'Description',
  'Guardar': 'Save', 'El nivel cambió: hay que verificarlo de nuevo para publicarlo.': 'The level changed: verify it again to publish it.',
  'Máximo 3 monedas por nivel.': 'Max 3 coins per level.', 'Guardado en este navegador.': 'Saved in this browser.',
  'Verificación: completa el nivel de principio a fin, sin checkpoints.': 'Verification: complete the level from start to finish, without checkpoints.',
  '✔ Nivel verificado: ya se puede publicar y usar online.': '✔ Level verified: it can now be published and used online.',
  // Online
  'Tu nombre': 'Your name', 'Unirse a una sala': 'Join a room', 'Escribe el código que te pasó tu amigo.': 'Enter the code your friend gave you.',
  'CÓDIGO': 'CODE', 'Entrar': 'Join', 'Crear una sala': 'Create a room', 'Nombre de la sala': 'Room name', 'Nivel': 'Level',
  'Opciones de la sala': 'Room options', '+ Crear sala y obtener código': '+ Create room and get code',
  'Si uno muere, mueren todos y reinician juntos': 'If one dies, everyone dies and restarts together', 'Inicio sincronizado': 'Synced start',
  'Cuenta regresiva 3-2-1 para todos': '3-2-1 countdown for everyone', 'Permitir modo práctica': 'Allow practice mode',
  'Modo carrera': 'Race mode', 'Desactivado': 'Off', 'Gana el primero en terminar': 'First to finish wins',
  'Gana el que llegue más lejos': 'Furthest wins', 'Intentos (carrera "más lejos")': 'Attempts ("furthest" race)',
  'Máximo de jugadores': 'Max players', 'Contraseña': 'Password', 'Vacía = sin contraseña': 'Empty = no password',
  'Mostrar nombres': 'Show names', 'Mostrar íconos de los demás': "Show others' icons", 'Opacidad de los fantasmas': 'Ghost opacity',
  'Mis niveles verificados': 'My verified levels', '(verifica un nivel en el editor)': '(verify a level in the editor)',
  'Esta sala tiene contraseña': 'This room has a password', 'Conectando con la sala…': 'Connecting to the room…',
  'Creando sala…': 'Creating room…', 'El código tiene 6 letras.': 'The code has 6 letters.',
  'CÓDIGO DE LA SALA': 'ROOM CODE', 'clic para copiar': 'click to copy', 'Copiar el código': 'Copy the code', 'Jugadores': 'Players',
  'Escribe un mensaje…': 'Write a message…', 'Enviar': 'Send', 'Opciones de la sala (las cambia el host)': 'Room options (the host changes them)',
  'Cargando nivel…': 'Loading level…', 'Cambiar nivel': 'Change level', '▶ Empezar partida': '▶ Start match',
  '↻ Volver a empezar': '↻ Start over', 'Partida en curso…': 'Match in progress…',
  'Esperando a que el host empiece la partida.': 'Waiting for the host to start the match.', 'Echar': 'Kick',
  'Te quedaste sin intentos. Esperando a los demás…': "You're out of attempts. Waiting for the others…",
  'Al salir, todos vuelven a la sala.': 'When you leave, everyone goes back to the room.',
  'Mensaje (Enter para enviar, Esc para cancelar)': 'Message (Enter to send, Esc to cancel)',
  'Contraseña incorrecta.': 'Wrong password.', 'La sala está llena.': 'The room is full.', 'El host te echó de la sala.': 'The host kicked you out.',
  'No se pudo crear la sala. Inténtalo de nuevo.': "Couldn't create the room. Try again.",
  'No se pudo conectar con el host. Revisa el código o inténtalo de nuevo.': "Couldn't connect to the host. Check the code or try again.",
  'El host rechazó la conexión.': 'The host refused the connection.', 'El host cerró la sala o se perdió la conexión.': 'The host closed the room or the connection was lost.',
  'No existe una sala con ese código (o el host la cerró).': "There's no room with that code (or the host closed it).",
  'No se pudo conectar al servicio online. Revisa tu conexión a internet.': "Couldn't connect to the online service. Check your internet connection.",
  'Este navegador no permite jugar online.': "This browser doesn't support online play.",
  'fue el primero en terminar': 'was the first to finish',
};

const SPEED: Record<string, string> = { 'Lenta 0.8x': 'Slow 0.8x', 'Normal 1x': 'Normal 1x', 'Rápida 1.25x': 'Fast 1.25x', 'Muy rápida 1.6x': 'Very fast 1.6x', 'Extrema 2x': 'Extreme 2x' };
const w = (s: string) => EN[s] ?? SPEED[s] ?? s;

type Rule = [RegExp, (m: RegExpMatchArray) => string];
const RULES_EN: Rule[] = [
  [/^NIVEL (\d+) \/ (\d+)$/, m => `LEVEL ${m[1]} / ${m[2]}`],
  [/^♪ (.+) · (.+?) · (\d+) intentos( · ✔ completado)?$/, m => `♪ ${m[1]} · ${w(m[2])} · ${m[3]} attempts${m[4] ? ' · ✔ completed' : ''}`],
  [/^por (.+) · (\d+) objetos · récord (\d+)%$/, m => `by ${m[1]} · ${m[2]} objects · best ${m[3]}%`],
  [/^por (.+) · oficial$/, m => `by ${m[1]} · official`],
  [/^por (.+) · verificado por SHA-256$/, m => `by ${m[1]} · verified with SHA-256`],
  [/^(\d+) objetos seleccionados$/, m => `${m[1]} objects selected`],
  [/^x (\S+) · y (\S+) · (-?\d+)°( · espejado)?$/, m => `x ${m[1]} · y ${m[2]} · ${m[3]}°${m[4] ? ' · mirrored' : ''}`],
  [/^Estado: (✔ verificado|sin verificar) · (\d+) objetos$/, m => `Status: ${m[1] === 'sin verificar' ? 'not verified' : '✔ verified'} · ${m[2]} objects`],
  [/^(.*) · (\d+) objetos · x (-?\d+) y (-?\d+) · zoom (\d+)% · (✔ verificado|sin verificar) · clic derecho: mover vista · rueda: zoom$/,
    m => `${m[1]} · ${m[2]} objects · x ${m[3]} y ${m[4]} · zoom ${m[5]}% · ${m[6] === 'sin verificar' ? 'not verified' : '✔ verified'} · right click: pan · wheel: zoom`],
  [/^(\d+)\. (.+) \((.+)\)$/, m => `${m[1]}. ${m[2]} (${w(m[3])})`],
  [/^🏆 Ganó (.+): (.+)$/, m => `🏆 ${m[1]} won: ${trText(m[2])}`],
  [/^llegó más lejos \((\d+)%\)$/, m => `went the furthest (${m[1]}%)`],
  [/^Sala creada\. Comparte el código (\w+) con tus amigos\.$/, m => `Room created. Share the code ${m[1]} with your friends.`],
  [/^(.+) entró a la sala\.$/, m => `${m[1]} joined the room.`],
  [/^(.+) salió de la sala\.$/, m => `${m[1]} left the room.`],
  [/^☠ (.+) murió \((\d+)%\)\. ¡Todos reinician!$/, m => `☠ ${m[1]} died (${m[2]}%). Everyone restarts!`],
  [/^🏁 (.+) completó el nivel en (\d+) intentos\.$/, m => `🏁 ${m[1]} completed the level in ${m[2]} attempts.`],
  [/^Nivel: (.+)$/, m => `Level: ${m[1]}`],
  [/^(.+) fue expulsado\.$/, m => `${m[1]} was kicked.`],
  [/^(.+) no pudo cargar el nivel \((.+)\)\.$/, m => `${m[1]} couldn't load the level (${m[2]}).`],
  [/^Código (\w+) copiado \(con enlace directo\)\.$/, m => `Code ${m[1]} copied (with a direct link).`],
  [/^(.+) · (\d+%|🏁) · sin intentos$/, m => `${m[1]} · ${m[2]} · out of attempts`],
];

/** Traduce un texto corto escrito en español (para usar en el código). */
export function t(s: string): string {
  return lang === 'es' ? s : (EN[s] ?? s);
}

function trText(s: string): string {
  if (lang === 'es') return s;
  const exact = EN[s];
  if (exact !== undefined) return exact;
  for (const [re, fn] of RULES_EN) {
    const m = s.match(re);
    if (m) return fn(m);
  }
  return s;
}

// ---------- Traducción automática del DOM ----------
function skip(el: Element | null) {
  return !el || !!el.closest('[translate="no"], script, style, textarea, canvas');
}

function translateTextNode(n: Text) {
  if (skip(n.parentElement)) return;
  const v = n.nodeValue ?? '';
  const trimmed = v.trim();
  if (!trimmed || !/[a-zA-ZáéíóúñÁÉÍÓÚÑ]/.test(trimmed)) return;
  const out = trText(trimmed);
  if (out !== trimmed) n.nodeValue = v.replace(trimmed, out);
}

function translateAttrs(el: Element) {
  if (skip(el)) return;
  for (const a of ['placeholder', 'title', 'aria-label', 'label']) {
    const v = el.getAttribute(a);
    if (v) {
      const out = trText(v);
      if (out !== v) el.setAttribute(a, out);
    }
  }
}

function translateTree(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root as Text); return; }
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  translateAttrs(root as Element);
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
  let n: Node | null;
  while ((n = walker.nextNode())) {
    if (n.nodeType === Node.TEXT_NODE) translateTextNode(n as Text);
    else translateAttrs(n as Element);
  }
}

/** Traduce todo lo que se muestre dentro de `root`, también lo que se agregue después. */
export function startAutoTranslate(root: HTMLElement) {
  document.documentElement.lang = lang;
  if (lang === 'es') return;
  translateTree(root);
  new MutationObserver(muts => {
    for (const m of muts) {
      if (m.type === 'childList') m.addedNodes.forEach(translateTree);
      else if (m.type === 'characterData') translateTextNode(m.target as Text);
      else if (m.type === 'attributes') translateAttrs(m.target as Element);
    }
  }).observe(root, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'title', 'aria-label', 'label'] });
}

/** Nombre legible de una tecla (KeyboardEvent.code). */
export function keyLabel(code: string): string {
  if (!code) return '—';
  const map: Record<string, string> = {
    Space: t('Espacio'), ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', Escape: 'Esc', Enter: 'Enter',
    ShiftLeft: 'Shift', ShiftRight: 'Shift ⇧', ControlLeft: 'Ctrl', ControlRight: 'Ctrl ⇧', AltLeft: 'Alt', AltRight: 'AltGr',
    Tab: 'Tab', Backspace: '⌫', CapsLock: 'Bloq Mayús',
  };
  if (map[code]) return map[code];
  if (code.startsWith('Key')) return code.slice(3);
  if (code.startsWith('Digit')) return code.slice(5);
  if (code.startsWith('Numpad')) return 'Num ' + code.slice(6);
  return code;
}
