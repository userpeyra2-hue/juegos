# Pulso Neón

Juego web de plataformas rítmico de auto-scroll: el personaje avanza solo y tú controlas el salto con un único botón (Espacio, clic, ↑ o W). Arte geométrico, música generada por código y todo el contenido es original.

## Cómo correrlo

Necesitas [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install
npm run dev        # cliente en http://localhost:5173
npm run server     # servidor de lobby/señalización en ws://localhost:8787 (solo para el modo online)
```

Otros comandos:

| Comando | Qué hace |
|---|---|
| `npm test` | Tests de física (determinismo tick a tick) y verificación de los 12 niveles con el bot |
| `npm run build` | Comprueba tipos y genera la versión publicable en `../../juegos/pulso` |
| `npm run levels` | Regenera `levels/official/*.json` y comprueba que todos se pueden completar |

## Estructura

```
src/engine   física con timestep fijo (240 ticks/s), colisiones, mundo, entrada, bot
src/game     sesión de juego, modos/objetos, dibujo, íconos
src/audio    sintetizador (Web Audio) y canciones procedurales
src/editor   editor de niveles
src/net      WebRTC, señalización, protocolo y salas
src/ui       menús y estilos
src/level    schema (zod) y carga de niveles oficiales
server/      lobby + señalización (Node + ws). No corre la partida.
levels/official  los 12 niveles, en el mismo JSON que usa el editor
tools/       generador de niveles oficiales
tests/       tests unitarios (vitest)
```

## Física

- Timestep fijo de 240 Hz separado del render (interpolado). La posición se sincroniza con el reloj de audio: si hay desfase, se corrige.
- 1 bloque = 30 px. Velocidad normal ≈ 10.4 bloques/s (lenta 0.8x, rápida 1.25x, muy rápida 1.6x, extrema 2x).
- Las constantes de cada modo están en `src/engine/constants.ts` (`MODE_PARAMS`).
- Modos: cubo, nave, bola, OVNI, onda, robot. Portales de gravedad, modo, velocidad, tamaño y espejo. Orbes y pads.

## Música propia

Pon archivos libres de derechos en `public/assets/music/` y elige "Archivo propio" en la configuración del nivel.

## Online

P2P con WebRTC: el que crea la sala es el host y la autoridad. El servidor solo lista salas e intercambia SDP/ICE.

- Local: `npm run server` y en el juego, Online → servidor `ws://localhost:8787`.
- Para jugar por internet, sube la carpeta del proyecto a un hosting gratuito de Node (por ejemplo Render: comando de inicio `npm run server`) y escribe su dirección `wss://...` en Opciones → Online. También se puede fijar al compilar con la variable `VITE_SIGNALING_URL`.
- STUN público de Google por defecto; se puede configurar un servidor TURN en Opciones.

## Controles

- Saltar / acción: Espacio, clic, ↑ o W (configurable)
- Pausa: Esc o P
- Práctica: Z pone checkpoint, X lo borra
- Editor: 1/2/3 herramientas, flechas mover (Shift = ½ bloque), R rotar, F espejar, Ctrl+D duplicar, Supr borrar, Ctrl+Z/Ctrl+Y deshacer/rehacer, Ctrl+S guardar, clic derecho arrastrar = mover vista, rueda = zoom
