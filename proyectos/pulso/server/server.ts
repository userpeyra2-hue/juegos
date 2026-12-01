// Servidor mínimo de lobby y señalización para Pulso Neón.
// NO corre la partida: solo lista las salas y reenvía los mensajes SDP/ICE
// entre el host y los jugadores para que se conecten por WebRTC (P2P).
//
// Uso:  node server/server.ts          (puerto 8787, o la variable PORT)
import { createServer } from 'node:http';
import { randomInt } from 'node:crypto';
import { WebSocketServer, type WebSocket } from 'ws';

const PORT = Number(process.env.PORT ?? 8787);
const MAX_ROOMS = 500;

interface Client { id: string; ws: WebSocket; name: string; room: string | null; msgs: number }
interface Room {
  code: string;
  host: string;
  name: string;
  level: string;
  players: number;
  max: number;
  isPublic: boolean;
  password: string;
  members: Set<string>;
  created: number;
}

const clients = new Map<string, Client>();
const rooms = new Map<string, Room>();
let nextId = 1;

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
function newCode() {
  let code = '';
  do {
    code = Array.from({ length: 6 }, () => ALPHABET[randomInt(ALPHABET.length)]).join('');
  } while (rooms.has(code));
  return code;
}

const str = (v: unknown, max: number) => (typeof v === 'string' ? v.slice(0, max) : '');
const num = (v: unknown, min: number, max: number, def: number) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, Math.round(n))) : def;
};

function send(c: Client | undefined, msg: object) {
  if (c && c.ws.readyState === c.ws.OPEN) c.ws.send(JSON.stringify(msg));
}

function roomInfo(r: Room) {
  return {
    code: r.code, name: r.name, host: clients.get(r.host)?.name ?? '?', level: r.level,
    players: r.players, max: r.max, locked: r.password.length > 0,
  };
}

function leaveRoom(c: Client) {
  const r = c.room ? rooms.get(c.room) : undefined;
  c.room = null;
  if (!r) return;
  if (r.host === c.id) {
    // El host se fue: la sala se cierra para todos (sin migración de host en la v1)
    for (const m of r.members) {
      const mc = clients.get(m);
      if (mc) { mc.room = null; send(mc, { t: 'room-closed' }); }
    }
    rooms.delete(r.code);
  } else {
    r.members.delete(c.id);
    send(clients.get(r.host), { t: 'peer-leave', peer: c.id });
  }
}

function handle(c: Client, msg: Record<string, unknown>) {
  switch (msg.t) {
    case 'hello':
      c.name = str(msg.name, 16) || 'Jugador';
      send(c, { t: 'welcome', id: c.id });
      break;
    case 'ping':
      send(c, { t: 'pong', n: msg.n });
      break;
    case 'list':
      send(c, { t: 'rooms', rooms: [...rooms.values()].filter(r => r.isPublic).map(roomInfo) });
      break;
    case 'create': {
      if (rooms.size >= MAX_ROOMS) { send(c, { t: 'error', msg: 'El servidor está lleno.' }); break; }
      leaveRoom(c);
      const r: Room = {
        code: newCode(), host: c.id, name: str(msg.name, 40) || `Sala de ${c.name}`, level: str(msg.level, 60),
        players: 1, max: num(msg.max, 2, 10, 4), isPublic: msg.public !== false, password: str(msg.password, 40),
        members: new Set(), created: Date.now(),
      };
      rooms.set(r.code, r);
      c.room = r.code;
      send(c, { t: 'created', code: r.code });
      break;
    }
    case 'update': {
      const r = c.room ? rooms.get(c.room) : undefined;
      if (!r || r.host !== c.id) break;
      if (msg.name !== undefined) r.name = str(msg.name, 40) || r.name;
      if (msg.level !== undefined) r.level = str(msg.level, 60);
      if (msg.players !== undefined) r.players = num(msg.players, 1, 10, r.players);
      if (msg.max !== undefined) r.max = num(msg.max, 2, 10, r.max);
      if (msg.public !== undefined) r.isPublic = msg.public !== false;
      if (msg.password !== undefined) r.password = str(msg.password, 40);
      break;
    }
    case 'join': {
      const r = rooms.get(str(msg.code, 6).toUpperCase());
      if (!r) { send(c, { t: 'error', msg: 'No existe una sala con ese código.' }); break; }
      if (r.password && r.password !== str(msg.password, 40)) { send(c, { t: 'error', msg: 'Contraseña incorrecta.', needPassword: true }); break; }
      if (r.members.size + 1 >= r.max) { send(c, { t: 'error', msg: 'La sala está llena.' }); break; }
      leaveRoom(c);
      r.members.add(c.id);
      c.room = r.code;
      send(c, { t: 'joined', code: r.code, host: r.host, name: r.name });
      send(clients.get(r.host), { t: 'peer-join', peer: c.id, name: c.name });
      break;
    }
    case 'signal': {
      // Solo se reenvía entre miembros de la misma sala
      const to = clients.get(str(msg.to, 20));
      if (to && to.room && to.room === c.room) send(to, { t: 'signal', from: c.id, data: msg.data });
      break;
    }
    case 'kick': {
      const r = c.room ? rooms.get(c.room) : undefined;
      const target = clients.get(str(msg.peer, 20));
      if (r && r.host === c.id && target && r.members.has(target.id)) {
        r.members.delete(target.id);
        target.room = null;
        send(target, { t: 'kicked' });
      }
      break;
    }
    case 'leave':
      leaveRoom(c);
      break;
  }
}

const http = createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  if (req.url === '/rooms') {
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify([...rooms.values()].filter(r => r.isPublic).map(roomInfo)));
    return;
  }
  res.end('Pulso Neón · servidor de lobby OK');
});

const wss = new WebSocketServer({ server: http, maxPayload: 64 * 1024 });
wss.on('connection', ws => {
  const c: Client = { id: 'p' + (nextId++).toString(36), ws, name: 'Jugador', room: null, msgs: 0 };
  clients.set(c.id, c);
  ws.on('message', data => {
    if (++c.msgs > 400) return; // límite simple por ventana de 10 s
    try {
      const msg = JSON.parse(String(data));
      if (msg && typeof msg === 'object') handle(c, msg);
    } catch { /* mensaje inválido */ }
  });
  ws.on('close', () => {
    leaveRoom(c);
    clients.delete(c.id);
  });
});
setInterval(() => { for (const c of clients.values()) c.msgs = 0; }, 10_000);

http.listen(PORT, () => console.log(`Servidor de lobby escuchando en el puerto ${PORT}`));
