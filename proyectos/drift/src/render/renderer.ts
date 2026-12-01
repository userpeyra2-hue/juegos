// Un único WebGLRenderer para todo el juego (garage, menú y carreras), con calidad configurable.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { settings } from '../save.ts';

let renderer: THREE.WebGLRenderer | null = null;
let envMap: THREE.Texture | null = null;

export function getRenderer(): THREE.WebGLRenderer {
  if (renderer) return renderer;
  renderer = new THREE.WebGLRenderer({ antialias: settings.quality !== 'low', powerPreference: 'high-performance' });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.className = 'lienzo-3d';
  applyQuality();
  const pm = new THREE.PMREMGenerator(renderer);
  envMap = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  return renderer;
}

export function environment(): THREE.Texture {
  getRenderer();
  return envMap!;
}

export function applyQuality() {
  if (!renderer) return;
  const base = Math.min(window.devicePixelRatio || 1, settings.quality === 'high' ? 2 : settings.quality === 'medium' ? 1.5 : 1);
  renderer.setPixelRatio(base * settings.resScale);
  renderer.shadowMap.enabled = settings.shadows;
}

/** Ajusta el renderer y la cámara al tamaño del contenedor. */
export function fit(container: HTMLElement, camera: THREE.PerspectiveCamera) {
  const r = getRenderer();
  const w = container.clientWidth || window.innerWidth, h = container.clientHeight || window.innerHeight;
  if (r.domElement.width !== Math.floor(w * r.getPixelRatio()) || r.domElement.height !== Math.floor(h * r.getPixelRatio())) {
    r.setSize(w, h, false);
  }
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

/** Limitador de FPS: devuelve true si hay que dibujar este frame. */
let lastDraw = 0;
export function shouldDraw(now: number) {
  const max = settings.fpsMax;
  if (!max) { lastDraw = now; return true; }
  const min = 1000 / max - 0.5;
  if (now - lastDraw >= min) { lastDraw = now; return true; }
  return false;
}
