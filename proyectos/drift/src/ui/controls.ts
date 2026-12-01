// Ajuste de controles: perfiles de teclado y mando, reasignar con "presioná una tecla...",
// detección de conflictos, zona muerta, curva, gatillos, dirección, giro con teclado y vibración.
import { clickSound, el, esc, go, modal, registerScreen, toast } from './dom.ts';
import {
  ACTIONS, ACTION_NAMES, bindingLabel, cancelCapture, captureBinding, controls, findConflict, getLastDevice, onDeviceChange,
  resetControls, rumble, saveControls, type Action, type Device,
} from '../input/input.ts';
import { t } from '../i18n.ts';

registerScreen('controls', root => {
  let device: Device = getLastDevice();
  let waiting: { a: Action; slot: number } | null = null;
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${t('Controles')}</h2><span class="dispositivo"></span></div>
    <div class="contenido capa"><div class="dos-col">
      <div class="tarjeta">
        <div class="segmento" style="margin-bottom:.8rem"><button data-dev="keyboard">⌨ ${t('Teclado')}</button><button data-dev="gamepad">🎮 ${t('Mando')}</button></div>
        <p class="suave" style="font-size:.85rem;margin-bottom:.6rem">${t('Hacé clic en una casilla y presioná la tecla o el botón nuevo. Supr la deja vacía, Esc cancela.')}</p>
        <div class="teclas"></div>
        <div class="fila" style="margin-top:1rem"><button class="btn chico btn-sec" data-reset>${t('Restaurar este perfil')}</button><button class="btn chico btn-sec" data-reset-all>${t('Restaurar todo')}</button></div>
      </div>
      <div class="tarjeta ajustes"></div>
    </div></div>`);
  root.appendChild(s);
  const list = s.querySelector('.teclas') as HTMLElement;
  const adj = s.querySelector('.ajustes') as HTMLElement;

  const renderDevice = () => {
    (s.querySelector('.dispositivo') as HTMLElement).textContent = (getLastDevice() === 'gamepad' ? '🎮 ' + t('Usando mando') : '⌨ ' + t('Usando teclado'));
  };
  const render = () => {
    s.querySelectorAll<HTMLElement>('[data-dev]').forEach(b => b.classList.toggle('activo', b.dataset.dev === device));
    const map = device === 'keyboard' ? controls.keyboard : controls.gamepad;
    list.innerHTML = ACTIONS.map(a => `<div class="tecla-fila"><span>${t(ACTION_NAMES[a])}</span>${[0, 1].map(i => {
      const b = map[a][i] ?? '';
      const wait = waiting && waiting.a === a && waiting.slot === i;
      return `<button class="asignar ${b ? '' : 'vacia'} ${wait ? 'esperando' : ''}" data-a="${a}" data-slot="${i}" translate="no">${wait ? t('Presioná una tecla…') : esc(bindingLabel(b, device))}</button>`;
    }).join('')}</div>`).join('');
    const sl = (label: string, key: 'deadzone' | 'curve' | 'triggerSens' | 'keySteerSpeed' | 'vibration', min: number, max: number, step: number, fmt: (v: number) => string, help = '') =>
      `<div class="slider"><span>${t(label)}${help ? `<small>${t(help)}</small>` : ''}</span><input type="range" data-adj="${key}" min="${min}" max="${max}" step="${step}" value="${controls[key]}"><b>${fmt(controls[key])}</b></div>`;
    adj.innerHTML = `<h3>${t('Sensibilidad')}</h3>
      ${sl('Zona muerta del stick', 'deadzone', 0, 0.4, 0.01, v => Math.round(v * 100) + '%')}
      ${sl('Curva del stick', 'curve', 1, 3, 0.1, v => v.toFixed(1), 'Más alto = más fino en el centro')}
      ${sl('Sensibilidad de gatillos', 'triggerSens', 0.5, 2, 0.05, v => v.toFixed(2))}
      ${sl('Giro con teclado', 'keySteerSpeed', 1, 10, 0.5, v => v.toFixed(1), 'Qué tan rápido gira el volante al apretar')}
      ${sl('Vibración', 'vibration', 0, 1, 0.05, v => Math.round(v * 100) + '%')}
      <div class="opcion"><span>${t('Dirección')}<small>${t('Progresiva: gira menos a alta velocidad.')}</small></span>
        <div class="segmento"><button data-steer="linear" class="${controls.steerMode === 'linear' ? 'activo' : ''}">${t('Lineal')}</button><button data-steer="progressive" class="${controls.steerMode === 'progressive' ? 'activo' : ''}">${t('Progresiva')}</button></div></div>
      <button class="btn chico btn-sec" data-test-rumble style="margin-top:.6rem">${t('Probar vibración')}</button>`;
    adj.querySelectorAll<HTMLInputElement>('[data-adj]').forEach(inp => inp.addEventListener('input', () => {
      const k = inp.dataset.adj as 'deadzone';
      const c = { ...controls, [k]: Number(inp.value) };
      saveControls(c);
      render();
    }));
    adj.querySelectorAll<HTMLElement>('[data-steer]').forEach(b => b.addEventListener('click', () => {
      clickSound(); saveControls({ ...controls, steerMode: b.dataset.steer as 'linear' }); render();
    }));
    adj.querySelector('[data-test-rumble]')?.addEventListener('click', () => { rumble(0.8, 0.5, 400); });
    renderDevice();
  };

  const assign = async (a: Action, slot: number) => {
    waiting = { a, slot };
    render();
    const b = await captureBinding(device);
    waiting = null;
    if (b === null) { render(); return; }
    const c = structuredClone(controls);
    const map = device === 'keyboard' ? c.keyboard : c.gamepad;
    const conflict = findConflict(device, b, a);
    const apply = (swap: boolean) => {
      if (conflict && swap) {
        // la otra acción se queda con la tecla vieja de esta (intercambio)
        const old = map[a][slot] ?? '';
        map[conflict] = map[conflict].map(x => (x === b ? old : x));
      }
      const arr = [...map[a]];
      while (arr.length < 2) arr.push('');
      arr[slot] = b;
      map[a] = arr;
      saveControls(c);
      render();
    };
    if (conflict) {
      modal(`<h2>${t('Esa tecla ya está en uso')}</h2><p><b translate="no">${esc(bindingLabel(b, device))}</b> ${t('ya se usa para')} <b>${t(ACTION_NAMES[conflict])}</b>.</p>`, [
        { text: t('Cancelar'), cls: 'btn-sec', action: () => { render(); } },
        { text: t('Usarla igual'), cls: 'btn-sec', action: () => apply(false) },
        { text: t('Intercambiar'), cls: 'btn-pri', action: () => apply(true) },
      ]);
    } else apply(false);
  };

  s.addEventListener('click', e => {
    const tg = e.target as HTMLElement;
    if (tg.closest('[data-back]')) { if (waiting) { cancelCapture(); return; } clickSound(); go('menu'); return; }
    const dv = tg.closest<HTMLElement>('[data-dev]');
    if (dv) { clickSound(); device = dv.dataset.dev as Device; render(); return; }
    const ab = tg.closest<HTMLElement>('[data-a]');
    if (ab && !waiting) { clickSound(); assign(ab.dataset.a as Action, Number(ab.dataset.slot)); return; }
    if (tg.closest('[data-reset]')) { clickSound(); resetControls(device); toast(t('Controles restaurados'), 'ok'); render(); return; }
    if (tg.closest('[data-reset-all]')) { clickSound(); resetControls('all'); toast(t('Controles restaurados'), 'ok'); render(); }
  });
  const off = onDeviceChange(() => renderDevice());
  render();
  return () => { off(); cancelCapture(); };
});
