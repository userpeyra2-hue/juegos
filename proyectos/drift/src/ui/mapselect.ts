// Elegir pista en un globo terráqueo de puntos, con variante, modo y vueltas.
import { clickSound, el, esc, go, money, registerScreen, toast } from './dom.ts';
import { COUNTRY_TRACKS, SURFACE_NAMES, TIME_NAMES, TRACKS, trackDef } from '../data/index.ts';
import { landDots } from '../data/world.ts';
import { isUnlocked } from '../game/career.ts';
import { Track } from '../track/track.ts';
import { recordKey, save } from '../save.ts';
import { fmtTime, MODE_NAMES } from '../game/race.ts';
import type { GameMode, Surface } from '../types.ts';
import type { PlayParams } from './play.ts';
import { t } from '../i18n.ts';

const MODES: { id: GameMode; desc: string }[] = [
  { id: 'race', desc: 'Contra 5 pilotos de la IA' },
  { id: 'free', desc: 'Sin tiempo ni presión' },
  { id: 'driftattack', desc: 'Sumá puntos de drift' },
  { id: 'timeattack', desc: 'Contra el reloj y tu fantasma' },
  { id: 'tandem', desc: 'Seguí de cerca a la IA' },
];

const infoCache = new Map<string, { length: number; surfaces: [Surface, number][]; zones: number }>();
function trackInfo(id: string) {
  let i = infoCache.get(id);
  if (i) return i;
  const tr = new Track(trackDef(id));
  const counts = new Map<Surface, number>();
  for (let k = 0; k < tr.n; k++) counts.set(tr.surfaceAt(k), (counts.get(tr.surfaceAt(k)) ?? 0) + 1);
  i = { length: tr.length, surfaces: [...counts.entries()].sort((a, b) => b[1] - a[1]).map(([s, c]) => [s, c / tr.n]), zones: tr.zones.length };
  infoCache.set(id, i);
  return i;
}

let lastSel = 'ar';
let lastMode: GameMode = 'race';
let lastRev = false;

