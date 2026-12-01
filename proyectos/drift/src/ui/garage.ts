// Garage: comprar y elegir autos, pintura (rueda HSV y acabados), piezas visuales, vinilos,
// motores intercambiables, mejoras por niveles, neumáticos, tuning fino con barras en vivo y setups.
import { clickSound, el, esc, go, modal, money, registerScreen, toast } from './dom.ts';
import { Showroom } from '../render/showroom.ts';
import { CARS, ENGINES, PARTS, SURFACE_NAMES, carDef, engineDef, upgradeCost } from '../data/index.ts';
import { computeStats, newOwnedCar, TUNING_RANGES, defaultTuning, type CarStats } from '../car/stats.ts';
import { save, updateSave } from '../save.ts';
import { UPGRADES, type Decal, type EngineId, type OwnedCar, type TireCompound, type Tuning, type Visual } from '../types.ts';
import { sfx } from '../audio/audio.ts';
import { curveTorque } from '../physics/vehicle.ts';
import { buildParams } from '../car/stats.ts';
import { t } from '../i18n.ts';

type Tab = 'autos' | 'pintura' | 'piezas' | 'vinilos' | 'motor' | 'mejoras' | 'tuning' | 'setups';
const TABS: [Tab, string][] = [['autos', 'Autos'], ['pintura', 'Pintura'], ['piezas', 'Piezas'], ['vinilos', 'Vinilos'], ['motor', 'Motor'], ['mejoras', 'Mejoras'], ['tuning', 'Tuning'], ['setups', 'Setups']];
const SWATCHES = ['#f4f4f0', '#111317', '#c22a1c', '#e8204a', '#ff7a1a', '#f2c230', '#5dff8a', '#2fa86b', '#4dc3ff', '#2b3a55', '#3d5afe', '#7b2fd6', '#ff6bd6', '#8a8f99', '#c9ced6', '#d9b26a'];

const BAR_NAMES: [keyof CarStats['bars'], string][] = [['power', 'Potencia'], ['weight', 'Liviandad'], ['grip', 'Agarre'], ['accel', 'Aceleración'], ['speed', 'Vel. máx'], ['drift', 'Drift']];

