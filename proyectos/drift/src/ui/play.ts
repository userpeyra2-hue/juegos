// Pantalla de carrera (envuelve RaceSession) y la escalera del modo carrera.
import { clickSound, el, esc, go, money, registerScreen, toast } from './dom.ts';
import { RaceSession, MODE_NAMES, type RaceResult } from '../game/race.ts';
import { currentCar, save, updateSave } from '../save.ts';
import { CAREER_ORDER, careerDifficulty, careerEvents, freeReward, isUnlocked, passes, recordCareer, rewardFor } from '../game/career.ts';
import { trackDef } from '../data/index.ts';
import { GRADE_COLORS } from '../game/scoring.ts';
import { sfx } from '../audio/audio.ts';
import type { GameMode } from '../types.ts';
import { t } from '../i18n.ts';

/** `country`: en el modo carrera, el país del evento (la pista puede ser la icónica de ese país) */
export interface PlayParams { trackId: string; reversed: boolean; mode: GameMode; laps: number; career?: number; country?: string; back?: string }

registerScreen('race', (root, params) => {
  const p = params as unknown as PlayParams;
  const def = trackDef(p.trackId);
  const cid = p.country ?? p.trackId;
  const careerLabel = p.career !== undefined ? `${t('Carrera')} · ${def.flag} ${def.country} · ${t(careerEvents(cid)[p.career].name)}` : undefined;
  const session = new RaceSession(root, {
    trackId: p.trackId, reversed: p.reversed, mode: p.mode, laps: p.laps, car: currentCar(), name: save.name, careerLabel,
    difficulty: p.career !== undefined ? careerDifficulty(cid, p.career) : 0.5,
    onExit: (r: RaceResult | null, retry: boolean) => {
      if (r?.finished) reward(p, r);
      if (retry) go('race', params);
      else go(p.back ?? (p.career !== undefined ? 'career' : 'play'), { trackId: p.trackId });
    },
  });
  // mostrar el premio en la ventana de resultados apenas aparezca
  const timer = setInterval(() => {
    const box = session.resultBox?.querySelector('.premio');
    if (!box || box.textContent) return;
    const r = session.result();
    if (p.career !== undefined) {
      const prev = save.career[cid]?.[p.career];
      const gain = !prev || rewardFor(cid, r.grade) > rewardFor(cid, prev) ? rewardFor(cid, r.grade) - (prev ? rewardFor(cid, prev) : 0) : 0;
      box.textContent = passes(r.grade) ? `${t('¡Evento aprobado!')} +${money(gain)}` : `${t(p.mode === 'race' ? 'Tenés que llegar entre los 3 primeros para aprobar.' : 'Necesitás nota B o mejor para aprobar.')} +${money(gain)}`;
    } else if (p.mode !== 'free') box.textContent = `+${money(freeReward(r.grade))}`;
  }, 300);
  return () => { clearInterval(timer); session.dispose(); };
});

function reward(p: PlayParams, r: RaceResult) {
  if (p.career !== undefined) {
    const res = recordCareer(p.country ?? p.trackId, p.career, r.grade);
    if (res.money > 0) { sfx('money'); toast(`+${money(res.money)}`, 'ok'); }
    if (res.unlocked) {
      const d = trackDef(res.unlocked);
      setTimeout(() => toast(`${t('¡Desbloqueaste')} ${d.flag} ${d.country}!`, 'ok'), 600);
    }
  } else if (p.mode !== 'free') {
    const m = freeReward(r.grade);
    updateSave(s => { s.money += m; });
  }
}

registerScreen('career', root => {
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${t('Modo carrera')}</h2><span class="dinero">${money(save.money)}</span></div>
    <div class="contenido capa"><p class="suave" style="margin-bottom:1rem">${t('Aprobá 2 de los 4 eventos de un país para desbloquear el siguiente. En las carreras tenés que llegar entre los 3 primeros; cuanto mejor el puesto, más dinero. La gran final de cada país es en un lugar icónico.')}</p><div class="escalera"></div></div>`);
  root.appendChild(s);
  const grid = s.querySelector('.escalera')!;
  CAREER_ORDER.forEach((id, k) => {
    const def = trackDef(id);
    const open = isUnlocked(id);
    const res = save.career[id] ?? {};
    const card = el('div', 'tarjeta pais' + (open ? '' : ' bloqueado'), `
      <div class="fila"><span class="bandera">${def.flag}</span><div><b>${k + 1}. ${esc(def.country)}</b><br><small translate="no">${esc(def.name)}</small></div></div>
      ${careerEvents(id).map((ev, i) => `
        <button class="evento${ev.track ? ' final' : ''}" data-ev="${id}:${i}" ${open ? '' : 'disabled'}>
          <span>${ev.track ? '🏆 ' : ''}${esc(t(ev.name))}${ev.track ? ` · <span translate="no">${esc(trackDef(ev.track).name)}</span>` : ''}<br><small>${t('Premio')}: ${money(rewardFor(id, 'B'))} – ${money(rewardFor(id, 'S'))}</small></span>
          <span class="notita" style="color:${res[i] ? GRADE_COLORS[res[i]] : 'var(--suave)'}">${res[i] ?? (open ? '·' : '🔒')}</span>
        </button>`).join('')}`);
    grid.appendChild(card);
  });
  s.addEventListener('click', e => {
    const target = e.target as HTMLElement;
    if (target.closest('[data-back]')) { clickSound(); go('menu'); return; }
    const b = target.closest<HTMLElement>('[data-ev]');
    if (!b) return;
    clickSound();
    const [id, i] = b.dataset.ev!.split(':');
    const ev = careerEvents(id)[Number(i)];
    go('race', { trackId: ev.track ?? id, reversed: ev.reversed, mode: ev.mode, laps: ev.laps, career: Number(i), country: id, back: 'career' } satisfies PlayParams);
  });
});

export { MODE_NAMES };
