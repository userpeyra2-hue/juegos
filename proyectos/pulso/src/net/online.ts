// Pantallas del modo online: lista de salas, crear/unirse y la sala (lobby + partida).
import { animatedBackground, clickSound, el, esc, go, modal, registerScreen, toast } from '../ui/dom.ts';
import { Signaling, defaultServerUrl } from './signaling.ts';
import { Room, roomLevel } from './room.ts';
import { DEFAULT_ROOM, type RoomSettings } from './protocol.ts';
import { OFFICIAL, DIFFICULTY } from '../level/official.ts';
import { listMyLevels, profile, saveSettings, settings } from '../storage.ts';
import { GameSession } from '../game/session.ts';
import { drawIcon } from '../game/icons.ts';
import { music } from '../audio/music.ts';

let sig: Signaling | null = null;

async function ensureSignaling(url: string): Promise<Signaling> {
  if (sig) return sig;
  const s = new Signaling();
  await s.connect(url, profile.name);
  sig = s;
  s.onClose = () => { sig = null; };
  return s;
}

function levelChoices() {
  const mine = listMyLevels().filter(l => l.data.meta.verified);
  return `
    <optgroup label="Oficiales">${OFFICIAL.map(o => `<option value="${o.key}">${o.num}. ${esc(o.level.meta.name)} (${DIFFICULTY[o.level.meta.difficulty ?? 'normal'].label})</option>`).join('')}</optgroup>
    <optgroup label="Mis niveles verificados">${mine.length ? mine.map(l => `<option value="${l.key}">${esc(l.data.meta.name)}</option>`).join('') : '<option disabled>(verifica un nivel en el editor)</option>'}</optgroup>`;
}

async function levelFromKey(key: string) {
  const o = OFFICIAL.find(x => x.key === key);
  if (o) return roomLevel(o.level, o.key);
  const mine = listMyLevels().find(l => l.key === key);
  if (!mine) throw new Error('Nivel no encontrado');
  return roomLevel(mine.data, null);
}

function settingsForm(s: RoomSettings, editable: boolean) {
  const dis = editable ? '' : 'disabled';
  return `
    <div class="opcion"><span>Deathlink <small>Si uno muere, mueren todos y reinician juntos</small></span><input type="checkbox" data-s="deathlink" ${s.deathlink ? 'checked' : ''} ${dis}></div>
    <div class="opcion"><span>Inicio sincronizado <small>Cuenta regresiva 3-2-1 para todos</small></span><input type="checkbox" data-s="syncStart" ${s.syncStart ? 'checked' : ''} ${dis}></div>
    <div class="opcion"><span>Permitir modo práctica</span><input type="checkbox" data-s="practiceAllowed" ${s.practiceAllowed ? 'checked' : ''} ${dis}></div>
    <div class="opcion"><span>Modo carrera</span><select data-s="race" ${dis}>
      <option value="off" ${s.race === 'off' ? 'selected' : ''}>Desactivado</option>
      <option value="first" ${s.race === 'first' ? 'selected' : ''}>Gana el primero en terminar</option>
      <option value="farthest" ${s.race === 'farthest' ? 'selected' : ''}>Gana el que llegue más lejos</option></select></div>
    <div class="opcion"><span>Intentos (carrera "más lejos")</span><input type="number" min="1" max="50" data-s="raceAttempts" value="${s.raceAttempts}" style="width:5rem" ${dis}></div>
    <div class="opcion"><span>Máximo de jugadores</span><input type="number" min="2" max="10" data-s="maxPlayers" value="${s.maxPlayers}" style="width:5rem" ${dis}></div>
    <div class="opcion"><span>Sala pública</span><input type="checkbox" data-s="isPublic" ${s.isPublic ? 'checked' : ''} ${dis}></div>
    ${editable ? `<div class="opcion"><span>Contraseña <small>Vacía = sin contraseña</small></span><input type="text" data-s="password" maxlength="40" value="${esc(s.password)}"></div>` : ''}
    <div class="opcion"><span>Mostrar nombres</span><input type="checkbox" data-s="showNames" ${s.showNames ? 'checked' : ''} ${dis}></div>
    <div class="opcion"><span>Mostrar íconos de los demás</span><input type="checkbox" data-s="showIcons" ${s.showIcons ? 'checked' : ''} ${dis}></div>
    <div class="opcion"><span>Opacidad de los fantasmas</span><input type="range" min="0.1" max="1" step="0.05" data-s="ghostOpacity" value="${s.ghostOpacity}" ${dis}></div>`;
}

