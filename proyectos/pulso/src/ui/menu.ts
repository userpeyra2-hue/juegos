import { animatedBackground, clickSound, el, go, registerScreen } from './dom.ts';
import { music } from '../audio/music.ts';
import { settings } from '../storage.ts';
import { keyLabel, t } from '../i18n.ts';

function footer() {
  const jump = settings.keys.jump.filter(Boolean).map(keyLabel);
  if (settings.keyClick) jump.push(t('clic'));
  const pause = ['Esc', ...(settings.keys.pause && settings.keys.pause !== 'Escape' ? [keyLabel(settings.keys.pause)] : [])];
  return `${jump.join(' / ')} ${t('para saltar')} · ${pause.join(' / ')} ${t('para pausar')}`;
}

registerScreen('menu', root => {
  const s = el('div', 'pantalla menu', `
    <h1 class="titulo capa">Pulso<br>Neón<small>ritmo · salto · luz</small></h1>
    <div class="menu-botones capa">
      <button class="btn grande" data-go="levels">▶ JUGAR</button>
      <button class="btn btn-sec" data-go="editor">✎ Editor</button>
      <button class="btn btn-sec" data-go="online">🌐 Online</button>
      <button class="btn btn-sec" data-go="customize">◆ Íconos</button>
      <button class="btn btn-sec" data-go="options">⚙ Opciones</button>
    </div>
    <p class="menu-pie" translate="no">${footer()}</p>`);
  root.appendChild(s);
  const stop = animatedBackground(s);
  s.addEventListener('click', e => {
    const b = (e.target as HTMLElement).closest('[data-go]');
    if (!b) return;
    music.ensure();
    clickSound();
    go(b.getAttribute('data-go')!);
  });
  return stop;
});
