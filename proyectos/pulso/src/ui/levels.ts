import { animatedBackground, clickSound, el, esc, go, modal, pickFile, registerScreen, toast } from './dom.ts';
import { DIFFICULTY, OFFICIAL } from '../level/official.ts';
import { deleteMyLevel, getRecord, listMyLevels, newLevelKey, saveMyLevel } from '../storage.ts';
import { getSong } from '../audio/songs.ts';
import { parseLevel } from '../level/schema.ts';
import { GameSession } from '../game/session.ts';
import type { LevelData } from '../engine/types.ts';
import { SPEED_LABEL } from '../engine/constants.ts';

let lastIndex = 0;

registerScreen('levels', (root, params) => {
  const p = (params ?? {}) as { tab?: 'oficiales' | 'mios'; index?: number };
  let tab = p.tab ?? 'oficiales';
  let index = p.index ?? lastIndex;
  const s = el('div', 'pantalla niveles', `
    <div class="barra-sup capa">
      <button class="volver" data-a="volver">←</button>
      <h2>Niveles</h2>
      <div class="pestanas">
        <button data-tab="oficiales">Oficiales</button>
        <button data-tab="mios">Mis niveles</button>
      </div>
    </div>
    <div class="cuerpo capa" style="flex:1;display:flex;flex-direction:column;min-height:0"></div>`);
  root.appendChild(s);
  const body = s.querySelector('.cuerpo') as HTMLElement;
  const colors = (): [string, string] => {
    if (tab !== 'oficiales') return ['#141a2e', '#3a4670'];
    const lv = OFFICIAL[index].level;
    return [lv.meta.colors.bg, lv.meta.colors.ground];
  };
  const stopBg = animatedBackground(s, colors);

  function render() {
    s.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('activo', b.getAttribute('data-tab') === tab));
    if (tab === 'oficiales') renderOfficial(); else renderMine();
  }

  function renderOfficial() {
    const { level, key, num } = OFFICIAL[index];
    const m = level.meta;
    const d = DIFFICULTY[m.difficulty ?? 'normal'];
    const rec = getRecord(key);
    const coinCount = level.objects.filter(o => o.type === 'coin').length;
    body.innerHTML = `
      <div class="carrusel">
        <button class="flecha" data-a="prev">‹</button>
        <div class="tarjeta-nivel" style="--color:${m.colors.ground}">
          <div class="num">NIVEL ${num} / ${OFFICIAL.length}</div>
          <h3 translate="no">${esc(m.name)}</h3>
          <span class="dificultad" style="color:${d.color}"><span class="cara" style="background:${d.color}">${d.face}</span>${d.label}</span>
          <p class="desc">${esc(m.description ?? '')}</p>
          <div class="monedas">${Array.from({ length: coinCount }, (_, i) => `<span class="moneda ${rec.coins & (1 << i) ? 'tiene' : ''}"></span>`).join('')}</div>
          <div class="barras-record">
            <label>Normal <span class="barra"><i style="width:${rec.best}%"></i></span> ${rec.best}%</label>
            <label>Práctica <span class="barra verde"><i style="width:${rec.practiceBest}%"></i></span> ${rec.practiceBest}%</label>
          </div>
          <p class="cancion">♪ ${esc(getSong(m.songId)?.name ?? m.songId)} · ${SPEED_LABEL[m.speed]} · ${rec.attempts} intentos ${rec.completed ? '· ✔ completado' : ''}</p>
          <div class="fila-botones">
            <button class="btn" data-a="jugar">▶ Jugar</button>
            <button class="btn btn-sec" data-a="practica">Práctica</button>
            <button class="btn btn-sec" data-a="editar" title="Abrir una copia en el editor">✎</button>
          </div>
        </div>
        <button class="flecha" data-a="next">›</button>
      </div>
      <div class="puntos-carrusel">${OFFICIAL.map((_, i) => `<i class="${i === index ? 'activo' : ''}"></i>`).join('')}</div>`;
  }

  function renderMine() {
    const mine = listMyLevels();
    body.innerHTML = `
      <div class="fila-botones" style="margin:0 0 1rem">
        <button class="btn" data-a="nuevo">+ Nuevo nivel</button>
        <button class="btn btn-sec" data-a="importar">⇪ Importar .json</button>
      </div>
      <div class="lista-mis">
        ${mine.length ? '' : '<p style="text-align:center;color:var(--suave)">Todavía no tienes niveles. Crea uno con el editor.</p>'}
        ${mine.map(l => {
          const rec = getRecord(l.key);
          return `<div class="fila-nivel">
            <div class="info"><b translate="no">${esc(l.data.meta.name)}
              <span class="chip ${l.data.meta.verified ? '' : 'no'}">${l.data.meta.verified ? 'VERIFICADO' : 'SIN VERIFICAR'}</span></b>
              <small>por ${esc(l.data.meta.author)} · ${l.data.objects.length} objetos · récord ${rec.best}%</small></div>
            <button class="btn btn-chico" data-a="jugar-mio" data-k="${l.key}">▶</button>
            <button class="btn btn-sec btn-chico" data-a="editar-mio" data-k="${l.key}">✎</button>
            <button class="btn btn-sec btn-chico" data-a="borrar-mio" data-k="${l.key}">🗑</button>
          </div>`;
        }).join('')}
      </div>`;
  }

  const move = (d: number) => {
    index = (index + d + OFFICIAL.length) % OFFICIAL.length;
    lastIndex = index;
    clickSound();
    render();
  };

  s.addEventListener('click', async e => {
    const t = (e.target as HTMLElement).closest('[data-a], [data-tab]') as HTMLElement | null;
    if (!t) return;
    if (t.dataset.tab) { tab = t.dataset.tab as typeof tab; clickSound(); render(); return; }
    const a = t.dataset.a;
    const k = t.dataset.k;
    switch (a) {
      case 'volver': clickSound(); go('menu'); break;
      case 'prev': move(-1); break;
      case 'next': move(1); break;
      case 'jugar': case 'practica': {
        const o = OFFICIAL[index];
        go('play', { level: o.level, key: o.key, practice: a === 'practica', back: { screen: 'levels', params: { tab: 'oficiales', index } } });
        break;
      }
      case 'editar': {
        const o = OFFICIAL[index];
        const copy: LevelData = structuredClone(o.level);
        copy.meta.name = o.level.meta.name + ' (copia)';
        copy.meta.verified = false;
        go('editor', { level: copy, key: newLevelKey() });
        break;
      }
      case 'nuevo': go('editor', {}); break;
      case 'importar': {
        const text = await pickFile();
        if (!text) return;
        const r = parseLevel(text);
        if (!r.ok) { toast(r.error, true); return; }
        r.level.meta.verified = false;
        saveMyLevel(newLevelKey(), r.level);
        toast('Nivel importado.');
        render();
        break;
      }
      case 'jugar-mio': {
        const l = listMyLevels().find(x => x.key === k);
        if (l) go('play', { level: l.data, key: l.key, practice: false, back: { screen: 'levels', params: { tab: 'mios' } } });
        break;
      }
      case 'editar-mio': {
        const l = listMyLevels().find(x => x.key === k);
        if (l) go('editor', { level: l.data, key: l.key });
        break;
      }
      case 'borrar-mio':
        modal(`<h3>¿Borrar este nivel?</h3><p style="color:var(--suave)">No se puede deshacer.</p>
          <div class="fila-botones"><button class="btn btn-peligro" data-a="si">Borrar</button><button class="btn btn-sec" data-a="no">Cancelar</button></div>`,
          act => { if (act === 'si' && k) { deleteMyLevel(k); render(); } });
        break;
    }
  });

  const onKey = (e: KeyboardEvent) => {
    if (tab !== 'oficiales') return;
    if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'Enter') (s.querySelector('[data-a="jugar"]') as HTMLElement)?.click();
    else if (e.key === 'Escape') go('menu');
  };
  window.addEventListener('keydown', onKey);
  render();
  return () => { stopBg(); window.removeEventListener('keydown', onKey); };
});

// Pantalla de juego (un jugador)
registerScreen('play', (root, params) => {
  const p = params as { level: LevelData; key: string; practice: boolean; back: { screen: string; params?: unknown } };
  const session = new GameSession(root, {
    level: p.level,
    recordKey: p.key,
    practice: p.practice,
    onExit: () => go(p.back.screen, p.back.params),
  });
  return () => session.destroy();
});
