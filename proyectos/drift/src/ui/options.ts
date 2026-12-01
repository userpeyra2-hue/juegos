import { clickSound, el, esc, go, modal, registerScreen, toast } from './dom.ts';
import { resetSave, save, saveSettings, settings, updateSave, type Settings } from '../save.ts';
import { applyQuality } from '../render/renderer.ts';
import { applyVolumes } from '../audio/audio.ts';
import { lang, LANGS, setLang, t, type Lang } from '../i18n.ts';

registerScreen('options', root => {
  const s = el('div', 'pantalla', `
    <div class="barra-sup capa"><button class="volver" data-back>←</button><h2>${t('Opciones')}</h2></div>
    <div class="contenido capa"><div class="dos-col">
      <div>
        <div class="tarjeta"><h3>${t('Gráficos')}</h3>
          <div class="opcion"><span>${t('Calidad')}<small>${t('Densidad de objetos, sombras y antialias (algunos cambios se aplican al reiniciar la página).')}</small></span>
            <select data-k="quality"><option value="low">${t('Baja')}</option><option value="medium">${t('Media')}</option><option value="high">${t('Alta')}</option></select></div>
          <div class="opcion"><span>${t('Resolución')}</span><span><input type="range" min="0.5" max="1" step="0.05" data-k="resScale"> <b class="v-res"></b></span></div>
          <div class="opcion"><span>${t('Sombras')}</span><input type="checkbox" data-k="shadows"></div>
          <div class="opcion"><span>${t('FPS máximos')}</span><select data-k="fpsMax"><option value="30">30</option><option value="60">60</option><option value="120">120</option><option value="144">144</option><option value="0">${t('Sin límite')}</option></select></div>
        </div>
        <div class="tarjeta"><h3>${t('Audio')}</h3>
          <div class="opcion"><span>${t('General')}</span><input type="range" min="0" max="1" step="0.05" data-k="volMaster"></div>
          <div class="opcion"><span>${t('Música')}</span><input type="range" min="0" max="1" step="0.05" data-k="volMusic"></div>
          <div class="opcion"><span>${t('Motor')}</span><input type="range" min="0" max="1" step="0.05" data-k="volEngine"></div>
          <div class="opcion"><span>${t('Efectos')}</span><input type="range" min="0" max="1" step="0.05" data-k="volSfx"></div>
        </div>
      </div>
      <div>
        <div class="tarjeta"><h3>${t('Conducción')}</h3>
          <div class="opcion"><span>${t('Manejo arcade')}<small>${t('Más agarre y el auto va hacia donde apuntás. Para doblar cerrado, mantené derrapar mientras girás: cuanto más largo el derrape, más turbo al soltar. Apagado = simulación.')}</small></span><input type="checkbox" data-k="arcade"></div>
          <div class="opcion"><span>${t('Caja automática')}<small>${t('Con caja manual se usan las teclas de cambios y el embrague (clutch kick).')}</small></span><input type="checkbox" data-k="autoGear"></div>
          <div class="opcion"><span>${t('Contravolante asistido')}<small>${t('Las ruedas delanteras apuntan solas hacia donde desliza el auto. Ideal para jugar con teclado.')}</small></span><span><input type="range" min="0" max="1" step="0.05" data-k="countersteer"> <b class="v-cs"></b></span></div>
          <div class="opcion"><span>${t('Minimapa')}</span><input type="checkbox" data-k="showMinimap"></div>
          <div class="opcion"><span>${t('Fantasma de tu mejor vuelta')}</span><input type="checkbox" data-k="showGhost"></div>
        </div>
        <div class="tarjeta"><h3>${t('Jugador')}</h3>
          <div class="opcion"><span>${t('Nombre')}</span><input type="text" maxlength="16" class="nombre" value="${esc(save.name)}" translate="no"></div>
          <div class="opcion"><span>🌐 ${t('Idioma')}</span><select class="idioma" translate="no">${(Object.keys(LANGS) as Lang[]).map(l => `<option value="${l}" ${l === lang ? 'selected' : ''}>${LANGS[l]}</option>`).join('')}</select></div>
          <div class="opcion"><span>${t('Borrar la partida')}<small>${t('Dinero, autos, carrera y récords vuelven a cero.')}</small></span><button class="btn chico btn-sec" data-wipe>${t('Borrar')}</button></div>
        </div>
      </div>
    </div></div>`);
  root.appendChild(s);
  const res = s.querySelector('.v-res') as HTMLElement, cs = s.querySelector('.v-cs') as HTMLElement;
  const show = () => { res.textContent = Math.round(settings.resScale * 100) + '%'; cs.textContent = Math.round(settings.countersteer * 100) + '%'; };
  s.querySelectorAll<HTMLInputElement | HTMLSelectElement>('[data-k]').forEach(inp => {
    const k = inp.dataset.k as keyof Settings;
    const v = settings[k];
    if (inp instanceof HTMLInputElement && inp.type === 'checkbox') inp.checked = v as boolean;
    else inp.value = String(v);
    inp.addEventListener(inp.tagName === 'SELECT' ? 'change' : 'input', () => {
      let val: unknown = inp instanceof HTMLInputElement && inp.type === 'checkbox' ? inp.checked : inp.value;
      if (k !== 'quality' && typeof val === 'string') val = Number(val);
      saveSettings({ [k]: val } as Partial<Settings>);
      applyQuality();
      applyVolumes();
      show();
    });
  });
  show();
  const nombre = s.querySelector('.nombre') as HTMLInputElement;
  nombre.addEventListener('change', () => updateSave(sv => { sv.name = nombre.value.trim().slice(0, 16) || sv.name; }));
  (s.querySelector('.idioma') as HTMLSelectElement).addEventListener('change', e => setLang((e.target as HTMLSelectElement).value as Lang));
  s.querySelector('[data-wipe]')!.addEventListener('click', () => {
    modal(`<h2>${t('¿Borrar la partida?')}</h2><p>${t('Perdés el dinero, los autos, el progreso de la carrera y los récords. No se puede deshacer.')}</p>`, [
      { text: t('Cancelar'), cls: 'btn-sec' },
      { text: t('Borrar todo'), cls: 'btn-pri', action: () => { resetSave(); toast(t('Partida borrada'), 'info'); go('menu'); } },
    ]);
  });
  s.querySelector('[data-back]')!.addEventListener('click', () => { clickSound(); go('menu'); });
});
