# Pulso Neón

Juego web de plataformas rítmico de auto-scroll: el personaje avanza solo y tú controlas el salto con un único botón (Espacio, clic, ↑ o W). Arte geométrico, música generada por código y todo el contenido es original.

## Cómo correrlo

Necesitas [Node.js](https://nodejs.org) 22 o superior.

```bash
npm install
npm run dev        # http://localhost:5173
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

Sin servidor propio: **Online → Crear sala** te da un código de 6 letras; tus amigos lo escriben en **Unirse a una sala** (o abren el enlace que se copia al hacer clic en el código).

- Conexión P2P con WebRTC (PeerJS). El servicio público y gratuito de PeerJS solo presenta a los jugadores (intercambio SDP/ICE); la partida va directa entre navegadores.
- El que crea la sala es el host y la autoridad: retransmite los eventos (muertes, deathlink, carrera, chat) y su código deja de existir cuando se va.
- Cada jugador simula su física localmente y envía su posición ~25 veces por segundo; los demás se ven como fantasmas interpolados.
## Controles

- Saltar / acción: Espacio, clic, ↑ o W (configurable)
- Pausa: Esc o P
- Práctica: Z pone checkpoint, X lo borra
- Editor: 1/2/3 herramientas, flechas mover (Shift = ½ bloque), R rotar, F espejar, Ctrl+D duplicar, Supr borrar, Ctrl+Z/Ctrl+Y deshacer/rehacer, Ctrl+S guardar, clic derecho arrastrar = mover vista, rueda = zoom
