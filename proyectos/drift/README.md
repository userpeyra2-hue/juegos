# Derrape — Rutas del mundo

Juego de drift en 3D para el navegador (PC, teclado o mando). Se juega en
`juegos/derrape/` dentro de la página.

## Qué tiene

- **Física** a 120 Hz: neumáticos con curva tipo Pacejka simplificada, tracción trasera con
  diferencial abierto / autoblocante / bloqueado, transferencia de peso, freno de mano,
  contravolante asistido (0–100 %), caja manual o automática y embrague (clutch kick).
- **Superficies**: asfalto, asfalto mojado, adoquín, tierra, ripio, arena y pasto, cada una con su
  agarre, su humo o polvo, sus marcas y su sonido de neumáticos.
- **Puntaje de drift**: ángulo × velocidad × duración, combo por encadenar, bonus cerca del muro y
  en las zonas de clip; chocar pierde el combo. Nota final S/A/B/C.
- **7 autos ficticios** (el primero gratis), **5 motores** intercambiables, mejoras nivel 1–4,
  neumáticos, tuning fino, setups guardados, pintura con rueda HSV, acabados, piezas y vinilos.
- **20 pistas**: una principal por país (Argentina, Brasil, Portugal, California, Los Ángeles,
  España, Italia, Nigeria, Australia y México) y una **final icónica** de cada país (el obelisco,
  la favela, el coliseo, el puente colgante, la torre junto al río, la pirámide maya...), con
  obstáculos sólidos en la calzada. Sentido normal e invertido, zonas de drift, checkpoints,
  minimapa, récords y fantasma de tu mejor vuelta.
- **Carreras contra 5 pilotos de la IA** con autos parejos al tuyo, la misma física que vos,
  hitbox y choques entre autos (empujan, rebotan y giran según dónde se tocan). Puesto 1º = S,
  2º = A, 3º = B.
- **Manejo arcade** (por defecto): el auto va hacia donde apuntás. Para doblar cerrado se
  mantiene **Derrapar** (Shift / LB) mientras girás: cruza la cola de a poco y carga turbo
  (chispas azules → naranjas → violetas); al soltar sale el turbo. Se puede pasar a simulación
  en Opciones.
- **Modos**: carrera (escalera por países), carrera suelta, drift libre, contrarreloj,
  ataque de drift, tándem contra la IA y online.
- **Controles** reasignables para teclado y mando, con detección de conflictos, zona muerta,
  curva, gatillos, dirección lineal o progresiva y vibración.
- **Idiomas**: español e inglés (usa el mismo idioma que elijas en la página).

## Online

Crear sala → te da un código de 6 letras (y un enlace) para pasarle a tus amigos. Hasta 8
jugadores. El host simula la partida y los demás predicen su propio auto y se corrigen con lo
que manda el host. Si el host sale, la sala se cierra.

La conexión es directa entre navegadores (WebRTC con PeerJS). PeerJS usa su servidor público
gratuito solo para que los navegadores se encuentren; no hace falta servidor propio, abrir
puertos ni Docker. Como no hay servidor, no existe una lista pública de salas: una sala
"privada" es una sala con contraseña.

## Diferencias con el pedido original

El pedido era para Godot 4, pero el juego vive dentro de la página web, así que está hecho con
**Three.js + TypeScript**. En la web Godot no puede usar ENet ni UPnP, por eso el online es por
código de sala (WebRTC). Las partidas, los autos y los ajustes se guardan en el navegador
(`localStorage`) en lugar de `user://`.

## Desarrollo

```powershell
npm install
npm run dev        # http://localhost:5174
npm test           # tests de la física y de las pistas
npm run build      # compila a ../../juegos/derrape
```

Después de `npm run build`, hacé commit y `git push` en la carpeta principal para publicarlo.

La versión está en `src/version.ts` (se ve abajo a la derecha del menú). Cada cambio suma 1 al
último número.
