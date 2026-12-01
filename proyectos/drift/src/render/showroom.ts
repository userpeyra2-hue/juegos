// Vitrina 3D: el auto sobre una plataforma con cámara orbital (menú y garage).
import * as THREE from 'three';
import { buildCar, type CarModel } from './carmesh.ts';
import { environment, fit, getRenderer, shouldDraw } from './renderer.ts';
import { carDef } from '../data/index.ts';
import type { OwnedCar } from '../types.ts';

export class Showroom {
  readonly scene = new THREE.Scene();
  readonly camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  private model: CarModel | null = null;
  private container: HTMLElement;
  private raf = 0;
  private yaw = 0.7;
  private pitch = 0.22;
  private dist = 8.5;
  private targetDist = 8.5;
  private auto: boolean;
  private drag = false;
  private lx = 0; private ly = 0;
  private idle = 0;
  private disposed = false;
  private turntable: THREE.Mesh;
  focus = new THREE.Vector3(0, 0.6, 0);

  constructor(container: HTMLElement, opts: { autoRotate?: boolean; offsetX?: number } = {}) {
    this.container = container;
    this.auto = opts.autoRotate ?? true;
    const sc = this.scene;
    sc.background = new THREE.Color('#0a0d15');
    sc.fog = new THREE.Fog('#0a0d15', 18, 45);
    sc.environment = environment();
    sc.environmentIntensity = 0.9;
    sc.add(new THREE.HemisphereLight('#8fa6ff', '#201820', 0.6));
    const key = new THREE.DirectionalLight('#ffffff', 2.4);
    key.position.set(6, 10, 5);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.03;
    const c = key.shadow.camera; c.left = -6; c.right = 6; c.top = 6; c.bottom = -6;
    sc.add(key);
    const rim = new THREE.PointLight('#ff3b6b', 40, 20);
    rim.position.set(-5, 3, -5);
    sc.add(rim);
    const rim2 = new THREE.PointLight('#4dc3ff', 30, 20);
    rim2.position.set(5, 2, -6);
    sc.add(rim2);
    // piso con anillos
    const floor = new THREE.Mesh(new THREE.CircleGeometry(40, 64), new THREE.MeshStandardMaterial({ color: '#0e111a', roughness: 0.75, metalness: 0, envMapIntensity: 0.15 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.12; // debajo de la plataforma (evita parpadeo)
    floor.receiveShadow = true;
    sc.add(floor);
    this.turntable = new THREE.Mesh(new THREE.CylinderGeometry(3.6, 3.7, 0.12, 64), new THREE.MeshStandardMaterial({ color: '#1b2030', roughness: 0.5, metalness: 0.2, envMapIntensity: 0.3 }));
    this.turntable.position.y = -0.06;
    this.turntable.receiveShadow = true;
    sc.add(this.turntable);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(3.66, 0.03, 8, 96), new THREE.MeshBasicMaterial({ color: '#ff3b6b' }));
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.01;
    sc.add(ring);
    // corre el auto hacia un costado de la pantalla (para dejar lugar al menú) sin cambiar la órbita
    if (opts.offsetX) this.camera.filmOffset = opts.offsetX * 3;

    const r = getRenderer();
    container.appendChild(r.domElement);
    r.domElement.addEventListener('pointerdown', this.down);
    window.addEventListener('pointerup', this.up);
    window.addEventListener('pointermove', this.move);
    r.domElement.addEventListener('wheel', this.wheel, { passive: true });
    this.raf = requestAnimationFrame(this.loop);
  }

  setCar(owned: OwnedCar) {
    this.model?.dispose();
    this.model = buildCar(carDef(owned.carId), owned.visual, { lights: true });
    this.model.group.position.y = 0;
    // apoyar las ruedas en la plataforma
    this.scene.add(this.model.group);
    for (const pv of this.model.steerPivots) pv.rotation.y = 0.25;
  }

  private down = (e: PointerEvent) => { this.drag = true; this.lx = e.clientX; this.ly = e.clientY; this.idle = 0; };
  private up = () => { this.drag = false; };
  private move = (e: PointerEvent) => {
    if (!this.drag) return;
    this.yaw -= (e.clientX - this.lx) * 0.008;
    this.pitch = Math.max(0.02, Math.min(1.2, this.pitch + (e.clientY - this.ly) * 0.005));
    this.targetYaw = this.yaw; this.targetPitch = this.pitch;
    this.lx = e.clientX; this.ly = e.clientY;
  };
  private wheel = (e: WheelEvent) => { this.targetDist = Math.max(4.5, Math.min(14, this.targetDist + e.deltaY * 0.01)); };
  private targetYaw = 0.7;
  private targetPitch = 0.22;

  /** Gira la cámara (suave) hacia una parte del auto y deja de rotar sola. */
  look(yaw: number, pitch: number, dist: number) {
    // por el camino más corto
    let d = yaw - this.yaw;
    d = Math.atan2(Math.sin(d), Math.cos(d));
    this.targetYaw = this.yaw + d;
    this.targetPitch = pitch;
    this.targetDist = dist;
    this.idle = 0;
    this.auto = false;
  }
  /** Rotación automática (vitrina) encendida o apagada. */
  setAutoRotate(v: boolean) { this.auto = v; this.idle = 0; }

  private loop = (now: number) => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    if (!shouldDraw(now)) return;
    this.idle += 1 / 60;
    if (this.auto && !this.drag && this.idle > 2.5) { this.yaw += 0.003; this.targetYaw = this.yaw; }
    else if (!this.drag) {
      this.yaw += (this.targetYaw - this.yaw) * 0.08;
      this.pitch += (this.targetPitch - this.pitch) * 0.08;
    }
    this.dist += (this.targetDist - this.dist) * 0.1;
    const cam = this.camera;
    fit(this.container, cam);
    cam.position.set(
      this.focus.x + Math.sin(this.yaw) * Math.cos(this.pitch) * this.dist,
      this.focus.y + Math.sin(this.pitch) * this.dist,
      this.focus.z + Math.cos(this.yaw) * Math.cos(this.pitch) * this.dist);
    cam.lookAt(this.focus);
    if (this.model) this.model.wheels.forEach(w => { w.rotation.x += 0; });
    getRenderer().render(this.scene, cam);
  };

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    const r = getRenderer();
    r.domElement.removeEventListener('pointerdown', this.down);
    window.removeEventListener('pointerup', this.up);
    window.removeEventListener('pointermove', this.move);
    r.domElement.removeEventListener('wheel', this.wheel);
    this.model?.dispose();
    this.scene.traverse(o => {
      const m = o as THREE.Mesh;
      m.geometry?.dispose();
      const mat = m.material as THREE.Material | undefined;
      if (mat && !Array.isArray(mat)) mat.dispose();
    });
    r.domElement.remove();
  }
}
