import './ui/styles.css';
import { go, initApp } from './ui/dom.ts';
import './ui/menu.ts';
import './ui/mapselect.ts';
import './ui/play.ts';
import './ui/garage.ts';
import './ui/controls.ts';
import './ui/options.ts';
import './net/online.ts';
import { startAutoTranslate } from './i18n.ts';
import { applyVolumes } from './audio/audio.ts';

const app = document.getElementById('app')!;
startAutoTranslate(document.body);
initApp(app);
applyVolumes();

// enlace de invitación: ?sala=ABC123 abre directamente "unirse"
const code = new URLSearchParams(location.search).get('sala');
if (code) {
  history.replaceState(null, '', location.pathname);
  go('online', { code });
} else go('menu');
