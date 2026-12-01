// Dibuja la cabecera, la barra lateral y el contenido de cada página.
// - En la portada (index.html) muestra la rejilla de juegos.
// - En la página de un juego (body con data-juego="id") monta la ficha
//   y coloca dentro el elemento #zona-juego del propio juego.
// No hace falta tocar este archivo para añadir juegos: usa lista-juegos.js
(function () {
  const raiz = document.body.dataset.raiz || '';
  const idJuego = document.body.dataset.juego;
  const juegoActual = JUEGOS.find(j => j.id === idJuego);

  // ---------- Datos guardados en el navegador ----------
  const leer = (clave) => { try { return JSON.parse(localStorage.getItem(clave)) || []; } catch { return []; } };
  let favoritos = leer('favoritos');
  let recientes = leer('recientes');
  const guardar = () => {
    localStorage.setItem('favoritos', JSON.stringify(favoritos));
    localStorage.setItem('recientes', JSON.stringify(recientes));
  };
  const alternarFavorito = (id) => {
    favoritos = favoritos.includes(id) ? favoritos.filter(f => f !== id) : [...favoritos, id];
    guardar();
  };

  if (juegoActual) {
    recientes = [idJuego, ...recientes.filter(r => r !== idJuego)].slice(0, 5);
    guardar();
  }

  // ---------- Utilidades ----------
  const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const enlace = (j) => `${raiz}juegos/${j.id}/`;
  const fondo = (j) => {
    const [a, b] = j.colores || ['#2b4c7e', '#13213a'];
    return `background:linear-gradient(160deg, ${a}, ${b})`;
  };
  const portada = (j) => j.portada
    ? `<div class="portada"><img src="${raiz}${esc(j.portada)}" alt="" loading="lazy"></div>`
    : `<div class="portada" style="${fondo(j)}"><span class="portada-emoji">${j.emoji || '🎮'}</span><span class="portada-titulo">${esc(j.titulo)}</span></div>`;
  const ICONOS = {
    teclado: ['⌨️', 'Teclado'], raton: ['🖱️', 'Ratón'],
    tactil: ['👆', 'Táctil'], mando: ['🎮', 'Mando'],
  };

  // ---------- Estado (desde la dirección de la página) ----------
  const params = new URLSearchParams(location.search);
  const estado = {
    q: params.get('q') || '',
    cat: params.get('cat') || '',
    orden: params.get('orden') || 'recientes',
  };
  const urlCon = (cambios) => {
    const p = new URLSearchParams();
    const e = { ...estado, ...cambios };
    if (e.q) p.set('q', e.q);
    if (e.cat) p.set('cat', e.cat);
    if (e.orden !== 'recientes') p.set('orden', e.orden);
    const s = p.toString();
    return raiz + (s ? '?' + s : '') || './';
  };

  // ---------- Cabecera ----------
  const cabecera = `
    <header class="cabecera">
      <a class="logo" href="${raiz || './'}"><span class="logo-icono">🎮</span><b>Mis<span>Juegos</span></b></a>
      <form class="buscador" action="${raiz || './'}" method="get" role="search">
        <input type="search" name="q" placeholder="Buscar juegos…" autocomplete="off" value="${esc(estado.q)}">
        <button type="submit" aria-label="Buscar">🔍</button>
      </form>
      <nav class="orden">
        <a data-orden="recientes" href="${urlCon({ orden: 'recientes' })}">Recientes</a>
        <a data-orden="az" href="${urlCon({ orden: 'az' })}">A–Z</a>
        <a data-orden="favoritos" href="${urlCon({ orden: 'favoritos' })}">Favoritos</a>
      </nav>
    </header>`;

  // ---------- Barra lateral ----------
  const conteo = {};
  JUEGOS.forEach(j => { conteo[j.categoria] = (conteo[j.categoria] || 0) + 1; });
  const categoriasHTML = () => `
    <a data-cat="" href="${urlCon({ cat: '' })}">Todos <span>${JUEGOS.length}</span></a>
    ${Object.keys(conteo).sort().map(c =>
      `<a data-cat="${esc(c)}" href="${urlCon({ cat: c })}">${esc(c)} <span>${conteo[c]}</span></a>`).join('')}`;

  const ultimosHTML = () => {
    const lista = recientes.map(id => JUEGOS.find(j => j.id === id)).filter(Boolean);
    if (!lista.length) return '<p class="vacio">Los juegos que abras aparecerán aquí.</p>';
    return lista.map(j => `
      <a class="ultimo" href="${enlace(j)}">
        <span class="mini" style="${j.portada ? '' : fondo(j)}">${j.portada ? `<img src="${raiz}${esc(j.portada)}" alt="">` : (j.emoji || '🎮')}</span>
        ${esc(j.titulo)}
      </a>`).join('');
  };

  const lateral = `
    <aside class="lateral">
      <section class="bloque-ultimos"><h4>Últimos jugados</h4><div>${ultimosHTML()}</div></section>
      <section><h4>Categorías</h4><nav class="categorias">${categoriasHTML()}</nav></section>
      <p class="pie">Hecho con HTML, CSS y JavaScript.<br>Publicado con GitHub Pages.</p>
    </aside>`;

  // ---------- Montar la página ----------
  const zonaJuego = document.getElementById('zona-juego');
  const marco = document.createElement('div');
  marco.innerHTML = cabecera + `<div class="contenedor">${lateral}<main class="principal" id="principal"></main></div>`;
  document.body.prepend(...marco.childNodes);
  const principal = document.getElementById('principal');

  const marcarActivos = () => {
    document.querySelectorAll('.orden a').forEach(a => a.classList.toggle('activo', !juegoActual && a.dataset.orden === estado.orden));
    document.querySelectorAll('.categorias a').forEach(a => a.classList.toggle('activo', juegoActual ? a.dataset.cat === juegoActual.categoria : a.dataset.cat === estado.cat));
  };

  if (juegoActual) montarJuego(); else montarPortada();
  marcarActivos();

  // ---------- Portada: rejilla de juegos ----------
  function montarPortada() {
    principal.innerHTML = '<p class="contador" id="contador"></p><div class="rejilla" id="rejilla"></div>';
    const rejilla = document.getElementById('rejilla');
    const contador = document.getElementById('contador');
    const buscador = document.querySelector('.buscador input');

    function pintar() {
      const q = estado.q.trim().toLowerCase();
      let lista = JUEGOS.filter(j =>
        (!estado.cat || j.categoria === estado.cat) &&
        (!q || [j.titulo, j.categoria, ...(j.etiquetas || [])].join(' ').toLowerCase().includes(q)));
      if (estado.orden === 'favoritos') lista = lista.filter(j => favoritos.includes(j.id));
      if (estado.orden === 'az') lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
      else lista.sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));

      contador.textContent = `${lista.length} ${lista.length === 1 ? 'juego' : 'juegos'}`;
      rejilla.innerHTML = lista.length ? lista.map(j => `
        <div class="tarjeta">
          <a href="${enlace(j)}">
            ${portada(j)}
            <h3>${esc(j.titulo)}</h3>
            <p>${esc(j.categoria)}</p>
          </a>
          <button class="fav ${favoritos.includes(j.id) ? 'activo' : ''}" data-fav="${j.id}"
            aria-label="Favorito">${favoritos.includes(j.id) ? '♥' : '♡'}</button>
        </div>`).join('')
        : `<p class="sin-resultados">${estado.orden === 'favoritos' ? 'Aún no tienes favoritos. Pulsa ♡ en un juego para guardarlo.' : 'No se encontraron juegos.'}</p>`;
    }

    // Cambiar orden o categoría sin recargar la página
    document.addEventListener('click', (e) => {
      const fav = e.target.closest('[data-fav]');
      if (fav) { alternarFavorito(fav.dataset.fav); pintar(); return; }
      const enlaceFiltro = e.target.closest('[data-orden], [data-cat]');
      if (!enlaceFiltro) return;
      e.preventDefault();
      if ('orden' in enlaceFiltro.dataset) estado.orden = enlaceFiltro.dataset.orden;
      if ('cat' in enlaceFiltro.dataset) estado.cat = enlaceFiltro.dataset.cat;
      actualizar();
    });
    buscador.addEventListener('input', () => { estado.q = buscador.value; actualizar(); });
    document.querySelector('.buscador').addEventListener('submit', (e) => e.preventDefault());

    function actualizar() {
      history.replaceState(null, '', urlCon({}));
      document.querySelectorAll('[data-orden]').forEach(a => a.href = urlCon({ orden: a.dataset.orden }));
      document.querySelectorAll('[data-cat]').forEach(a => a.href = urlCon({ cat: a.dataset.cat }));
      marcarActivos();
      pintar();
    }
    pintar();
  }

  // ---------- Página de un juego ----------
  function montarJuego() {
    const j = juegoActual;
    document.title = `${j.titulo} · Mis Juegos`;
    const fecha = j.fecha ? new Date(j.fecha + 'T12:00').toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' }) : '—';
    principal.innerHTML = `
      <a class="barra-volver" href="${raiz || './'}">← Volver a los juegos</a>
      <div class="cabeza-juego">
        <h1>${j.emoji || ''} ${esc(j.titulo)}</h1>
        <div class="etiquetas">${(j.etiquetas || [j.categoria]).map(t => `<span class="etiqueta">${esc(t)}</span>`).join('')}</div>
      </div>
      <div class="ficha">
        <section class="panel zona-juego" id="hueco-juego"></section>
        <aside class="panel info">
          <p class="descripcion">${esc(j.descripcion || '')}</p>
          <div class="acciones">
            <button class="boton" id="pantalla-completa">⛶ Pantalla completa</button>
            <button class="boton-fav" id="fav-juego" aria-label="Favorito"></button>
          </div>
          <div>
            <h4>Se juega con</h4>
            <div class="controles">${(j.controles || []).map(c => ICONOS[c]
              ? `<div class="control"><span>${ICONOS[c][0]}</span>${ICONOS[c][1]}</div>` : '').join('')}</div>
          </div>
          <dl class="datos">
            <dt>Categoría</dt><dd>${esc(j.categoria)}</dd>
            <dt>Añadido</dt><dd>${fecha}</dd>
          </dl>
        </aside>
      </div>`;

    const hueco = document.getElementById('hueco-juego');
    if (zonaJuego) {
      hueco.append(...zonaJuego.childNodes);
      zonaJuego.remove();
    }

    const botonFav = document.getElementById('fav-juego');
    const pintarFav = () => {
      const activo = favoritos.includes(j.id);
      botonFav.textContent = activo ? '♥' : '♡';
      botonFav.classList.toggle('activo', activo);
    };
    botonFav.addEventListener('click', () => { alternarFavorito(j.id); pintarFav(); });
    pintarFav();

    document.getElementById('pantalla-completa').addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else hueco.requestFullscreen?.();
    });
  }
})();
