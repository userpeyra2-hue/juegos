// Dibuja la cabecera, la barra lateral y el contenido de cada página.
// - En la portada (index.html) muestra la rejilla de portadas.
// - En la página de un juego (body con data-juego="id") monta la barra del
//   juego y coloca dentro el elemento #zona-juego del propio juego.
// No hace falta tocar este archivo para añadir juegos: usa lista-juegos.js
(function () {
  const raiz = document.body.dataset.raiz || '';
  const inicio = raiz || './';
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
  const imagen = (j) => j.portada
    ? `<img src="${raiz}${esc(j.portada)}" alt="${esc(j.titulo)}" loading="lazy">`
    : `<span class="sin-portada">${esc(j.titulo)}</span>`;
  const tarjeta = (j) => `
    <div class="ranura">
      <a class="tarjeta" href="${enlace(j)}" style="--brillo:${esc(j.color || '#80b9ff')}">
        <div class="portada">${imagen(j)}<span class="jugar">▶ JUGAR</span></div>
      </a>
      <button class="fav ${favoritos.includes(j.id) ? 'activo' : ''}" data-fav="${j.id}" aria-label="Favorito">${favoritos.includes(j.id) ? '♥' : '♡'}</button>
    </div>`;

  // ---------- Estado (desde la dirección de la página) ----------
  const params = new URLSearchParams(location.search);
  const estado = { q: params.get('q') || '', cat: params.get('cat') || '', orden: params.get('orden') || 'recientes' };
  const urlCon = (cambios) => {
    const e = { ...estado, ...cambios };
    const p = new URLSearchParams();
    if (e.q) p.set('q', e.q);
    if (e.cat) p.set('cat', e.cat);
    if (e.orden !== 'recientes') p.set('orden', e.orden);
    const s = p.toString();
    return s ? `${raiz}?${s}` : inicio;
  };

  // ---------- Cabecera ----------
  const cabecera = `
    <header class="cabecera">
      <a class="logo" href="${inicio}"><span class="logo-icono">🎮</span><b>Mis<span>Juegos</span></b></a>
      <form class="buscador" action="${inicio}" method="get" role="search">
        <input type="search" name="q" placeholder="Buscar juegos…" autocomplete="off" value="${esc(estado.q)}">
        <button type="submit" aria-label="Buscar">🔍</button>
      </form>
      <nav class="orden">
        <a data-orden="recientes" href="${urlCon({ orden: 'recientes' })}">Recientes</a>
        <a data-orden="az" href="${urlCon({ orden: 'az' })}">A–Z</a>
        <a data-orden="favoritos" href="${urlCon({ orden: 'favoritos' })}">♥</a>
      </nav>
    </header>`;

  // ---------- Barra lateral ----------
  const conteo = {};
  JUEGOS.forEach(j => { conteo[j.categoria] = (conteo[j.categoria] || 0) + 1; });
  const categoriasHTML = `
    <a data-cat="" href="${urlCon({ cat: '' })}">Todos <span>${JUEGOS.length}</span></a>
    ${Object.keys(conteo).sort().map(c => `<a data-cat="${esc(c)}" href="${urlCon({ cat: c })}">${esc(c)} <span>${conteo[c]}</span></a>`).join('')}`;
  const ultimos = recientes.map(id => JUEGOS.find(j => j.id === id)).filter(Boolean);
  const ultimosHTML = ultimos.length
    ? `<div class="ultimos">${ultimos.map(j => `<a href="${enlace(j)}" title="${esc(j.titulo)}">${imagen(j)}</a>`).join('')}</div>`
    : '<p class="vacio">Aquí verás los juegos que abras.</p>';

  const lateral = `
    <aside class="lateral">
      <section class="bloque-ultimos"><h4>Últimos jugados</h4>${ultimosHTML}</section>
      <section><h4>Categorías</h4><nav class="categorias">${categoriasHTML}</nav></section>
    </aside>`;

  // ---------- Montar la página ----------
  const zonaJuego = document.getElementById('zona-juego');
  const marco = document.createElement('div');
  marco.innerHTML = cabecera + `<div class="contenedor">${lateral}<main class="principal" id="principal"></main></div>`;
  document.body.prepend(...marco.childNodes);
  const principal = document.getElementById('principal');

  const marcarActivos = () => {
    document.querySelectorAll('.orden a').forEach(a => a.classList.toggle('activo', !juegoActual && a.dataset.orden === estado.orden));
    document.querySelectorAll('.categorias a').forEach(a => a.classList.toggle('activo',
      juegoActual ? a.dataset.cat === juegoActual.categoria : a.dataset.cat === estado.cat));
  };

  // Favoritos en cualquier tarjeta
  document.addEventListener('click', (e) => {
    const fav = e.target.closest('[data-fav]');
    if (!fav) return;
    alternarFavorito(fav.dataset.fav);
    const activo = favoritos.includes(fav.dataset.fav);
    document.querySelectorAll(`[data-fav="${fav.dataset.fav}"]`).forEach(b => {
      b.classList.toggle('activo', activo);
      b.textContent = activo ? '♥' : '♡';
    });
    if (!juegoActual && estado.orden === 'favoritos') pintarRejilla();
  });

  let pintarRejilla = () => {};
  if (juegoActual) montarJuego(); else montarPortada();
  marcarActivos();

  // ---------- Portada: rejilla de juegos ----------
  function montarPortada() {
    principal.innerHTML = '<div class="rejilla" id="rejilla"></div>';
    const rejilla = document.getElementById('rejilla');
    const buscador = document.querySelector('.buscador input');

    pintarRejilla = () => {
      const q = estado.q.trim().toLowerCase();
      let lista = JUEGOS.filter(j =>
        (!estado.cat || j.categoria === estado.cat) &&
        (!q || `${j.titulo} ${j.categoria}`.toLowerCase().includes(q)));
      if (estado.orden === 'favoritos') lista = lista.filter(j => favoritos.includes(j.id));
      if (estado.orden === 'az') lista.sort((a, b) => a.titulo.localeCompare(b.titulo, 'es'));
      else lista.sort((a, b) => (b.fecha || '').localeCompare(a.fecha || ''));

      rejilla.innerHTML = lista.length ? lista.map(tarjeta).join('')
        : `<p class="sin-resultados">${estado.orden === 'favoritos' ? 'Pulsa ♡ en un juego para guardarlo aquí.' : 'No se encontraron juegos.'}</p>`;
    };

    // Cambiar orden o categoría sin recargar la página
    document.addEventListener('click', (e) => {
      const filtro = e.target.closest('[data-orden], [data-cat]');
      if (!filtro) return;
      e.preventDefault();
      if ('orden' in filtro.dataset) estado.orden = filtro.dataset.orden;
      if ('cat' in filtro.dataset) estado.cat = filtro.dataset.cat;
      actualizar();
    });
    buscador.addEventListener('input', () => { estado.q = buscador.value; actualizar(); });
    document.querySelector('.buscador').addEventListener('submit', (e) => e.preventDefault());

    function actualizar() {
      history.replaceState(null, '', urlCon({}));
      document.querySelectorAll('[data-orden]').forEach(a => a.href = urlCon({ orden: a.dataset.orden }));
      document.querySelectorAll('[data-cat]').forEach(a => a.href = urlCon({ cat: a.dataset.cat }));
      marcarActivos();
      pintarRejilla();
    }
    pintarRejilla();
  }

  // ---------- Página de un juego ----------
  function montarJuego() {
    const j = juegoActual;
    document.title = `${j.titulo} · Mis Juegos`;
    const activo = favoritos.includes(j.id);
    const otros = JUEGOS.filter(o => o.id !== j.id);

    principal.innerHTML = `
      <div class="barra-juego" style="--brillo:${esc(j.color || '#80b9ff')}">
        <a class="atras" href="${inicio}" aria-label="Volver">←</a>
        ${j.portada ? `<img class="mini-portada" src="${raiz}${esc(j.portada)}" alt="">` : ''}
        <h1>${esc(j.titulo)}</h1>
        <span class="etiqueta">${esc(j.categoria)}</span>
        <div class="acciones">
          <button class="icono fav-barra ${activo ? 'activo' : ''}" data-fav="${j.id}" aria-label="Favorito">${activo ? '♥' : '♡'}</button>
          <button class="icono" id="pantalla-completa" aria-label="Pantalla completa" title="Pantalla completa">⛶</button>
        </div>
      </div>
      <section class="zona-juego" id="hueco-juego"
        style="--fondo-juego:url('${raiz}${esc(j.portada || '')}'); --brillo:${esc(j.color || '#80b9ff')}"></section>
      ${otros.length ? `<h4 class="titulo-otros">Más juegos</h4><div class="rejilla rejilla-otros">${otros.map(tarjeta).join('')}</div>` : ''}`;

    const hueco = document.getElementById('hueco-juego');
    if (zonaJuego) {
      hueco.append(...zonaJuego.childNodes);
      zonaJuego.remove();
    }
    document.getElementById('pantalla-completa').addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else hueco.requestFullscreen?.();
    });
  }
})();
