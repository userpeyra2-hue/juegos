// Validación del formato de nivel (el mismo para niveles oficiales, editor y red).
import { z } from 'zod';
import { getDef } from '../game/objects.ts';
import type { LevelData } from '../engine/types.ts';

const hex = z.string().regex(/^#[0-9a-fA-F]{3}([0-9a-fA-F]{3})?$/, 'color inválido');

export const LevelObjectSchema = z.object({
  id: z.number().int().nonnegative(),
  type: z.string().refine(t => !!getDef(t), t => ({ message: `tipo de objeto desconocido: ${t}` })),
  x: z.number().finite().min(-100).max(100000),
  y: z.number().finite().min(-50).max(200),
  rot: z.number().finite().default(0),
  flipX: z.boolean().default(false),
  flipY: z.boolean().default(false),
  props: z.record(z.unknown()).optional(),
});

export const LevelMetaSchema = z.object({
  name: z.string().min(1).max(60),
  author: z.string().max(40).default('Anónimo'),
  songId: z.string().min(1).max(120),
  speed: z.enum(['slow', 'normal', 'fast', 'faster', 'extreme']).default('normal'),
  mode: z.enum(['cube', 'ship', 'ball', 'ufo', 'wave', 'robot']).default('cube'),
  colors: z.object({ bg: hex, ground: hex }),
  difficulty: z.enum(['facil', 'normal', 'dificil', 'mas-dificil', 'insano', 'demon']).optional(),
  verified: z.boolean().optional(),
  description: z.string().max(300).optional(),
});

export const LevelSchema = z.object({
  version: z.literal(1),
  meta: LevelMetaSchema,
  objects: z.array(LevelObjectSchema).max(40000),
});

export type ParseResult = { ok: true; level: LevelData } | { ok: false; error: string };

export function parseLevel(input: unknown): ParseResult {
  let json = input;
  if (typeof input === 'string') {
    try { json = JSON.parse(input); } catch { return { ok: false, error: 'El archivo no es JSON válido.' }; }
  }
  const r = LevelSchema.safeParse(json);
  if (!r.success) {
    const first = r.error.issues[0];
    return { ok: false, error: `Nivel inválido en "${first.path.join('.')}": ${first.message}` };
  }
  // ids únicos
  const ids = new Set<number>();
  let next = 1;
  for (const o of r.data.objects) next = Math.max(next, o.id + 1);
  for (const o of r.data.objects) {
    if (ids.has(o.id)) o.id = next++;
    ids.add(o.id);
  }
  return { ok: true, level: r.data as LevelData };
}

/** SHA-256 en hexadecimal (para verificar niveles enviados por la red). */
export async function sha256(text: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
}