registerScreen('garage', () => {
  let tab: Tab = 'autos';
  let viewing = save.current; // auto que se muestra (puede no ser tuyo)
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${t('Garage')}</h2><span class="dinero"></span></div>
    <div class="garage capa">
      <div class="garage-vista"><div class="auto-nombre"></div></div>
      <div class="garage-panel">
        <div class="pestanas">${TABS.map(([id, name]) => `<button data-tab="${id}">${t(name)}</button>`).join('')}</div>
        <div class="garage-cuerpo"><div class="barras"></div><div class="cuerpo-tab"></div></div>
      </div>
    </div>`);
  document.getElementById('app')!.appendChild(s);
  const view = s.querySelector('.garage-vista') as HTMLElement;
  const body = s.querySelector('.cuerpo-tab') as HTMLElement;
  const barsEl = s.querySelector('.barras') as HTMLElement;
  const room = new Showroom(view, { autoRotate: true });
  let baseline: CarStats | null = null;

  const owned = (): OwnedCar | null => save.cars[viewing] ?? null;
  const shown = (): OwnedCar => owned() ?? newOwnedCar(viewing);

  let rebuildTimer = 0;
  const refreshModel = (now = false) => {
    clearTimeout(rebuildTimer);
    if (now) room.setCar(shown());
    else rebuildTimer = window.setTimeout(() => room.setCar(shown()), 60);
  };
  const header = () => {
    const st = computeStats(shown());
    (s.querySelector('.dinero') as HTMLElement).textContent = money(save.money);
    (s.querySelector('.auto-nombre') as HTMLElement).innerHTML = `<h2 translate="no">${esc(carDef(viewing).name)}</h2>
      <span class="clase clase-${st.cls}">${st.cls}</span><b>${st.pi}</b> <small>PI</small> · <small>${Math.round(st.hp)} hp · ${Math.round(st.torque)} Nm · ${Math.round(st.mass)} kg · ${Math.round(st.weightFront * 100)}/${Math.round(100 - st.weightFront * 100)} · ${Math.round(st.topSpeed)} km/h</small>`;
    // barras (con la referencia de antes de tocar algo)
    const base = baseline ?? st;
    barsEl.innerHTML = BAR_NAMES.map(([k, name]) => {
      const now = st.bars[k], before = base.bars[k];
      return `<div class="barra"><span>${t(name)}</span><span class="pista-barra"><i class="antes" style="width:${before * 10}%"></i><i class="${now < before - 0.01 ? 'peor' : ''}" style="width:${now * 10}%"></i></span><b>${now.toFixed(1)}</b></div>`;
    }).join('');
  };
  const mutate = (fn: (o: OwnedCar) => void, visual = false) => {
    const o = owned();
    if (!o) return;
    updateSave(() => fn(o));
    header();
    if (visual) refreshModel();
  };

  // ---------- pestañas ----------
  const renderTab = () => {
    s.querySelectorAll<HTMLElement>('[data-tab]').forEach(b => b.classList.toggle('activo', b.dataset.tab === tab));
    const o = owned();
    if (!o && tab !== 'autos') { tab = 'autos'; return renderTab(); }
    body.innerHTML = '';
    // en la lista de autos la vitrina gira sola; editando, la cámara se queda quieta (o mira la pieza)
    room.setAutoRotate(tab === 'autos');
    switch (tab) {
      case 'autos': return tabAutos();
      case 'pintura': return tabPaint(o!);
      case 'piezas': return tabParts(o!);
      case 'vinilos': return tabDecals(o!);
      case 'motor': return tabEngine(o!);
      case 'mejoras': return tabUpgrades(o!);
      case 'tuning': return tabTuning(o!);
      case 'setups': return tabSetups(o!);
    }
  };

  function tabAutos() {
    body.innerHTML = `<h4>${t('Tus autos y la concesionaria')}</h4><div class="lista-autos">${CARS.map(c => {
      const mine = !!save.cars[c.id];
      const st = computeStats(save.cars[c.id] ?? newOwnedCar(c.id));
      return `<button class="auto-item ${c.id === viewing ? 'activo' : ''}" data-car="${c.id}">
        <b translate="no">${esc(c.name)} <span class="clase clase-${st.cls}">${st.cls}</span></b>
        <span class="precio">${save.current === c.id ? '✔ ' + t('En uso') : mine ? t('Tuyo') : c.price ? money(c.price) : t('Gratis')}</span>
        <small>${esc(t(c.desc))}</small></button>`;
    }).join('')}</div>
    <div class="fila" style="margin-top:1rem">${owned() ? (save.current === viewing ? '' : `<button class="btn btn-pri" data-use>${t('Usar este auto')}</button>`) : `<button class="btn btn-pri" data-buy>${t('Comprar')} ${money(carDef(viewing).price)}</button>`}</div>`;
    body.querySelectorAll<HTMLElement>('[data-car]').forEach(b => b.addEventListener('click', () => {
      clickSound(); viewing = b.dataset.car!; baseline = null; refreshModel(true); header(); renderTab();
    }));
    body.querySelector('[data-use]')?.addEventListener('click', () => {
      updateSave(sv => { sv.current = viewing; });
      sfx('money'); toast(t('Auto elegido'), 'ok'); renderTab();
    });
    body.querySelector('[data-buy]')?.addEventListener('click', () => {
      const c = carDef(viewing);
      if (save.money < c.price) { toast(t('No te alcanza el dinero'), 'bad'); return; }
      modal(`<h2>${t('¿Comprar')} <span translate="no">${esc(c.name)}</span>?</h2><p>${money(c.price)}</p>`, [
        { text: t('Cancelar'), cls: 'btn-sec' },
        { text: t('Comprar'), cls: 'btn-pri', action: () => {
          updateSave(sv => { sv.money -= c.price; sv.cars[c.id] = newOwnedCar(c.id); sv.current = c.id; });
          sfx('money'); toast(t('¡Auto comprado!'), 'ok'); header(); renderTab();
        } },
      ]);
    });
  }

  function colorPicker(container: HTMLElement, value: string, onChange: (hex: string) => void) {
    const wrap = el('div', 'rueda-color', `<canvas width="280" height="280"></canvas><input class="brillo" type="range" min="0" max="1" step="0.01"><div><b class="hex" translate="no"></b><div class="muestras">${SWATCHES.map(c => `<button style="background:${c}" data-sw="${c}"></button>`).join('')}</div></div>`);
    container.appendChild(wrap);
    const cv = wrap.querySelector('canvas') as HTMLCanvasElement;
    const vIn = wrap.querySelector('.brillo') as HTMLInputElement;
    let [h, sa, v] = hexToHsv(value);
    vIn.value = String(v);
    const draw = () => {
      const g = cv.getContext('2d')!;
      const img = g.createImageData(280, 280);
      for (let y = 0; y < 280; y++) for (let x = 0; x < 280; x++) {
        const dx = x - 140, dy = y - 140, r = Math.hypot(dx, dy) / 140;
        const k = (y * 280 + x) * 4;
        if (r > 1) { img.data[k + 3] = 0; continue; }
        const [R, G, B] = hsvToRgb((Math.atan2(dy, dx) / (Math.PI * 2) + 1) % 1, r, v);
        img.data[k] = R; img.data[k + 1] = G; img.data[k + 2] = B; img.data[k + 3] = 255;
      }
      g.putImageData(img, 0, 0);
      const a = h * Math.PI * 2;
      g.strokeStyle = v > 0.5 ? '#000' : '#fff'; g.lineWidth = 3;
      g.beginPath(); g.arc(140 + Math.cos(a) * sa * 140, 140 + Math.sin(a) * sa * 140, 9, 0, Math.PI * 2); g.stroke();
      (wrap.querySelector('.hex') as HTMLElement).textContent = rgbHex(hsvToRgb(h, sa, v));
    };
    const emit = () => { draw(); onChange(rgbHex(hsvToRgb(h, sa, v))); };
    let down = false;
    const pick = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width * 280 - 140, dy = (e.clientY - r.top) / r.height * 280 - 140;
      h = (Math.atan2(dy, dx) / (Math.PI * 2) + 1) % 1;
      sa = Math.min(1, Math.hypot(dx, dy) / 140);
      emit();
    };
    cv.addEventListener('pointerdown', e => { down = true; cv.setPointerCapture(e.pointerId); pick(e); });
    cv.addEventListener('pointermove', e => { if (down) pick(e); });
    cv.addEventListener('pointerup', () => { down = false; });
    vIn.addEventListener('input', () => { v = Number(vIn.value); emit(); });
    wrap.querySelectorAll<HTMLElement>('[data-sw]').forEach(b => b.addEventListener('click', () => {
      [h, sa, v] = hexToHsv(b.dataset.sw!); vIn.value = String(v); emit();
    }));
    draw();
  }

  function tabPaint(o: OwnedCar) {
    room.look(0.7, 0.22, 8.5);
    body.innerHTML = `<h4>${t('Color primario')}</h4><div class="c1"></div><h4>${t('Color secundario')}</h4><div class="c2"></div>
      <h4>${t('Acabado')}</h4><div class="opciones-grid">${Object.entries(PARTS.finishes).map(([k, n]) => `<button data-fin="${k}" class="${o.visual.finish === k ? 'activo' : ''}">${t(n)}</button>`).join('')}</div>`;
    colorPicker(body.querySelector('.c1')!, o.visual.color1, hex => mutate(x => { x.visual.color1 = hex; }, true));
    colorPicker(body.querySelector('.c2')!, o.visual.color2, hex => mutate(x => { x.visual.color2 = hex; }, true));
    body.querySelectorAll<HTMLElement>('[data-fin]').forEach(b => b.addEventListener('click', () => {
      clickSound(); mutate(x => { x.visual.finish = b.dataset.fin as Visual['finish']; }, true); renderTab();
    }));
  }

  const grid = (key: keyof Visual, names: string[], cur: number) =>
    `<div class="opciones-grid">${names.map((n, i) => `<button data-part="${String(key)}" data-i="${i}" class="${cur === i ? 'activo' : ''}">${t(n)}</button>`).join('')}</div>`;
  const slider = (label: string, key: string, min: number, max: number, step: number, value: number, fmt = (v: number) => v.toFixed(1)) =>
    `<div class="slider"><span>${t(label)}</span><input type="range" data-sl="${key}" min="${min}" max="${max}" step="${step}" value="${value}"><b>${fmt(value)}</b></div>`;

  /** Ángulo de cámara para cada pieza (yaw 0 = de frente, π = desde atrás). */
  const PART_VIEW: Record<string, [number, number, number]> = {
    frontBumper: [0.4, 0.15, 7.5], hood: [0.3, 0.6, 7], headlight: [0.3, 0.15, 7],
    rearBumper: [2.8, 0.2, 7.5], spoiler: [2.6, 0.45, 8],
    skirts: [Math.PI / 2, 0.12, 8], rideHeight: [Math.PI / 2, 0.05, 8.5], underglow: [Math.PI / 2, 0.04, 8],
    wheel: [1.3, 0.1, 6], wheelSize: [1.3, 0.1, 6], camber: [0.15, 0.08, 6.5], tint: [0.9, 0.25, 7],
    side: [Math.PI / 2, 0.15, 8], roof: [0.6, 1.0, 8], hoodDecal: [0.3, 0.8, 7.5],
  };
  const lookAt = (key: string) => { const v = PART_VIEW[key]; if (v) room.look(...v); };

  function tabParts(o: OwnedCar) {
    const v = o.visual;
    body.innerHTML = `
      <h4>${t('Paragolpes delantero')}</h4>${grid('frontBumper', PARTS.frontBumper, v.frontBumper)}
      <h4>${t('Paragolpes trasero')}</h4>${grid('rearBumper', PARTS.rearBumper, v.rearBumper)}
      <h4>${t('Faldones')}</h4>${grid('skirts', PARTS.skirts, v.skirts)}
      <h4>${t('Alerón')}</h4>${grid('spoiler', PARTS.spoiler, v.spoiler)}
      <h4>${t('Capó')}</h4>${grid('hood', PARTS.hood, v.hood)}
      <h4>${t('Llantas')}</h4>${grid('wheel', PARTS.wheels, v.wheel)}
      <h4>${t('Color de llantas')}</h4><div class="muestras">${SWATCHES.map(c => `<button style="background:${c}" data-wc="${c}"></button>`).join('')}</div>
      <h4>${t('Ajustes visuales')}</h4>
      ${slider('Tamaño de llanta', 'wheelSize', 15, 20, 1, v.wheelSize, x => x + '"')}
      ${slider('Altura', 'rideHeight', -1, 1, 0.05, v.rideHeight, x => (x > 0 ? '+' : '') + x.toFixed(2))}
      ${slider('Camber visual', 'camber', 0, 10, 0.5, v.camber, x => x.toFixed(1) + '°')}
      ${slider('Polarizado', 'tint', 0, 1, 0.05, v.tint, x => Math.round(x * 100) + '%')}
      <h4>${t('Color de faros')}</h4><div class="muestras">${['#fff6e0', '#ffffff', '#cfe6ff', '#ffe07a', '#8ad8ff', '#ff9ad8'].map(c => `<button style="background:${c}" data-hl="${c}"></button>`).join('')}</div>
      <h4>${t('Neón debajo del auto')}</h4><div class="muestras"><button data-ug="" title="${t('Apagado')}" style="background:#222">✕</button>${['#ff3b6b', '#4dc3ff', '#5dff8a', '#ffb84d', '#a86bff', '#ffffff'].map(c => `<button style="background:${c}" data-ug="${c}"></button>`).join('')}</div>`;
    body.querySelectorAll<HTMLElement>('[data-part]').forEach(b => b.addEventListener('click', () => {
      clickSound();
      const key = b.dataset.part as keyof Visual;
      mutate(x => { (x.visual as unknown as Record<string, number>)[key] = Number(b.dataset.i); }, true);
      lookAt(key);
      renderTab();
    }));
    // la cámara va hacia la pieza apenas tocás su control (también con el mando)
    body.querySelectorAll<HTMLElement>('[data-part], [data-sl], [data-wc], [data-hl], [data-ug]').forEach(x => {
      const key = x.dataset.part ?? x.dataset.sl ?? (x.dataset.wc !== undefined ? 'wheel' : x.dataset.hl !== undefined ? 'headlight' : 'underglow');
      x.addEventListener('focus', () => lookAt(key));
      x.addEventListener('pointerdown', () => lookAt(key));
    });
    body.querySelectorAll<HTMLInputElement>('[data-sl]').forEach(inp => inp.addEventListener('input', () => {
      const k = inp.dataset.sl as 'wheelSize' | 'rideHeight' | 'camber' | 'tint';
      const val = Number(inp.value);
      (inp.nextElementSibling as HTMLElement).textContent = k === 'wheelSize' ? val + '"' : k === 'tint' ? Math.round(val * 100) + '%' : k === 'camber' ? val.toFixed(1) + '°' : (val > 0 ? '+' : '') + val.toFixed(2);
      mutate(x => { x.visual[k] = val; }, true);
    }));
    body.querySelectorAll<HTMLElement>('[data-wc]').forEach(b => b.addEventListener('click', () => { clickSound(); mutate(x => { x.visual.wheelColor = b.dataset.wc!; }, true); }));
    body.querySelectorAll<HTMLElement>('[data-hl]').forEach(b => b.addEventListener('click', () => { clickSound(); mutate(x => { x.visual.headlight = b.dataset.hl!; }, true); }));
    body.querySelectorAll<HTMLElement>('[data-ug]').forEach(b => b.addEventListener('click', () => { clickSound(); mutate(x => { x.visual.underglow = b.dataset.ug!; }, true); }));
  }

  function tabDecals(o: OwnedCar) {
    room.look(Math.PI / 2, 0.15, 8);
    const list = o.visual.decals;
    body.innerHTML = `<p class="suave" style="font-size:.85rem">${t('Hasta 8 vinilos. Elegí la forma, el lugar, la posición, el tamaño y la rotación.')}</p>
      ${list.map((d, i) => `
        <div class="vinilo">
          <div class="fila">
            <select data-d="${i}" data-k="shape">${PARTS.decals.map(n => `<option value="${n}" ${n === d.shape ? 'selected' : ''}>${t(n)}</option>`).join('')}</select>
            <select data-d="${i}" data-k="zone">${[['side', 'Costados'], ['hood', 'Capó'], ['roof', 'Techo']].map(([v, n]) => `<option value="${v}" ${v === d.zone ? 'selected' : ''}>${t(n)}</option>`).join('')}</select>
            <input type="color" data-d="${i}" data-k="color" value="${d.color}">
            ${d.shape === 'Número' || d.shape === 'Texto' ? `<input type="text" maxlength="10" data-d="${i}" data-k="text" value="${esc(d.text ?? '')}" style="width:6rem" placeholder="${t('Texto')}">` : ''}
          </div>
          <button class="btn chico btn-sec" data-del="${i}">✕</button>
          <div style="grid-column:1/-1">
            ${slider('Posición horizontal', `${i}:x`, 0, 1, 0.01, d.x, x => Math.round(x * 100) + '%')}
            ${slider('Posición vertical', `${i}:y`, 0, 1, 0.01, d.y, x => Math.round(x * 100) + '%')}
            ${slider('Escala', `${i}:scale`, 0, 1, 0.01, d.scale, x => Math.round(x * 100) + '%')}
            ${slider('Rotación', `${i}:rot`, -180, 180, 1, d.rot, x => Math.round(x) + '°')}
          </div>
        </div>`).join('')}
      <button class="btn btn-sec" data-add ${list.length >= 8 ? 'disabled' : ''}>+ ${t('Agregar vinilo')}</button>`;
    body.querySelector('[data-add]')?.addEventListener('click', () => {
      clickSound();
      mutate(x => { x.visual.decals.push({ shape: 'Franja', color: '#ffffff', x: 0.5, y: 0.5, scale: 0.4, rot: 0, zone: 'side' } as Decal); }, true);
      renderTab();
    });
    body.querySelectorAll<HTMLElement>('[data-del]').forEach(b => b.addEventListener('click', () => {
      clickSound(); mutate(x => { x.visual.decals.splice(Number(b.dataset.del), 1); }, true); renderTab();
    }));
    body.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-d]').forEach(inp => {
      const ev = inp.tagName === 'SELECT' ? 'change' : 'input';
      inp.addEventListener(ev, () => {
        const i = Number(inp.dataset.d), k = inp.dataset.k as 'shape' | 'zone' | 'color' | 'text';
        mutate(x => { (x.visual.decals[i] as unknown as Record<string, string>)[k] = inp.value; }, true);
        if (k === 'shape') renderTab();
        if (k === 'zone') lookDecal(inp.value);
      });
    });
    // al tocar los controles de un vinilo, la cámara mira su zona
    const lookDecal = (zone: string) => lookAt(zone === 'hood' ? 'hoodDecal' : zone);
    body.querySelectorAll<HTMLElement>('.vinilo').forEach((box, i) => {
      const aim = () => lookDecal(owned()?.visual.decals[i]?.zone ?? 'side');
      box.addEventListener('pointerdown', aim);
      box.addEventListener('focusin', aim);
    });
    body.querySelectorAll<HTMLInputElement>('[data-sl]').forEach(inp => inp.addEventListener('input', () => {
      const [i, k] = inp.dataset.sl!.split(':');
      const val = Number(inp.value);
      (inp.nextElementSibling as HTMLElement).textContent = k === 'rot' ? Math.round(val) + '°' : Math.round(val * 100) + '%';
      mutate(x => { (x.visual.decals[Number(i)] as unknown as Record<string, number>)[k] = val; }, true);
    }));
  }

  function curveChart(id: EngineId) {
    const c = el('canvas');
    c.width = 360; c.height = 120;
    c.style.width = '100%';
    const g = c.getContext('2d')!;
    const e = engineDef(id);
    const o = owned()!;
    const p = buildParams({ ...o, engine: id });
    const max = e.redline + (e.electric ? 0 : 400);
    let maxT = 0, maxP = 0;
    const pts: [number, number, number][] = [];
    for (let r = Math.max(500, e.idle); r <= max; r += 100) {
      const tq = curveTorque(p.engine, r) * (1 + p.engine.turboBoost);
      const kw = (tq * r) / 9549;
      pts.push([r, tq, kw]);
      maxT = Math.max(maxT, tq); maxP = Math.max(maxP, kw);
    }
    g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, 360, 120);
    const line = (k: 1 | 2, col: string, m: number) => {
      g.strokeStyle = col; g.lineWidth = 2.5; g.beginPath();
      pts.forEach(([r, ...v], i) => { const x = (r / max) * 350 + 5, y = 112 - (v[k - 1] / m) * 100; if (i) g.lineTo(x, y); else g.moveTo(x, y); });
      g.stroke();
    };
    line(1, '#4dc3ff', maxT * 1.05);
    line(2, '#ff3b6b', maxP * 1.05);
    g.fillStyle = '#4dc3ff'; g.font = '600 11px system-ui'; g.fillText(`${t('Torque')} ${Math.round(maxT)} Nm`, 8, 14);
    g.fillStyle = '#ff3b6b'; g.fillText(`${t('Potencia')} ${Math.round(maxP * 1.341)} hp`, 8, 28);
    g.fillStyle = 'rgba(255,255,255,.5)'; g.fillText(`${Math.round(max / 1000)}k rpm`, 318, 112);
    return c;
  }

  function tabEngine(o: OwnedCar) {
    room.look(0.3, 0.45, 7);
    body.innerHTML = `<p class="suave" style="font-size:.85rem">${t('Cualquier motor entra en cualquier auto. Cambia el peso, la curva de potencia, el sonido y cómo rinde en cada superficie.')}</p>`;
    for (const e of ENGINES) {
      const cur = o.engine === e.id;
      const card = el('div', 'tarjeta', `
        <div class="fila" style="justify-content:space-between"><b>${esc(t(e.name))}</b><span class="precio">${cur ? '✔ ' + t('Instalado') : money(e.price)}</span></div>
        <small>${esc(t(e.desc))}</small>
        <div class="grafico" style="margin:.5rem 0"></div>
        <div class="chips">${Object.entries(e.surface).map(([sf, m]) => `<span class="chip" style="color:${m > 1.02 ? 'var(--verde)' : m < 0.98 ? 'var(--rojo)' : 'inherit'}">${t(SURFACE_NAMES[sf as keyof typeof SURFACE_NAMES])} ${m > 1 ? '+' : ''}${Math.round((m - 1) * 100)}%</span>`).join('')}<span class="chip">${e.mass} kg</span></div>
        ${cur ? '' : `<button class="btn chico btn-pri" data-eng="${e.id}" style="margin-top:.6rem">${t('Instalar')} ${money(e.price)}</button>`}`);
      card.querySelector('.grafico')!.appendChild(curveChart(e.id));
      body.appendChild(card);
    }
    body.querySelectorAll<HTMLElement>('[data-eng]').forEach(b => {
      const id = b.dataset.eng as EngineId;
      b.addEventListener('mouseenter', () => { baseline = computeStats(o); const prev = o.engine; o.engine = id; header(); o.engine = prev; });
      b.addEventListener('mouseleave', () => { header(); baseline = null; });
      b.addEventListener('click', () => {
        const price = engineDef(id).price;
        if (save.money < price) { toast(t('No te alcanza el dinero'), 'bad'); return; }
        baseline = computeStats(o);
        updateSave(sv => { sv.money -= price; });
        mutate(x => { x.engine = id; if (engineDef(id).electric) x.tuning.finalDrive = carDef(x.carId).finalDrive; });
        sfx('money'); toast(t('Motor instalado'), 'ok'); renderTab();
      });
    });
  }

  function tabUpgrades(o: OwnedCar) {
    body.innerHTML = `<h4>${t('Mejoras')}</h4><div class="mejoras">${UPGRADES.map(u => {
      const lvl = o.upgrades[u], def = PARTS.upgrades[u];
      return `<div class="mejora"><b>${t(def.name)}</b><span class="niveles">${[1, 2, 3, 4].map(k => `<i class="${k <= lvl ? 'on' : ''}"></i>`).join('')}</span>
        <small>${t(def.desc)}</small>${lvl < 4 ? `<button class="btn chico btn-sec" data-up="${u}">${t('Nivel')} ${lvl + 1}: ${money(upgradeCost(u, lvl + 1))}</button>` : `<small>${t('Al máximo')}</small>`}</div>`;
    }).join('')}</div>
    <h4>${t('Neumáticos')}</h4><div class="mejoras">${(Object.keys(PARTS.tires) as TireCompound[]).map(k => {
      const ti = PARTS.tires[k];
      return `<div class="mejora"><b>${t(ti.name)}</b>${o.tires === k ? `<small>✔ ${t('Puestos')}</small>` : `<button class="btn chico btn-sec" data-tire="${k}">${ti.price ? money(ti.price) : t('Gratis')}</button>`}<small style="grid-column:1/-1">${t(ti.desc)}</small></div>`;
    }).join('')}</div>`;
    body.querySelectorAll<HTMLElement>('[data-up]').forEach(b => {
      const u = b.dataset.up as typeof UPGRADES[number];
      b.addEventListener('mouseenter', () => { baseline = computeStats(o); o.upgrades[u]++; header(); o.upgrades[u]--; });
      b.addEventListener('mouseleave', () => { baseline = null; header(); });
      b.addEventListener('click', () => {
        const cost = upgradeCost(u, o.upgrades[u] + 1);
        if (save.money < cost) { toast(t('No te alcanza el dinero'), 'bad'); return; }
        baseline = computeStats(o);
        updateSave(sv => { sv.money -= cost; });
        mutate(x => { x.upgrades[u]++; });
        sfx('money'); renderTab();
      });
    });
    body.querySelectorAll<HTMLElement>('[data-tire]').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.tire as TireCompound;
      const cost = PARTS.tires[k].price;
      if (save.money < cost) { toast(t('No te alcanza el dinero'), 'bad'); return; }
      baseline = computeStats(o);
      updateSave(sv => { sv.money -= cost; });
      mutate(x => { x.tires = k; });
      sfx('money'); renderTab();
    }));
  }

  function tabTuning(o: OwnedCar) {
    if (!baseline) baseline = computeStats(o);
    const tu = o.tuning;
    const r = TUNING_RANGES;
    const row = (label: string, k: keyof typeof TUNING_RANGES, fmt: (v: number) => string) =>
      `<div class="slider"><span>${t(label)}</span><input type="range" data-tu="${k}" min="${r[k][0]}" max="${r[k][1]}" step="${r[k][2]}" value="${tu[k]}"><b>${fmt(tu[k] as number)}</b></div>`;
    const psi = (v: number) => v.toFixed(1) + ' psi', deg = (v: number) => v.toFixed(1) + '°', lvl = (v: number) => v.toFixed(1), pct = (v: number) => Math.round(v * 100) + '%';
    const FMT: Record<string, (v: number) => string> = {
      pressureF: psi, pressureR: psi, camberF: deg, camberR: deg, toeF: v => v.toFixed(2) + '°', toeR: v => v.toFixed(2) + '°',
      springF: lvl, springR: lvl, damperF: lvl, damperR: lvl, arbF: lvl, arbR: lvl, finalDrive: v => v.toFixed(2), gearSpread: v => (v < 1 ? t('corta') + ' ' : v > 1 ? t('larga') + ' ' : '') + v.toFixed(2),
      diffLock: pct, steerAngle: v => Math.round(v) + '°', brakeBias: v => Math.round(v * 100) + '% ' + t('adel.'),
    };
    body.innerHTML = `
      <h4>${t('Neumáticos')}</h4>${row('Presión delantera', 'pressureF', psi)}${row('Presión trasera', 'pressureR', psi)}
      <h4>${t('Alineación')}</h4>${row('Camber delantero', 'camberF', deg)}${row('Camber trasero', 'camberR', deg)}${row('Convergencia del.', 'toeF', FMT.toeF)}${row('Convergencia tras.', 'toeR', FMT.toeR)}
      <h4>${t('Suspensión')}</h4>${row('Muelles delanteros', 'springF', lvl)}${row('Muelles traseros', 'springR', lvl)}${row('Amortiguadores del.', 'damperF', lvl)}${row('Amortiguadores tras.', 'damperR', lvl)}${row('Barra estabiliz. del.', 'arbF', lvl)}${row('Barra estabiliz. tras.', 'arbR', lvl)}
      <h4>${t('Caja y diferencial')}</h4>${row('Relación final', 'finalDrive', FMT.finalDrive)}${row('Escalonamiento', 'gearSpread', FMT.gearSpread)}
      <div class="segmento" style="margin:.4rem 0">${(['open', 'lsd', 'locked'] as const).map(d => `<button data-diff="${d}" class="${tu.diffType === d ? 'activo' : ''}">${t({ open: 'Abierto', lsd: 'Autoblocante', locked: 'Bloqueado' }[d])}</button>`).join('')}</div>
      ${row('Bloqueo del diferencial', 'diffLock', pct)}
      <h4>${t('Dirección y frenos')}</h4>${row('Ángulo de dirección', 'steerAngle', FMT.steerAngle)}${row('Reparto de frenada', 'brakeBias', FMT.brakeBias)}
      <div class="fila" style="margin-top:1rem"><button class="btn chico btn-sec" data-reset>${t('Valores de fábrica')}</button></div>`;
    body.querySelectorAll<HTMLInputElement>('[data-tu]').forEach(inp => inp.addEventListener('input', () => {
      const k = inp.dataset.tu as keyof typeof TUNING_RANGES;
      const v = Number(inp.value);
      (inp.nextElementSibling as HTMLElement).textContent = FMT[k](v);
      mutate(x => { (x.tuning as unknown as Record<string, number>)[k] = v; });
    }));
    body.querySelectorAll<HTMLElement>('[data-diff]').forEach(b => b.addEventListener('click', () => {
      clickSound(); mutate(x => { x.tuning.diffType = b.dataset.diff as Tuning['diffType']; }); renderTab();
    }));
    body.querySelector('[data-reset]')?.addEventListener('click', () => {
      clickSound(); mutate(x => { x.tuning = defaultTuning(carDef(x.carId)); }); renderTab();
    });
  }

  function tabSetups(o: OwnedCar) {
    body.innerHTML = `<p class="suave" style="font-size:.85rem">${t('Guardá distintos ajustes de tuning para este auto (por ejemplo, uno para asfalto y otro para tierra).')}</p>
      ${o.setups.map((st, i) => `<div class="vinilo"><b translate="no">${esc(st.name)}</b><span class="fila"><button class="btn chico btn-pri" data-load="${i}">${t('Cargar')}</button><button class="btn chico btn-sec" data-del="${i}">✕</button></span></div>`).join('') || `<p class="suave">${t('Todavía no guardaste ningún setup.')}</p>`}
      <div class="fila" style="margin-top:.8rem"><input type="text" maxlength="24" class="nombre-setup" placeholder="${t('Nombre del setup')}"><button class="btn chico btn-sec" data-save ${o.setups.length >= 6 ? 'disabled' : ''}>${t('Guardar el actual')}</button></div>`;
    body.querySelector('[data-save]')?.addEventListener('click', () => {
      const name = (body.querySelector('.nombre-setup') as HTMLInputElement).value.trim() || `Setup ${o.setups.length + 1}`;
      clickSound(); mutate(x => { x.setups.push({ name, tuning: { ...x.tuning } }); }); toast(t('Setup guardado'), 'ok'); renderTab();
    });
    body.querySelectorAll<HTMLElement>('[data-load]').forEach(b => b.addEventListener('click', () => {
      baseline = computeStats(o);
      clickSound(); mutate(x => { x.tuning = { ...x.setups[Number(b.dataset.load)].tuning }; }); toast(t('Setup cargado'), 'ok');
    }));
    body.querySelectorAll<HTMLElement>('[data-del]').forEach(b => b.addEventListener('click', () => {
      clickSound(); mutate(x => { x.setups.splice(Number(b.dataset.del), 1); }); renderTab();
    }));
  }

  s.addEventListener('click', e => {
    const tg = e.target as HTMLElement;
    if (tg.closest('[data-back]')) { clickSound(); go('menu'); return; }
    const tb = tg.closest<HTMLElement>('[data-tab]');
    if (tb) { clickSound(); tab = tb.dataset.tab as Tab; baseline = null; renderTab(); header(); }
  });
  refreshModel(true);
  header();
  renderTab();
  return () => { clearTimeout(rebuildTimer); room.dispose(); };
});

// ---------- color ----------
function hsvToRgb(h: number, s: number, v: number): [number, number, number] {
  const i = Math.floor(h * 6), f = h * 6 - i, p = v * (1 - s), q = v * (1 - f * s), tt = v * (1 - (1 - f) * s);
  const [r, g, b] = [[v, tt, p], [q, v, p], [p, v, tt], [p, q, v], [tt, p, v], [v, p, q]][i % 6];
  return [Math.round(r * 255), Math.round(g * 255), Math.round(b * 255)];
}
const rgbHex = ([r, g, b]: [number, number, number]) => '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join('');
function hexToHsv(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  const r = ((n >> 16) & 255) / 255, g = ((n >> 8) & 255) / 255, b = (n & 255) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [((h / 6) + 1) % 1, max ? d / max : 0, max];
}