function readSettings(root: HTMLElement): Partial<RoomSettings> {
  const out: Record<string, unknown> = {};
  root.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-s]').forEach(inp => {
    const k = inp.dataset.s!;
    if (inp instanceof HTMLInputElement && inp.type === 'checkbox') out[k] = inp.checked;
    else if (inp instanceof HTMLInputElement && (inp.type === 'number' || inp.type === 'range')) out[k] = Number(inp.value);
    else out[k] = inp.value;
  });
  if (out.maxPlayers !== undefined) out.maxPlayers = Math.max(2, Math.min(10, Number(out.maxPlayers) || 6));
  if (out.raceAttempts !== undefined) out.raceAttempts = Math.max(1, Math.min(50, Number(out.raceAttempts) || 5));
  return out as Partial<RoomSettings>;
}

// ===================== Lista de salas =====================
registerScreen('online', (root, params) => {
  const p = (params ?? {}) as { joinCode?: string };
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-a="volver">←</button><h2>Online</h2>
      <div style="margin-left:auto;display:flex;gap:.5rem;flex-wrap:wrap">
        <input class="codigo" placeholder="CÓDIGO" maxlength="6" style="width:7.5rem;text-transform:uppercase;font-weight:800;letter-spacing:2px">
        <button class="btn btn-sec btn-chico" data-a="unirse">Unirse por código</button>
        <button class="btn btn-chico" data-a="crear">+ Crear sala</button>
      </div>
    </div>
    <div class="online-grid capa">
      <div class="lista-salas"><p style="color:var(--suave)">Conectando con el servidor de lobby…</p></div>
      <div class="tarjeta" style="margin:0;align-self:start">
        <h3>Servidor</h3>
        <div class="campo"><input class="url" placeholder="ws://localhost:8787" value="${esc(defaultServerUrl())}"></div>
        <button class="btn btn-sec btn-chico" data-a="conectar">Conectar</button>
        <p class="estado" style="color:var(--suave);font-size:.85rem;margin-top:.7rem"></p>
        <p style="color:var(--suave);font-size:.8rem;margin-top:.7rem">El servidor solo hace de lobby: la partida va directa entre jugadores (WebRTC) y el creador de la sala es el host.</p>
      </div>
    </div>`);
  root.appendChild(s);
  const stopBg = animatedBackground(s, () => ['#0a1a2a', '#4dc3ff']);
  const list = s.querySelector('.lista-salas') as HTMLElement;
  const estado = s.querySelector('.estado') as HTMLElement;
  let timer = 0;
  let alive = true;
  let offRooms: (() => void) | null = null;

  async function connect() {
    const url = (s.querySelector('.url') as HTMLInputElement).value.trim();
    if (!url) {
      list.innerHTML = `<div class="tarjeta" style="margin:0"><h3>Falta el servidor de lobby</h3>
        <p style="color:var(--suave)">Para jugar online hace falta el servidor de señalización (carpeta <b>server/</b>). Ejecútalo con <kbd>npm run server</kbd> o súbelo gratis a un hosting de Node, y escribe aquí su dirección (por ejemplo <kbd>wss://mi-lobby.onrender.com</kbd>).</p></div>`;
      estado.textContent = 'Sin servidor configurado.';
      return;
    }
    if (sig) { sig.close(); sig = null; }
    estado.textContent = 'Conectando…';
    try {
      const sg = await ensureSignaling(url);
      if (url !== defaultServerUrl()) saveSettings({ signalingUrl: url });
      const ping = await sg.ping();
      estado.textContent = `Conectado · ${ping} ms`;
      offRooms?.();
      offRooms = sg.on('rooms', m => renderRooms(m.rooms as RoomRow[], ping));
      const refresh = () => { if (alive) sg.send({ t: 'list' }); };
      refresh();
      clearInterval(timer);
      timer = window.setInterval(refresh, 3000);
      if (p.joinCode) { const c = p.joinCode; p.joinCode = undefined; void join(c); }
    } catch (e) {
      estado.textContent = (e as Error).message;
      list.innerHTML = `<p style="color:var(--rojo)">${esc((e as Error).message)}</p><p style="color:var(--suave)">¿Está corriendo el servidor? En la carpeta del proyecto: <kbd>npm run server</kbd></p>`;
    }
  }

  interface RoomRow { code: string; name: string; host: string; level: string; players: number; max: number; locked: boolean }
  function renderRooms(rooms: RoomRow[], ping: number) {
    list.innerHTML = rooms.length ? rooms.map(r => `
      <div class="sala">
        <span>${r.locked ? '🔒' : '🌐'}</span>
        <div><b>${esc(r.name)}</b><small>host: ${esc(r.host)} · ${esc(r.level)}</small></div>
        <span class="ocultar-movil">${r.players}/${r.max}</span>
        <span class="ocultar-movil" style="color:var(--suave)">${ping} ms</span>
        <button class="btn btn-chico" data-a="entrar" data-code="${r.code}" data-locked="${r.locked}">Entrar</button>
      </div>`).join('')
      : '<p style="color:var(--suave)">No hay salas públicas. ¡Crea una!</p>';
  }

  async function join(code: string, locked = false) {
    if (!sig) { toast('Primero conéctate al servidor.', true); return; }
    const sg = sig;
    const doJoin = async (password: string) => {
      toast('Conectando con el host…');
      try {
        const room = await Room.join(sg, code.toUpperCase(), password);
        go('room', { room });
      } catch (e) {
        const err = e as Error & { data?: { needPassword?: boolean } };
        if (err.data?.needPassword) askPassword();
        else toast(err.message, true);
      }
    };
    const askPassword = () => modal(`<h3>Sala con contraseña</h3><div class="campo"><input type="password" class="pw" maxlength="40"></div>
      <div class="fila-botones"><button class="btn" data-a="ok">Entrar</button><button class="btn btn-sec" data-a="no">Cancelar</button></div>`,
      (a, box) => { if (a === 'ok') void doJoin((box.querySelector('.pw') as HTMLInputElement).value); });
    if (locked) askPassword(); else await doJoin('');
  }

  function create() {
    if (!sig) { toast('Primero conéctate al servidor.', true); return; }
    const sg = sig;
    const s0: RoomSettings = { ...DEFAULT_ROOM, name: `Sala de ${profile.name}` };
    modal(`<h3>Crear sala</h3>
      <div class="campo"><label>Nombre</label><input data-s="name" maxlength="40" value="${esc(s0.name)}"></div>
      <div class="campo"><label>Nivel</label><select class="nivel">${levelChoices()}</select></div>
      ${settingsForm(s0, true)}
      <div class="fila-botones"><button class="btn" data-a="ok">Crear</button><button class="btn btn-sec" data-a="no">Cancelar</button></div>`,
    (a, box) => {
      if (a !== 'ok') return;
      const conf = { ...s0, ...readSettings(box) };
      const key = (box.querySelector('.nivel') as HTMLSelectElement).value;
      void (async () => {
        try {
          const lv = await levelFromKey(key);
          const room = await Room.host(sg, conf, lv);
          go('room', { room });
        } catch (e) { toast((e as Error).message, true); }
      })();
    });
  }

  s.addEventListener('click', e => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-a]');
    if (!t) return;
    clickSound();
    music.ensure();
    switch (t.dataset.a) {
      case 'volver': go('menu'); break;
      case 'conectar': void connect(); break;
      case 'crear': create(); break;
      case 'unirse': {
        const code = (s.querySelector('.codigo') as HTMLInputElement).value.trim();
        if (code.length < 4) toast('Escribe el código de la sala.', true); else void join(code);
        break;
      }
      case 'entrar': void join(t.dataset.code!, t.dataset.locked === 'true'); break;
    }
  });
  void connect();
  return () => { alive = false; clearInterval(timer); offRooms?.(); stopBg(); };
});

