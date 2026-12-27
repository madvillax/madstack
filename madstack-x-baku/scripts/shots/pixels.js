// pixels: a wall of small blocks pushes a word forward, column by column.
import bpy from 'bpy';
import { Vector } from 'mathutils';
import { stage, camera, view, move, plastic, text, box, link, sizeOf } from '../kit.js';
export const defaults = { seconds: 3.5, mood: 'mint', word: 'HELLO', cols: 44, rows: 15 };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 4, height: 2 }), step = 0.13, W = p.cols * step, H = p.rows * step, z0 = 0.35;
  // read the word as dots by firing rays at a real text object: any font or alphabet works
  const probe = text('Probe', p.word, null, { size: 1.6, depth: 0.2, bevel: 0 }), d = sizeOf(probe), k = Math.min((W - 4 * step) / d[0], (H - 3 * step) / d[1]);
  probe.data.size *= k; bpy.context.view_layer.update(); const me = bpy.data.meshes.new_from_object(probe.evaluated_get(bpy.context.evaluated_depsgraph_get())), hit = link(bpy.data.objects.new('Hit', me)); bpy.context.view_layer.update();
  const bb = Array.from(hit.bound_box), cx = (Math.min(...bb.map(b => b[0])) + Math.max(...bb.map(b => b[0]))) / 2, cy = (Math.min(...bb.map(b => b[1])) + Math.max(...bb.map(b => b[1]))) / 2;
  const base = plastic(p.mood === 'mint' ? '#E9F7F0' : '#8F93A8', { name: 'Off', rough: 0.45 }), lit = plastic(s.mood.accent, { name: 'On', rough: 0.35 });
  const a = box('PixelOff', [step * 0.93, step * 2.6, step * 0.93], base, { round: 0.012, segments: 2 }), b = box('PixelOn', [step * 0.93, step * 2.6, step * 0.93], lit, { round: 0.012, segments: 2 }); let on = 0;
  for (let c = 0; c < p.cols; c++) for (let r = 0; r < p.rows; r++) {
    const x = (c + 0.5) * step - W / 2, y = (r + 0.5) * step - H / 2, [ok] = hit.ray_cast([x + cx, y + cy, 5], [0, 0, -1]), src = ok ? b : a, ob = src.copy(); ob.name = `P${c}.${r}`; link(ob);
    const at = [x, 0, z0 + H / 2 + y]; ob.location = at; if (!ok) continue; on++;
    const t = 0.4 + c / p.cols * 1.1 + (r % 3) * 0.03; move(ob, 'location.y', [[t, 0], [t + 0.5, -0.24, 'pop']]);
  }
  for (const o of [probe, hit, a, b]) bpy.data.objects.remove(o);
  if (!on) throw new Error('pixels: the word did not register; use fewer letters or more cols');
  const look = [0, 0, z0 + H / 2];
  camera([[0, view({ look, yaw: -34, pitch: 12, wide: W + 1.3, tall: H + 1.6, lens: 50 })], [p.seconds, view({ look, yaw: 14, pitch: 7, wide: W + 1.2, tall: H + 1.2, lens: 50 }), 'glide']]);
  return { subjects: ['P0.0', `P${p.cols - 1}.${p.rows - 1}`] };
}
