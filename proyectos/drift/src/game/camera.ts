// Cámaras: persecución con inercia, capó y libre (orbitando con el mouse o el stick derecho).
import * as THREE from 'three';

export type CamMode = 'chase' | 'hood' | 'free';
export const CAM_MODES: CamMode[] = ['chase', 'hood', 'free'];
export const CAM_NAMES: Record<CamMode, string> = { chase: 'Persecución', hood: 'Capó', free: 'Libre' };

export class CameraRig {
  readonly camera = new THREE.PerspectiveCamera(62, 16 / 9, 0.1, 3000);
  mode: CamMode = 'chase';
  private pos = new THREE.Vector3();
  private look = new THREE.Vector3();
  private yaw = 0; // dirección suavizada de la cámara de persecución
  private orbitYaw = 0.6;
  private orbitPitch = 0.35;
  private orbitDist = 8;
  private dragging = false;
  private lastX = 0; private lastY = 0;
  private first = true;
  private el: HTMLElement;

  constructor(el: HTMLElement) {
    this.el = el;
    el.addEventListener('pointerdown', this.down);
    window.addEventListener('pointerup', this.up);
    window.addEventListener('pointermove', this.move);
    el.addEventListener('wheel', this.wheel, { passive: true });
  }
  dispose() {
    this.el.removeEventListener('pointerdown', this.down);
    window.removeEventListener('pointerup', this.up);
    window.removeEventListener('pointermove', this.move);
    this.el.removeEventListener('wheel', this.wheel);
  }
  private down = (e: PointerEvent) => { if (this.mode === 'free') { this.dragging = true; this.lastX = e.clientX; this.lastY = e.clientY; } };
  private up = () => { this.dragging = false; };
  private move = (e: PointerEvent) => {
    if (!this.dragging) return;
    this.orbitYaw -= (e.clientX - this.lastX) * 0.006;
    this.orbitPitch = Math.max(0.05, Math.min(1.3, this.orbitPitch + (e.clientY - this.lastY) * 0.005));
    this.lastX = e.clientX; this.lastY = e.clientY;
  };
  private wheel = (e: WheelEvent) => { if (this.mode === 'free') this.orbitDist = Math.max(4, Math.min(25, this.orbitDist + e.deltaY * 0.01)); };

  /** Stick derecho para la cámara libre. */
  orbitInput(dx: number, dy: number, dt: number) {
    if (this.mode !== 'free') return;
    this.orbitYaw -= dx * dt * 2.2;
    this.orbitPitch = Math.max(0.05, Math.min(1.3, this.orbitPitch + dy * dt * 1.5));
  }

  snap() { this.first = true; }

  /** Mientras está en true se mira para atrás (sin transición; al soltar vuelve directo). */
  lookBack = false;

  update(dt: number, car: { x: number; y: number; z: number; heading: number; vx: number; vz: number; speed: number }, shake = 0) {
    const cam = this.camera;
    const fwdX = Math.sin(car.heading), fwdZ = Math.cos(car.heading);
    if (this.lookBack) {
      // cámara trasera: adelante del auto, mirando hacia atrás
      cam.fov = 62;
      cam.position.set(car.x + fwdX * 6.2, car.y + 2.3, car.z + fwdZ * 6.2);
      cam.lookAt(car.x - fwdX * 2, car.y + 0.9, car.z - fwdZ * 2);
      this.first = true; // al soltar, la cámara normal aparece en su lugar sin animación
    } else if (this.mode === 'hood') {
      cam.fov = 72;
      cam.position.set(car.x + fwdX * 0.4, car.y + 1.25, car.z + fwdZ * 0.4);
      cam.lookAt(car.x + fwdX * 20, car.y + 0.9, car.z + fwdZ * 20);
      this.first = true;
    } else if (this.mode === 'free') {
      cam.fov = 60;
      const a = car.heading + Math.PI + this.orbitYaw;
      cam.position.set(car.x + Math.sin(a) * Math.cos(this.orbitPitch) * this.orbitDist, car.y + 1 + Math.sin(this.orbitPitch) * this.orbitDist, car.z + Math.cos(a) * Math.cos(this.orbitPitch) * this.orbitDist);
      cam.lookAt(car.x, car.y + 0.8, car.z);
      this.first = true;
    } else {
      // persecución: la cámara sigue un rumbo mezclado entre el frente del auto y hacia dónde se mueve
      const velYaw = car.speed > 3 ? Math.atan2(car.vx, car.vz) : car.heading;
      let target = car.heading + wrap(velYaw - car.heading) * 0.55;
      if (this.first) { this.yaw = target; }
      this.yaw += wrap(target - this.yaw) * Math.min(1, dt * 4.5);
      target = this.yaw;
      const dist = 6.2 + Math.min(2.5, car.speed * 0.04);
      const want = new THREE.Vector3(car.x - Math.sin(target) * dist, car.y + 2.3, car.z - Math.cos(target) * dist);
      if (this.first) { this.pos.copy(want); this.look.set(car.x, car.y + 1, car.z); this.first = false; }
      this.pos.lerp(want, Math.min(1, dt * 8));
      this.pos.y = Math.max(this.pos.y, car.y + 1.2);
      this.look.lerp(new THREE.Vector3(car.x + fwdX * 2, car.y + 0.9, car.z + fwdZ * 2), Math.min(1, dt * 12));
      cam.fov = 60 + Math.min(14, car.speed * 0.22);
      cam.position.copy(this.pos);
      if (shake > 0) cam.position.add(new THREE.Vector3((Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake, (Math.random() - 0.5) * shake));
      cam.lookAt(this.look);
    }
    cam.updateProjectionMatrix();
  }
}

function wrap(a: number) {
  while (a > Math.PI) a -= 2 * Math.PI;
  while (a < -Math.PI) a += 2 * Math.PI;
  return a;
}