// ===================== Sala =====================
registerScreen('room', (root, params) => {
  const { room } = params as { room: Room };
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-a="salir">←</button>
      <h2 class="titulo-sala"></h2>
      <span class="chip" style="font-size:.9rem;cursor:pointer" data-a="copiar" title="Copiar enlace de invitación">CÓDIGO ${esc(room.code)} ⧉</span>
    </div>
    <div class="sala-cuerpo capa">
      <div class="columna">
        <div class="tarjeta nivel-sala" style="margin:0"></div>
        <div class="tarjeta" style="margin:0"><h3>Opciones de la sala ${room.isHost ? '' : '(las cambia el host)'}</h3><div class="opciones"></div></div>
      </div>
      <div class="columna">
        <div class="tarjeta" style="margin:0"><h3>Jugadores</h3><div class="jugadores"></div></div>
        <div class="tarjeta chat" style="margin:0"><h3>Chat</h3><div class="chat-msgs"></div>
          <form><input maxlength="200" placeholder="Escribe un mensaje…"><button class="btn btn-chico">Enviar</button></form></div>
      </div>
    </div>`);
  root.appendChild(s);
  const stopBg = animatedBackground(s, () => [room.level?.data.meta.colors.bg ?? '#0a1a2a', room.level?.data.meta.colors.ground ?? '#4dc3ff']);
  const msgs: { from: string; text: string; sys: boolean }[] = [];
  let session: GameSession | null = null;
  let gameHolder: HTMLElement | null = null;
  let ghostRaf = 0;
  let countdownTimer = 0;

  const renderChat = () => {
    const html = msgs.slice(-80).map(m => m.sys ? `<div class="sis">${esc(m.text)}</div>` : `<div><b>${esc(m.from)}:</b> ${esc(m.text)}</div>`).join('');
    const box = s.querySelector('.chat-msgs') as HTMLElement;
    box.innerHTML = html;
    box.scrollTop = box.scrollHeight;
    const gc = gameHolder?.querySelector('.game-chat');
    if (gc) gc.innerHTML = msgs.slice(-5).map(m => m.sys ? `<div class="sis">${esc(m.text)}</div>` : `<div><b>${esc(m.from)}:</b> ${esc(m.text)}</div>`).join('');
  };

  const renderLobby = () => {
    (s.querySelector('.titulo-sala') as HTMLElement).textContent = room.settings.name || 'Sala';
    const lv = room.level?.data;
    const winner = room.winner ? `<p style="color:var(--amarillo);font-weight:800;margin:.6rem 0">🏆 Ganó ${esc(room.winner.name)}: ${esc(room.winner.reason)}</p>` : '';
    (s.querySelector('.nivel-sala') as HTMLElement).innerHTML = `
      <h3>Nivel</h3>
      ${lv ? `<b style="font-size:1.4rem">${esc(lv.meta.name)}</b><p style="color:var(--suave)">por ${esc(lv.meta.author)} ${room.level?.official ? '· oficial' : '· verificado por SHA-256'}</p>` : '<p>Cargando nivel…</p>'}
      ${winner}
      ${room.isHost ? `<div class="fila-botones" style="justify-content:flex-start">
        <select class="elegir-nivel">${levelChoices()}</select>
        <button class="btn btn-sec btn-chico" data-a="cambiar-nivel">Cambiar nivel</button>
        <button class="btn" data-a="empezar">${room.status === 'playing' ? '↻ Volver a empezar' : '▶ Empezar partida'}</button>
      </div>` : `<p style="color:var(--suave);margin-top:.6rem">${room.status === 'playing' ? 'Partida en curso…' : 'Esperando a que el host empiece la partida.'}</p>`}`;
    const sel = s.querySelector('.elegir-nivel') as HTMLSelectElement | null;
    if (sel && room.level?.official) sel.value = room.level.official;
    const opts = s.querySelector('.opciones') as HTMLElement;
    if (!opts.contains(document.activeElement)) opts.innerHTML = settingsForm(room.settings, room.isHost);
    renderPlayers();
  };

  const renderPlayers = () => {
    const box = s.querySelector('.jugadores') as HTMLElement;
    box.innerHTML = '';
    for (const p of room.players.values()) {
      const row = el('div', 'jugador', `<span class="nombre">${esc(p.name)} ${p.host ? '👑' : ''}</span>
        <span class="ping">${room.status === 'playing' ? `${p.done ? '🏁' : p.best + '%'} · ` : ''}${p.host ? 'host' : p.ping + ' ms'}</span>
        ${room.isHost && !p.host ? `<button class="btn btn-sec btn-chico" data-a="echar" data-id="${p.id}" title="Echar">✕</button>` : ''}`);
      const c = el('canvas');
      c.width = 56; c.height = 56;
      const ctx = c.getContext('2d')!;
      ctx.translate(28, 28);
      drawIcon(ctx, 'cube', p.icons?.cube ?? 0, p.c1, p.c2, 36);
      row.prepend(c);
      box.appendChild(row);
    }
    const ol = gameHolder?.querySelector('.lista-online');
    if (ol) ol.innerHTML = [...room.players.values()].map(p => `<div>${esc(p.name)} · ${p.done ? '🏁' : p.best + '%'}${p.out ? ' · sin intentos' : ''}</div>`).join('');
  };

  // ---------- Partida ----------
  const startSession = () => {
    if (!room.level) return;
    stopSession();
    gameHolder = el('div', 'pantalla');
    gameHolder.style.zIndex = '10';
    root.appendChild(gameHolder);
    let attempts = 0;
    let finished = false;
    session = new GameSession(gameHolder, {
      level: room.level.data,
      practiceAllowed: room.settings.practiceAllowed && room.settings.race === 'off',
      canPause: false,
      deathlink: room.settings.deathlink,
      onExit: () => { stopSession(); if (room.isHost && room.status === 'playing') room.backToLobby(); },
      onState: st => room.sendState(st),
      onAttempt: n => { attempts = n; room.sendEvent({ t: 'attempt', n }); },
      onDeath: (tick, pct) => {
        room.sendEvent({ t: 'death', tick, pct });
        if (room.settings.race === 'farthest' && attempts >= room.settings.raceAttempts && !finished) {
          finished = true;
          setTimeout(() => { stopSession(); toast('Te quedaste sin intentos. Esperando a los demás…'); }, 600);
        }
      },
      onCheckpoint: tick => room.sendEvent({ t: 'cp', tick }),
      onComplete: info => { if (!info.practice) room.sendEvent({ t: 'done', attempts: info.attempts }); },
      overlayHtml: () => room.isHost ? '<p style="color:var(--suave)">Al salir, todos vuelven a la sala.</p>' : '',
    });
    session.ghostOpacity = room.settings.ghostOpacity;
    session.showGhostNames = room.settings.showNames;
    session.showGhostIcons = room.settings.showIcons;
    gameHolder.appendChild(el('div', 'game-chat'));
    gameHolder.appendChild(el('div', 'lista-online'));
    renderChat();
    renderPlayers();
    const tick = () => {
      ghostRaf = requestAnimationFrame(tick);
      if (session) session.ghosts = room.ghostList();
    };
    ghostRaf = requestAnimationFrame(tick);
  };

  const stopSession = () => {
    cancelAnimationFrame(ghostRaf);
    clearInterval(countdownTimer);
    session?.destroy();
    session = null;
    gameHolder?.remove();
    gameHolder = null;
  };

  const countdownThenStart = (countdown: boolean) => {
    if (!countdown) { startSession(); return; }
    stopSession();
    const cd = el('div', 'cuenta', '3');
    root.appendChild(cd);
    let n = 3;
    music.sfx('click');
    countdownTimer = window.setInterval(() => {
      n--;
      if (n > 0) { cd.textContent = String(n); music.sfx('click'); }
      else { clearInterval(countdownTimer); cd.remove(); startSession(); }
    }, 1000);
  };

  room.onChange = () => { renderLobby(); };
  room.onChat = (from, text, sys) => { msgs.push({ from, text, sys }); renderChat(); };
  room.onStart = countdown => { renderLobby(); countdownThenStart(countdown); };
  room.onReset = () => { session?.forceReset(); };
  room.onLobby = () => { stopSession(); renderLobby(); };
  room.onClosed = reason => {
    stopSession();
    if (reason) toast(reason, true, 5000);
    go('online');
  };

  s.addEventListener('click', e => {
    const t = (e.target as HTMLElement).closest<HTMLElement>('[data-a]');
    if (!t) return;
    switch (t.dataset.a) {
      case 'salir': room.close(); break;
      case 'copiar': {
        const url = `${location.origin}${location.pathname}?sala=${room.code}`;
        void navigator.clipboard?.writeText(url).then(() => toast('Enlace de invitación copiado.'), () => toast(url));
        break;
      }
      case 'empezar': room.startGame(); break;
      case 'cambiar-nivel': {
        const key = (s.querySelector('.elegir-nivel') as HTMLSelectElement).value;
        void levelFromKey(key).then(lv => room.setLevel(lv)).catch(err => toast(String(err.message), true));
        break;
      }
      case 'echar': room.kick(t.dataset.id!); break;
    }
  });
  s.querySelector('.opciones')!.addEventListener('change', () => {
    if (room.isHost) room.updateSettings(readSettings(s.querySelector('.opciones') as HTMLElement));
  });
  s.querySelector('form')!.addEventListener('submit', e => {
    e.preventDefault();
    const inp = s.querySelector('form input') as HTMLInputElement;
    room.chat(inp.value);
    inp.value = '';
  });
  // Chat durante la partida: Enter abre un cuadro rápido
  const onKey = (e: KeyboardEvent) => {
    if (!gameHolder || e.code !== 'Enter' || (e.target as HTMLElement)?.closest?.('input')) return;
    const inp = el('input');
    inp.placeholder = 'Mensaje (Enter para enviar, Esc para cancelar)';
    inp.style.cssText = 'position:absolute;left:.8rem;bottom:.6rem;width:min(340px,60vw);z-index:7';
    gameHolder.appendChild(inp);
    inp.focus();
    inp.addEventListener('keydown', ev => {
      ev.stopPropagation();
      if (ev.code === 'Enter') { room.chat(inp.value); inp.remove(); }
      else if (ev.code === 'Escape') inp.remove();
    });
  };
  window.addEventListener('keydown', onKey);

  if (room.isHost) msgs.push({ from: '', text: `Sala creada. Comparte el código ${room.code} con tus amigos.`, sys: true });
  renderLobby();
  renderChat();
  if (room.status === 'playing') startSession();
  return () => {
    window.removeEventListener('keydown', onKey);
    stopSession();
    stopBg();
    room.onClosed = null;
    room.close();
  };
});

// Por si se cierra la pestaña estando en una sala
window.addEventListener('beforeunload', () => sig?.close());
export { settings };