registerScreen('play', (root, params) => {
  let sel = (params.trackId as string) || lastSel;
  let mode = lastMode, reversed = lastRev;
  let laps = trackDef(sel).laps;
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${t('Elegir pista')}</h2><span class="dinero">${money(save.money)}</span></div>
    <div class="mapa-mundo capa">
      <div class="globo"><canvas></canvas></div>
      <div class="ficha-pista"></div>
    </div>`);
  root.appendChild(s);
  const canvas = s.querySelector('.globo canvas') as HTMLCanvasElement;
  const panel = s.querySelector('.ficha-pista') as HTMLElement;

  // ---------- globo ----------
  let rotLon = -60, rotLat = -10, targetLon = rotLon, targetLat = rotLat;
  let drag = false, lx = 0, ly = 0, moved = 0;
  const dotsList = landDots();
  const project = (lon: number, lat: number, R: number, cx: number, cy: number) => {
    const l = ((lon - rotLon) * Math.PI) / 180, p = (lat * Math.PI) / 180, p0 = (rotLat * Math.PI) / 180;
    const x = Math.cos(p) * Math.sin(l);
    const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l);
    const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l);
    return { x: cx + x * R, y: cy - y * R, vis: z > 0, z };
  };
  const focusOn = (id: string) => { const d = trackDef(id); if (d.id === 'test') return; targetLon = d.lon; targetLat = Math.max(-40, Math.min(50, d.lat)); };
  focusOn(sel);
  rotLon = targetLon + 40; rotLat = targetLat;
  let raf = 0;
  const draw = (now: number) => {
    raf = requestAnimationFrame(draw);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== W * dpr) { canvas.width = W * dpr; canvas.height = H * dpr; }
    const g = canvas.getContext('2d')!;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    if (!drag) {
      let dl = targetLon - rotLon;
      while (dl > 180) dl -= 360;
      while (dl < -180) dl += 360;
      rotLon += dl * 0.06;
      rotLat += (targetLat - rotLat) * 0.06;
    }
    const R = Math.min(W, H) * 0.42, cx = W / 2, cy = H / 2;
    const grd = g.createRadialGradient(cx - R * 0.3, cy - R * 0.3, R * 0.1, cx, cy, R);
    grd.addColorStop(0, '#1d3157'); grd.addColorStop(1, '#0a1222');
    g.fillStyle = grd; g.beginPath(); g.arc(cx, cy, R, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(77,195,255,.35)'; g.lineWidth = 1.5; g.stroke();
    // meridianos y paralelos
    g.strokeStyle = 'rgba(255,255,255,.05)';
    for (let lon = -180; lon < 180; lon += 30) {
      g.beginPath(); let first = true;
      for (let lat = -90; lat <= 90; lat += 5) { const p = project(lon, lat, R, cx, cy); if (!p.vis) { first = true; continue; } if (first) g.moveTo(p.x, p.y); else g.lineTo(p.x, p.y); first = false; }
      g.stroke();
    }
    for (const [lon, lat] of dotsList) {
      const p = project(lon, lat, R, cx, cy);
      if (!p.vis) continue;
      g.fillStyle = `rgba(120, 200, 255, ${0.25 + p.z * 0.55})`;
      g.fillRect(p.x - 1.3, p.y - 1.3, 2.6, 2.6);
    }
    // marcadores
    for (const d of COUNTRY_TRACKS) {
      const p = project(d.lon, d.lat, R, cx, cy);
      if (!p.vis) continue;
      const open = isUnlocked(d.id);
      const active = d.id === (trackDef(sel).parent ?? sel);
      const pulse = active ? 4 + Math.sin(now / 200) * 2 : 0;
      g.fillStyle = active ? '#ff3b6b' : open ? '#ffb84d' : '#6a7186';
      g.beginPath(); g.arc(p.x, p.y, 6 + pulse * 0.4, 0, Math.PI * 2); g.fill();
      if (active) { g.strokeStyle = 'rgba(255,59,107,.6)'; g.lineWidth = 2; g.beginPath(); g.arc(p.x, p.y, 12 + pulse, 0, Math.PI * 2); g.stroke(); }
      g.font = '700 12px system-ui'; g.fillStyle = '#fff'; g.textAlign = 'left';
      g.fillText(`${open ? '' : '🔒 '}${d.flag} ${d.country}`, p.x + 10, p.y + 4);
    }
  };
  raf = requestAnimationFrame(draw);
  canvas.addEventListener('pointerdown', e => { drag = true; lx = e.clientX; ly = e.clientY; moved = 0; });
  const onMove = (e: PointerEvent) => {
    if (!drag) return;
    rotLon -= (e.clientX - lx) * 0.35;
    rotLat = Math.max(-70, Math.min(70, rotLat + (e.clientY - ly) * 0.35));
    moved += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly);
    lx = e.clientX; ly = e.clientY;
    targetLon = rotLon; targetLat = rotLat;
  };
  const onUp = (e: PointerEvent) => {
    if (!drag) return;
    drag = false;
    if (moved > 6) return;
    // clic: ¿cerca de un marcador?
    const r = canvas.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const R = Math.min(r.width, r.height) * 0.42;
    for (const d of COUNTRY_TRACKS) {
      const p = project(d.lon, d.lat, R, r.width / 2, r.height / 2);
      if (p.vis && Math.hypot(p.x - x, p.y - y) < 16) { select(d.id); return; }
    }
  };
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);

  // ---------- panel ----------
  function select(id: string) {
    sel = id;
    lastSel = id;
    laps = trackDef(id).laps;
    focusOn(id);
    clickSound();
    render();
  }
  function render() {
    const d = trackDef(sel);
    const open = isUnlocked(sel);
    const info = trackInfo(sel);
    const rec = save.records[recordKey(sel, reversed, mode)];
    panel.innerHTML = `
      <div class="tarjeta">
        <div class="lista-paises">${TRACKS.map(x => `<button data-t="${x.id}" class="${x.id === sel ? 'activo' : ''} ${isUnlocked(x.id) ? '' : 'bloqueado'} ${x.parent ? 'iconica' : ''}">${x.flag} ${x.parent ? `🏆 <span translate="no">${esc(x.name)}</span>` : esc(t(x.country))}</button>`).join('')}</div>
      </div>
      <div class="tarjeta">
        <div class="fila"><span class="bandera">${d.flag}</span><div><h2 translate="no">${esc(d.name)}</h2><small>${esc(t(d.country))}</small></div></div>
        <p style="margin:.6rem 0">${esc(t(d.desc))}</p>
        <div class="chips">
          <span class="chip">🕒 ${esc(t(TIME_NAMES[d.time]))}</span>
          <span class="chip">📏 ${(info.length / 1000).toFixed(2)} km</span>
          <span class="chip">🌀 ${info.zones} ${t('zonas de drift')}</span>
          ${info.surfaces.map(([s, f]) => `<span class="chip">${esc(t(SURFACE_NAMES[s]))} ${Math.round(f * 100)}%</span>`).join('')}
        </div>
      </div>
      ${open ? `
      <div class="tarjeta">
        <h3>${t('Recorrido')}</h3>
        <div class="segmento"><button data-rev="0" class="${reversed ? '' : 'activo'}">${t('Normal')}</button><button data-rev="1" class="${reversed ? 'activo' : ''}">${t('Invertido')}</button></div>
        <h3 style="margin-top:1rem">${t('Modo')}</h3>
        <div class="modos-lista">${MODES.map(m => `<button data-mode="${m.id}" class="${m.id === mode ? 'activo' : ''}"><b>${t(MODE_NAMES[m.id])}</b><small>${t(m.desc)}</small></button>`).join('')}</div>
        ${mode !== 'free' ? `<div class="opcion" style="margin-top:.6rem"><span>${t('Vueltas')}</span><span class="fila"><button class="btn chico" data-laps="-1">−</button><b>${laps}</b><button class="btn chico" data-laps="1">+</button></span></div>` : ''}
        <p class="record">${rec ? `${t('Récord')}: ${rec.score ? `<b>${rec.score.toLocaleString()}</b> ${t('pts')}` : ''} ${rec.lap && isFinite(rec.lap) ? `· ${t('vuelta')} <b>${fmtTime(rec.lap)}</b>` : ''} ${rec.grade ? `· ${t('nota')} <b>${rec.grade}</b>` : ''}` : t('Todavía no corriste acá.')}</p>
      </div>
      <button class="btn btn-pri" data-go style="font-size:1.15rem">▶ ${t('CORRER')}</button>` : `
      <div class="tarjeta"><p>🔒 ${t('Desbloqueá este país en el modo carrera.')}</p><button class="btn btn-sec" data-career>${t('Ir al modo carrera')}</button></div>`}`;
  }
  render();
  s.addEventListener('click', e => {
    const tg = e.target as HTMLElement;
    if (tg.closest('[data-back]')) { clickSound(); go('menu'); return; }
    const tb = tg.closest<HTMLElement>('[data-t]');
    if (tb) { select(tb.dataset.t!); return; }
    const rb = tg.closest<HTMLElement>('[data-rev]');
    if (rb) { reversed = rb.dataset.rev === '1'; lastRev = reversed; clickSound(); render(); return; }
    const mb = tg.closest<HTMLElement>('[data-mode]');
    if (mb) { mode = mb.dataset.mode as GameMode; lastMode = mode; clickSound(); render(); return; }
    const lb = tg.closest<HTMLElement>('[data-laps]');
    if (lb) { laps = Math.max(1, Math.min(10, laps + Number(lb.dataset.laps))); clickSound(); render(); return; }
    if (tg.closest('[data-career]')) { clickSound(); go('career'); return; }
    if (tg.closest('[data-go]')) {
      if (!isUnlocked(sel)) { toast(t('Pista bloqueada'), 'bad'); return; }
      clickSound();
      go('race', { trackId: sel, reversed, mode, laps: mode === 'tandem' ? Math.min(laps, 2) : laps, back: 'play' } satisfies PlayParams);
    }
  });
  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
  };
});
