// Pantallas del online: crear sala / unirse con código, la sala (jugadores, chat, opciones del host)
// y la carrera online, que conecta la sala con RaceSession a través de un NetAdapter.
import { clickSound, el, esc, go, modal, registerScreen, toast } from '../ui/dom.ts';
import { Room, cleanCode, formatCode, friendlyError, type RoomSettings } from './room.ts';
import { RaceSession, MODE_NAMES, type NetAdapter } from '../game/race.ts';
import { COUNTRY_TRACKS, carDef, trackDef } from '../data/index.ts';
import { CLASS_ORDER, classAllowed, computeStats } from '../car/stats.ts';
import { currentCar, loadKey, save, storeKey, updateSave } from '../save.ts';
import { sfx } from '../audio/audio.ts';
import type { GameMode } from '../types.ts';
import { t } from '../i18n.ts';

const ONLINE_MODES: GameMode[] = ['free', 'battle', 'race', 'tandem'];
let room: Room | null = null;
let chatLines: { from: string; text: string; sys: boolean }[] = [];
let inRace = false;

const defaultSettings = (): RoomSettings => ({
  name: `${t('Sala de')} ${save.name}`, trackId: 'ar', reversed: false, mode: 'battle', laps: 2,
  collisions: true, maxClass: 'S', maxPlayers: 8, password: '',
});

function wireRoom(r: Room) {
  room = r;
  chatLines = [];
  r.onChat = (from, text, sys) => {
    chatLines.push({ from, text, sys });
    if (chatLines.length > 80) chatLines.shift();
    if (inRace) toast(sys ? text : `${from}: ${text}`, 'info');
    window.dispatchEvent(new Event('derrape-sala'));
  };
  r.onChange = () => window.dispatchEvent(new Event('derrape-sala'));
  r.onPings = () => window.dispatchEvent(new Event('derrape-pings'));
  r.onStart = slots => { go('online-race', { slots }); };
  r.onBack = () => { if (inRace) { toast(t('El host volvió a la sala.'), 'info'); go('room'); } };
  r.onClosed = reason => {
    room?.close();
    room = null;
    inRace = false;
    go('online');
    modal(`<h2>${t('Sala cerrada')}</h2><p>${esc(t(reason))}</p>`, [{ text: t('Aceptar'), cls: 'btn-pri' }]);
  };
}

function leaveRoom() {
  room?.close();
  room = null;
  inRace = false;
}

/** Formulario de opciones de la sala (lo usa el host al crearla y dentro de la sala). */
function settingsForm(s: RoomSettings, onChange: (s: RoomSettings) => void): HTMLElement {
  const f = el('div', 'opciones-sala');
  const render = () => {
    f.innerHTML = `
      <div class="opcion"><span>${t('Pista')}</span><select data-f="trackId">${COUNTRY_TRACKS.map(d => `<option value="${d.id}" ${d.id === s.trackId ? 'selected' : ''}>${d.flag} ${esc(d.country)} — ${esc(d.name)}</option>`).join('')}</select></div>
      <div class="opcion"><span>${t('Sentido')}</span><div class="segmento"><button data-rev="0" class="${s.reversed ? '' : 'activo'}">${t('Normal')}</button><button data-rev="1" class="${s.reversed ? 'activo' : ''}">${t('Invertido')}</button></div></div>
      <div class="opcion"><span>${t('Modo')}</span><select data-f="mode">${ONLINE_MODES.map(m => `<option value="${m}" ${m === s.mode ? 'selected' : ''}>${t(MODE_NAMES[m])}</option>`).join('')}</select></div>
      <div class="opcion"><span>${t('Vueltas')}</span><select data-f="laps">${[1, 2, 3, 4, 5].map(n => `<option ${n === s.laps ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="opcion"><span>${t('Choques entre autos')}</span><input type="checkbox" data-f="collisions" ${s.collisions ? 'checked' : ''}></div>
      <div class="opcion"><span>${t('Clase máxima')}<small>${t('Según el índice de rendimiento (PI) del auto.')}</small></span><select data-f="maxClass">${CLASS_ORDER.map(c => `<option ${c === s.maxClass ? 'selected' : ''}>${c}</option>`).join('')}</select></div>
      <div class="opcion"><span>${t('Jugadores máximos')}</span><select data-f="maxPlayers">${[2, 3, 4, 5, 6, 7, 8].map(n => `<option ${n === s.maxPlayers ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
      <div class="opcion"><span>${t('Contraseña')}<small>${t('Vacía = cualquiera con el código puede entrar.')}</small></span><input type="text" maxlength="20" data-f="password" value="${esc(s.password)}" translate="no" placeholder="${t('(sin contraseña)')}"></div>`;
    f.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-f]').forEach(inp => {
      inp.addEventListener('change', () => {
        const k = inp.dataset.f as keyof RoomSettings;
        let v: unknown = inp instanceof HTMLInputElement && inp.type === 'checkbox' ? inp.checked : inp.value;
        if (k === 'laps' || k === 'maxPlayers') v = Number(v);
        s = { ...s, [k]: v };
        onChange(s);
      });
    });
    f.querySelectorAll<HTMLElement>('[data-rev]').forEach(b => b.addEventListener('click', () => {
      clickSound();
      s = { ...s, reversed: b.dataset.rev === '1' };
      onChange(s);
      render();
    }));
  };
  render();
  return f;
}

