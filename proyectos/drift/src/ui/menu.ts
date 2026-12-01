import { clickSound, el, esc, go, money, registerScreen } from './dom.ts';
import { Showroom } from '../render/showroom.ts';
import { currentCar, save } from '../save.ts';
import { carDef } from '../data/index.ts';
import { computeStats } from '../car/stats.ts';
import { startMusic } from '../audio/audio.ts';
import { VERSION } from '../version.ts';

registerScreen('menu', root => {
  const s = el('div', 'pantalla');
  const view = el('div', 'fondo-3d');
  s.appendChild(view);
  const car = currentCar();
  const st = computeStats(car);
  const ui = el('div', 'pantalla menu-principal capa', `
    <h1 class="logo">Derrape<span>Rutas del mundo</span><small>DRIFT · 10 PAÍSES · ONLINE</small></h1>
    <div class="menu-botones">
      <button class="btn btn-pri" data-go="career">🏆 Modo carrera</button>
      <button class="btn" data-go="play">🌎 Elegir pista</button>
      <button class="btn" data-go="online">🌐 Online</button>
      <button class="btn" data-go="garage">🔧 Garage</button>
      <button class="btn" data-go="controls">🎮 Controles</button>
      <button class="btn" data-go="options">⚙ Opciones</button>
    </div>
    <div class="menu-pie"><span><b>${money(save.money)}</b></span><span translate="no">${esc(carDef(car.carId).name)} · <span class="clase clase-${st.cls}">${st.cls}</span> ${st.pi}</span></div>
    <div class="version" translate="no">versión: ${VERSION}</div>`);
  s.appendChild(ui);
  root.appendChild(s);
  const room = new Showroom(view, { offsetX: -2.6 });
  room.setCar(car);
  startMusic();
  ui.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest<HTMLElement>('[data-go]');
    if (!b) return;
    clickSound();
    go(b.dataset.go!);
  });
  return () => room.dispose();
});
