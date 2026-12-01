import './ui/styles.css';
import { go, initApp } from './ui/dom.ts';
import { music } from './audio/music.ts';
import { settings } from './storage.ts';
import { startAutoTranslate } from './i18n.ts';
import './ui/menu.ts';
import './ui/levels.ts';
import './ui/options.ts';
import './editor/editor.ts';
import './net/online.ts';

music.setVolumes(settings.musicVolume, settings.sfxVolume);
startAutoTranslate(document.body);
initApp(document.getElementById('app')!);

// Permite abrir directamente una sala con ?sala=CODIGO
const sala = new URLSearchParams(location.search).get('sala');
if (sala) go('online', { joinCode: sala });
else go('menu');
