import { animatedBackground, clickSound, el, esc, go, registerScreen, toast } from './dom.ts';
import { DEFAULT_KEYS, profile, saveProfile, saveSettings, settings, type KeyBinds, type Settings } from '../storage.ts';
import { keyLabel, lang, LANGS, setLang, t, type Lang } from '../i18n.ts';
import { music } from '../audio/music.ts';
import { drawIcon, ICON_COUNT, ICON_NAMES } from '../game/icons.ts';
import { MODE_LABEL } from '../game/objects.ts';
import { MODES, type Mode } from '../engine/types.ts';

registerScreen('options', root => {
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-a="volver">←</button><h2>Opciones</h2></div>
    <div class="contenido capa">
      <div class="tarjeta"><h3>Sonido</h3>
        <div class="opcion"><span>Volumen de la música</span><input type="range" min="0" max="1" step="0.05" data-k="musicVolume"></div>
        <div class="opcion"><span>Volumen de efectos</span><input type="range" min="0" max="1" step="0.05" data-k="sfxVolume"></div>
        <div class="opcion"><span>Offset de audio <small>Si sientes que la música va adelantada o atrasada respecto al juego.</small></span>
          <span><input type="range" min="-200" max="200" step="5" data-k="audioOffsetMs"> <b class="offset-val"></b></span></div>
      </div>
      <div class="tarjeta"><h3>Pantalla</h3>
        <div class="opcion"><span>Mostrar hitboxes</span><input type="checkbox" data-k="showHitboxes"></div>
        <div class="opcion"><span>Mostrar FPS</span><input type="checkbox" data-k="showFps"></div>
      </div>
      <div class="tarjeta"><h3>Idioma</h3>
        <div class="opcion"><span translate="no">🌐 ${lang === 'es' ? 'Idioma / Language' : 'Language / Idioma'}</span><select class="idioma" translate="no">${(Object.keys(LANGS) as Lang[]).map(l => `<option value="${l}" ${l === lang ? 'selected' : ''}>${LANGS[l]}</option>`).join('')}</select></div>
      </div>
      <div class="tarjeta controles"><h3>Controles</h3>
        <p class="nota">Haz clic en un botón y pulsa la tecla nueva. Supr la quita, Esc cancela.</p>
        <div class="lista-teclas"></div>
        <div class="opcion"><span>Clic / toque para saltar</span><input type="checkbox" data-k="keyClick"></div>
        <button class="btn btn-sec restablecer">Restablecer controles</button>
      </div>
      <div class="tarjeta"><h3>Online</h3>
        <div class="opcion"><span>Nombre de jugador</span><input type="text" maxlength="16" class="nombre" value="${esc(profile.name)}"></div>
      </div>
    </div>`);
  root.appendChild(s);
  const stop = animatedBackground(s);
  const offVal = s.querySelector('.offset-val') as HTMLElement;
  s.querySelectorAll<HTMLInputElement>('[data-k]').forEach(inp => {
    const k = inp.dataset.k as keyof Settings;
    if (inp.type === 'checkbox') inp.checked = settings[k] as boolean;
    else inp.value = String(settings[k]);
    inp.addEventListener('input', () => {
      const v = inp.type === 'checkbox' ? inp.checked : inp.type === 'range' ? Number(inp.value) : inp.value;
      saveSettings({ [k]: v } as Partial<Settings>);
      music.setVolumes(settings.musicVolume, settings.sfxVolume);
      offVal.textContent = settings.audioOffsetMs + ' ms';
      if (k === 'keyClick' && !settings.keyClick && !settings.keys.jump.some(Boolean)) {
        saveSettings({ keyClick: true });
        inp.checked = true;
        toast(t('Tiene que quedar al menos una forma de saltar.'));
      }
    });
  });
  offVal.textContent = settings.audioOffsetMs + ' ms';

  // ----- Idioma -----
  const sel = s.querySelector('.idioma') as HTMLSelectElement;
  sel.addEventListener('change', () => setLang(sel.value as Lang));

  // ----- Controles -----
  const lista = s.querySelector('.lista-teclas') as HTMLElement;
  let capturing: Slot | null = null;
  const renderKeys = () => {
    lista.innerHTML = SLOTS.map((sl, i) => {
      const code = getSlot(sl);
      const wait = capturing && sameSlot(capturing, sl);
      return `<div class="opcion"><span>${sl.label}</span><button class="tecla ${wait ? 'esperando' : ''} ${code ? '' : 'vacia'}" data-slot="${i}" translate="no">${wait ? t('Pulsa una tecla…') : esc(keyLabel(code))}</button></div>`;
    }).join('');
  };
  lista.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-slot]');
    if (!b) return;
    clickSound();
    const sl = SLOTS[Number(b.dataset.slot)];
    capturing = capturing && sameSlot(capturing, sl) ? null : sl;
    renderKeys();
  });
  const onKeyDown = (e: KeyboardEvent) => {
    if (!capturing) return;
    e.preventDefault();
    e.stopPropagation();
    const sl = capturing;
    capturing = null;
    if (e.code === 'Escape') { renderKeys(); return; }
    const code = e.code === 'Delete' || e.code === 'Backspace' ? '' : e.code;
    const keys: KeyBinds = { ...settings.keys, jump: [...settings.keys.jump] };
    let moved = false;
    if (code) {
      // Si la tecla ya estaba en otra acción, se quita de allí.
      for (const other of SLOTS) {
        if (sameSlot(other, sl) || getSlot(other, keys) !== code) continue;
        setSlot(other, '', keys);
        moved = true;
      }
    }
    setSlot(sl, code, keys);
    if (!keys.jump.some(Boolean) && !settings.keyClick) {
      toast(t('Tiene que quedar al menos una forma de saltar.'));
      renderKeys();
      return;
    }
    saveSettings({ keys });
    if (moved) toast(t('Esa tecla ya se usaba para otra acción; se cambió.'));
    renderKeys();
  };
  window.addEventListener('keydown', onKeyDown, true);
  s.querySelector('.restablecer')!.addEventListener('click', () => {
    clickSound();
    capturing = null;
    saveSettings({ keys: { ...DEFAULT_KEYS, jump: [...DEFAULT_KEYS.jump] }, keyClick: true });
    (s.querySelector('[data-k="keyClick"]') as HTMLInputElement).checked = true;
    renderKeys();
  });
  renderKeys();
  const nombre = s.querySelector('.nombre') as HTMLInputElement;
  nombre.addEventListener('change', () => saveProfile({ name: nombre.value.trim().slice(0, 16) || profile.name }));
  s.querySelector('[data-a="volver"]')!.addEventListener('click', () => { clickSound(); go('menu'); });
  return () => { stop(); window.removeEventListener('keydown', onKeyDown, true); };
});

type Slot = { label: string; key: 'jump'; i: number } | { label: string; key: Exclude<keyof KeyBinds, 'jump'> };
const SLOTS: Slot[] = [
  { label: t('Saltar'), key: 'jump', i: 0 },
  { label: t('Saltar (2)'), key: 'jump', i: 1 },
  { label: t('Saltar (3)'), key: 'jump', i: 2 },
  { label: t('Pausa'), key: 'pause' },
  { label: t('Poner checkpoint'), key: 'checkpoint' },
  { label: t('Borrar checkpoint'), key: 'removeCheckpoint' },
  { label: t('Reiniciar (en pausa)'), key: 'restart' },
];
const sameSlot = (a: Slot, b: Slot) => a.key === b.key && (a.key !== 'jump' || a.i === (b as { i: number }).i);
const getSlot = (sl: Slot, keys: KeyBinds = settings.keys) => (sl.key === 'jump' ? keys.jump[sl.i] : keys[sl.key]) ?? '';
function setSlot(sl: Slot, code: string, keys: KeyBinds) {
  if (sl.key === 'jump') keys.jump[sl.i] = code;
  else keys[sl.key] = code;
}

const PALETTE = ['#5dff8a', '#4dc3ff', '#ff6bd6', '#ffe14d', '#ff9a3d', '#ff4d6d', '#a87bff', '#ffffff',
  '#00ffd5', '#3d6bff', '#ff2fa0', '#c8ff3d', '#ff6b3d', '#8b0000', '#1a1a1a', '#7a8aa8'];

registerScreen('customize', root => {
  let mode: Mode = 'cube';
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-a="volver">←</button><h2>Íconos</h2></div>
    <div class="contenido capa">
      <div class="tarjeta">
        <div class="vista-icono"><canvas width="280" height="280"></canvas></div>
        <div class="modos">${MODES.map(m => `<button data-m="${m}">${MODE_LABEL[m]}</button>`).join('')}</div>
        <div class="rejilla-iconos"></div>
      </div>
      <div class="tarjeta"><h3>Color principal</h3><div class="paleta" data-c="color1"></div></div>
      <div class="tarjeta"><h3>Color secundario</h3><div class="paleta" data-c="color2"></div></div>
    </div>`);
  root.appendChild(s);
  const stop = animatedBackground(s);
  const preview = s.querySelector('.vista-icono canvas') as HTMLCanvasElement;
  const grid = s.querySelector('.rejilla-iconos') as HTMLElement;
  let raf = 0;
  const anim = (now: number) => {
    raf = requestAnimationFrame(anim);
    const ctx = preview.getContext('2d')!;
    ctx.clearRect(0, 0, 280, 280);
    ctx.save();
    ctx.translate(140, 140);
    ctx.rotate(mode === 'cube' ? Math.sin(now / 600) * 0.4 : 0);
    drawIcon(ctx, mode, profile.icons[mode], profile.color1, profile.color2, 120, now / 1000);
    ctx.restore();
  };
  raf = requestAnimationFrame(anim);

  function render() {
    s.querySelectorAll<HTMLElement>('[data-m]').forEach(b => b.classList.toggle('activo', b.dataset.m === mode));
    grid.innerHTML = '';
    for (let i = 0; i < ICON_COUNT; i++) {
      const b = el('button', profile.icons[mode] === i ? 'activo' : '');
      b.title = ICON_NAMES[i];
      b.dataset.i = String(i);
      const c = el('canvas');
      c.width = 112; c.height = 112;
      const ctx = c.getContext('2d')!;
      ctx.translate(56, 56);
      drawIcon(ctx, mode, i, profile.color1, profile.color2, 56);
      b.appendChild(c);
      grid.appendChild(b);
    }
    s.querySelectorAll<HTMLElement>('.paleta').forEach(p => {
      const key = p.dataset.c as 'color1' | 'color2';
      p.innerHTML = PALETTE.map(c => `<button style="background:${c}" data-col="${c}" class="${profile[key] === c ? 'activo' : ''}"></button>`).join('');
    });
  }
  s.addEventListener('click', e => {
    const t = e.target as HTMLElement;
    const m = t.closest<HTMLElement>('[data-m]');
    const i = t.closest<HTMLElement>('[data-i]');
    const col = t.closest<HTMLElement>('[data-col]');
    if (t.closest('[data-a="volver"]')) { clickSound(); go('menu'); return; }
    if (m) mode = m.dataset.m as Mode;
    else if (i) saveProfile({ icons: { ...profile.icons, [mode]: Number(i.dataset.i) } });
    else if (col) {
      const key = (col.closest('.paleta') as HTMLElement).dataset.c as 'color1' | 'color2';
      saveProfile({ [key]: col.dataset.col } as Partial<typeof profile>);
    } else return;
    clickSound();
    render();
  });
  render();
  return () => { stop(); cancelAnimationFrame(raf); };
});