// ---------- crear o unirse ----------
registerScreen('online', (root, params) => {
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${t('Online')}</h2></div>
    <div class="contenido capa">
      <div class="tarjeta" style="margin-bottom:1rem"><div class="opcion"><span>${t('Tu nombre')}</span><input type="text" class="nombre" maxlength="16" value="${esc(save.name)}" translate="no"></div>
        <p class="suave" style="font-size:.85rem;margin-top:.4rem">${t('Creá una sala y pasales el código a tus amigos. No hace falta abrir puertos ni instalar nada: la conexión es directa entre navegadores. Hasta 8 jugadores.')}</p></div>
      <div class="dos-col">
        <div class="tarjeta"><h3>${t('Unirse a una sala')}</h3>
          <div class="opcion"><span>${t('Código')}</span><input type="text" class="codigo" maxlength="7" placeholder="ABC-123" translate="no" style="text-transform:uppercase;letter-spacing:.2em;font-weight:800"></div>
          <div class="opcion"><span>${t('Contraseña')}<small>${t('Solo si la sala tiene.')}</small></span><input type="text" class="clave" maxlength="20" translate="no"></div>
          <button class="btn btn-pri" data-join style="margin-top:.8rem;width:100%">${t('Entrar')}</button>
        </div>
        <div class="tarjeta crear"><h3>${t('Crear sala')}</h3>
          <div class="form"></div>
          <button class="btn btn-pri" data-create style="margin-top:.8rem;width:100%">${t('Crear sala')}</button>
        </div>
      </div>
    </div>`);
  root.appendChild(s);
  let settings: RoomSettings = { ...defaultSettings(), ...loadKey<Partial<RoomSettings>>('sala', {}) };
  settings.password = '';
  s.querySelector('.form')!.appendChild(settingsForm(settings, n => { settings = n; storeKey('sala', { ...n, password: '' }); }));
  const nombre = s.querySelector('.nombre') as HTMLInputElement;
  const codigo = s.querySelector('.codigo') as HTMLInputElement;
  const clave = s.querySelector('.clave') as HTMLInputElement;
  if (typeof params.code === 'string') codigo.value = formatCode(cleanCode(params.code));
  codigo.addEventListener('input', () => {
    const c = cleanCode(codigo.value);
    codigo.value = c.length > 3 ? formatCode(c) : c;
  });
  const saveName = () => updateSave(sv => { sv.name = nombre.value.trim().slice(0, 16) || sv.name; });
  let busy = false;
  const setBusy = (b: boolean, label = '') => {
    busy = b;
    s.querySelectorAll<HTMLButtonElement>('[data-join],[data-create]').forEach(x => { x.disabled = b; });
    if (b && label) toast(label, 'info');
  };

  s.addEventListener('click', async e => {
    const tg = e.target as HTMLElement;
    if (tg.closest('[data-back]')) { clickSound(); go('menu'); return; }
    if (busy) return;
    if (tg.closest('[data-join]')) {
      clickSound();
      const code = cleanCode(codigo.value);
      if (code.length !== 6) { toast(t('El código tiene 6 letras o números.'), 'bad'); return; }
      saveName();
      setBusy(true, t('Conectando…'));
      try {
        const r = await Room.join(code, clave.value, save.name, currentCar());
        wireRoom(r);
        sfx('money');
        go('room');
      } catch (err) {
        setBusy(false);
        modal(`<h2>${t('No se pudo entrar')}</h2><p>${esc(t(friendlyError(err)))}</p>`, [{ text: t('Aceptar'), cls: 'btn-pri' }]);
      }
      return;
    }
    if (tg.closest('[data-create]')) {
      clickSound();
      saveName();
      setBusy(true, t('Creando sala…'));
      try {
        const r = await Room.host({ ...settings, name: `${t('Sala de')} ${save.name}` }, save.name, currentCar());
        wireRoom(r);
        go('room');
      } catch (err) {
        setBusy(false);
        modal(`<h2>${t('No se pudo crear la sala')}</h2><p>${esc(t(friendlyError(err)))}</p>`, [{ text: t('Aceptar'), cls: 'btn-pri' }]);
      }
    }
  });
  codigo.addEventListener('keydown', e => { if (e.key === 'Enter') (s.querySelector('[data-join]') as HTMLElement).click(); });
});

// ---------- la sala ----------
registerScreen('room', root => {
  const r = room;
  if (!r) { go('online'); return; }
  inRace = false;
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2 translate="no">${esc(r.settings.name)}</h2></div>
    <div class="contenido capa"><div class="dos-col">
      <div>
        <div class="tarjeta">
          <h3>${t('Código de la sala')}</h3>
          <div class="codigo-sala" data-copy translate="no" title="${t('Copiar')}">${formatCode(r.code)}</div>
          <div class="fila" style="justify-content:center;margin-top:.6rem">
            <button class="btn chico btn-sec" data-copy>📋 ${t('Copiar código')}</button>
            <button class="btn chico btn-sec" data-link>🔗 ${t('Copiar enlace')}</button>
          </div>
          <p class="suave clave-info" style="text-align:center;font-size:.85rem;margin-top:.5rem"></p>
        </div>
        <div class="tarjeta"><h3>${t('Jugadores')} <span class="cuenta"></span></h3><div class="jugadores"></div></div>
        <div class="tarjeta"><h3>${t('Tu auto')}</h3><div class="opcion"><span>${t('Auto')}</span><select class="mi-auto" translate="no"></select></div><p class="aviso-clase suave" style="font-size:.85rem"></p></div>
      </div>
      <div>
        <div class="tarjeta"><h3>${t('Partida')}</h3><div class="ajustes-sala"></div></div>
        <div class="tarjeta"><h3>${t('Chat')}</h3>
          <div class="chat-log" translate="no"></div>
          <div class="fila" style="margin-top:.5rem"><input type="text" class="chat-in" maxlength="200" placeholder="${t('Escribí un mensaje…')}" style="flex:1" translate="no"><button class="btn chico" data-send>${t('Enviar')}</button></div>
        </div>
        <div class="fila" style="margin-top:1rem;justify-content:flex-end"><button class="btn btn-pri accion" style="min-width:12rem"></button></div>
      </div>
    </div></div>`);
  root.appendChild(s);
  const list = s.querySelector('.jugadores') as HTMLElement;
  const log = s.querySelector('.chat-log') as HTMLElement;
  const chatIn = s.querySelector('.chat-in') as HTMLInputElement;
  const action = s.querySelector('.accion') as HTMLButtonElement;
  const sel = s.querySelector('.mi-auto') as HTMLSelectElement;
  const adj = s.querySelector('.ajustes-sala') as HTMLElement;
  let myReady = false;

  const me = () => r.players.find(p => p.id === r.myId);
  const allowed = (car = currentCar()) => classAllowed(computeStats(car).cls, r.settings.maxClass);

  const renderPlayers = () => {
    (s.querySelector('.cuenta') as HTMLElement).textContent = `${r.players.length}/${r.settings.maxPlayers}`;
    list.innerHTML = r.players.map(p => {
      const st = computeStats(p.car);
      const ok = classAllowed(st.cls, r.settings.maxClass);
      const state = p.host ? `<span class="suave">👑 ${t('Host')}</span>` : p.ready ? `<span class="listo">✔ ${t('Listo')}</span>` : `<span class="suave">${t('Esperando')}</span>`;
      return `<div class="jugador ${p.id === r.myId ? 'yo' : ''}">
        <span translate="no"><b>${esc(p.name)}</b>${p.id === r.myId ? ` <small class="suave">(${t('vos')})</small>` : ''}<br><small class="suave">${esc(carDef(p.car.carId).name)} · <span class="clase clase-${st.cls}">${st.cls}</span> ${st.pi}${ok ? '' : ' ⚠'}</small></span>
        <small class="suave">${p.host ? '' : p.ping + ' ms'}</small>
        ${state}
        ${r.isHost && !p.host ? `<button class="btn chico btn-sec" data-kick="${esc(p.id)}" title="${t('Echar')}">✕</button>` : '<span></span>'}
      </div>`;
    }).join('');
  };
  const renderChat = () => {
    log.innerHTML = chatLines.map(l => l.sys ? `<div class="sis">${esc(l.text)}</div>` : `<div><b>${esc(l.from)}:</b> ${esc(l.text)}</div>`).join('');
    log.scrollTop = log.scrollHeight;
  };
  const renderSettings = () => {
    const st = r.settings;
    const d = trackDef(st.trackId);
    (s.querySelector('.clave-info') as HTMLElement).textContent = st.password ? `🔒 ${t('Con contraseña')}: ${st.password}` : t('Pasale el código a tus amigos para que entren.');
    if (r.isHost) {
      if (!adj.firstChild) adj.appendChild(settingsForm(st, n => { r.updateSettings(n); storeKey('sala', { ...n, password: '' }); renderAll(); }));
    } else {
      adj.innerHTML = `<dl class="datos">
        <dt>${t('Pista')}</dt><dd>${d.flag} ${esc(d.country)} — <span translate="no">${esc(d.name)}</span>${st.reversed ? ` (${t('invertida')})` : ''}</dd>
        <dt>${t('Modo')}</dt><dd>${t(MODE_NAMES[st.mode])}</dd>
        <dt>${t('Vueltas')}</dt><dd>${st.laps}</dd>
        <dt>${t('Choques')}</dt><dd>${st.collisions ? t('Sí') : t('No')}</dd>
        <dt>${t('Clase máxima')}</dt><dd><span class="clase clase-${st.maxClass}">${st.maxClass}</span></dd>
      </dl>`;
    }
  };
  const renderCars = () => {
    sel.innerHTML = Object.entries(save.cars).map(([i, c]) => {
      const st = computeStats(c);
      return `<option value="${esc(i)}" ${i === save.current ? 'selected' : ''}>${esc(carDef(c.carId).name)} — ${st.cls} ${st.pi}${classAllowed(st.cls, r.settings.maxClass) ? '' : ' ⚠'}</option>`;
    }).join('');
    (s.querySelector('.aviso-clase') as HTMLElement).textContent = allowed() ? t('Para cambiar pintura o piezas usá el garage antes de entrar.') : `⚠ ${t('Tu auto supera la clase máxima de la sala')} (${r.settings.maxClass}). ${t('Elegí otro.')}`;
  };
  const renderAction = () => {
    if (r.isHost) {
      const others = r.players.filter(p => !p.host);
      const notReady = others.filter(p => !p.ready).length;
      const badClass = r.players.filter(p => !classAllowed(computeStats(p.car).cls, r.settings.maxClass)).length;
      action.textContent = t('Empezar');
      action.disabled = notReady > 0 || badClass > 0;
      action.title = badClass ? t('Hay autos que superan la clase máxima.') : notReady ? t('Faltan jugadores listos.') : '';
    } else {
      const m = me();
      myReady = !!m?.ready;
      action.textContent = myReady ? t('No estoy listo') : t('¡Listo!');
      action.disabled = !allowed();
    }
  };
  const renderAll = () => { renderPlayers(); renderChat(); renderSettings(); renderCars(); renderAction(); };

  const onRoom = () => renderAll();
  const onPings = () => renderPlayers();
  window.addEventListener('derrape-sala', onRoom);
  window.addEventListener('derrape-pings', onPings);
  renderAll();

  const sendChat = () => { r.sendChat(chatIn.value); chatIn.value = ''; };
  chatIn.addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
  sel.addEventListener('change', () => {
    updateSave(sv => { sv.current = sel.value; });
    r.setCar(currentCar());
    renderAll();
  });
  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); toast(t('Copiado'), 'ok'); } catch { toast(text, 'info'); }
  };

  s.addEventListener('click', e => {
    const tg = e.target as HTMLElement;
    if (tg.closest('[data-back]')) {
      clickSound();
      const leave = () => { leaveRoom(); go('online'); };
      if (r.isHost && r.players.length > 1) {
        modal(`<h2>${t('¿Cerrar la sala?')}</h2><p>${t('Si el host sale, la sala se cierra para todos.')}</p>`, [
          { text: t('Cancelar'), cls: 'btn-sec' },
          { text: t('Cerrar sala'), cls: 'btn-pri', action: leave },
        ]);
      } else leave();
      return;
    }
    if (tg.closest('[data-copy]')) { copy(formatCode(r.code)); return; }
    if (tg.closest('[data-link]')) {
      const url = new URL(location.href);
      url.search = '';
      url.searchParams.set('sala', r.code);
      copy(url.toString());
      return;
    }
    if (tg.closest('[data-send]')) { sendChat(); return; }
    const k = tg.closest<HTMLElement>('[data-kick]');
    if (k) { clickSound(); r.kick(k.dataset.kick!); return; }
    if (tg.closest('.accion')) {
      clickSound();
      if (r.isHost) r.start();
      else { r.setReady(!myReady); }
    }
  });
  return () => {
    window.removeEventListener('derrape-sala', onRoom);
    window.removeEventListener('derrape-pings', onPings);
  };
});

// ---------- carrera online ----------
registerScreen('online-race', (root, params) => {
  const r = room;
  if (!r) { go('online'); return; }
  inRace = true;
  const slots = params.slots as Record<string, number>;
  const st = r.settings;
  const adapter: NetAdapter = {
    role: r.isHost ? 'host' : 'client',
    localId: r.myId,
    players: r.players.filter(p => slots[p.id] !== undefined).map(p => ({ id: p.id, name: p.name, car: p.car, slot: slots[p.id] })),
    collisions: st.collisions,
    send: (m, fast) => r.sendGame(m, !!fast),
    onMessage: null,
    onLeave: null,
  };
  r.onGame = (from, m) => adapter.onMessage?.(from, m);
  r.onLeave = id => adapter.onLeave?.(id);
  const me = r.players.find(p => p.id === r.myId);
  const session = new RaceSession(root, {
    trackId: st.trackId, reversed: st.reversed, mode: st.mode, laps: st.laps,
    car: me?.car ?? currentCar(), name: me?.name ?? save.name, online: adapter,
    onExit: () => {
      inRace = false;
      if (!room) return;
      if (r.isHost) r.backToLobby();
      go('room');
    },
  });

  // chat dentro de la carrera (tecla de chat)
  const openChat = () => {
    if (document.querySelector('.chat-carrera')) return;
    const box = el('div', 'chat-carrera', `<input type="text" maxlength="200" placeholder="${t('Mensaje… (Enter envía, Esc cierra)')}" translate="no">`);
    document.body.appendChild(box);
    const inp = box.querySelector('input')!;
    inp.focus();
    const close = () => box.remove();
    inp.addEventListener('keydown', e => {
      e.stopPropagation();
      if (e.key === 'Enter') { r.sendChat(inp.value); close(); }
      if (e.key === 'Escape') close();
    });
    inp.addEventListener('keyup', e => e.stopPropagation());
    inp.addEventListener('blur', close);
  };
  window.addEventListener('derrape-chat', openChat);
  return () => {
    inRace = false;
    window.removeEventListener('derrape-chat', openChat);
    document.querySelector('.chat-carrera')?.remove();
    r.onGame = null;
    r.onLeave = null;
    session.dispose();
  };
});
