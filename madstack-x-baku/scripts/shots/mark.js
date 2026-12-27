// mark: a name lands letter by letter, then a line draws under it. svg: use a logo file instead of letters.
import bpy from 'bpy';
import { Vector } from 'mathutils';
import { stage, camera, view, move, plastic, matte, letters, tube, draw, visible, stagger, text, fitText, empty, sizeOf, ball } from '../kit.js';
export const defaults = { seconds: 3, mood: 'paper', word: 'madstack', tag: '', svg: null, color: null };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3.4, height: 1.4 }), ink = plastic(p.color ?? s.mood.print, { rough: 0.3 }), acc = plastic(s.mood.accent, { name: 'Accent' }); let W = 4.4, up = 0;   // up: how much a tall logo raises the framing
  if (p.svg) {
    const had = new Set(Array.from(bpy.data.objects).map(o => o.name)); bpy.ops.import_curve.svg({ filepath: p.svg });
    const got = Array.from(bpy.data.objects).filter(o => !had.has(o.name) && o.type === 'CURVE'), hold = empty('Logo', [0, 0, 1.45]); if (!got.length) throw new Error('mark: no shapes found in the SVG. Convert text to outlines first.');
    bpy.context.view_layer.update(); let lo = [1e9, 1e9], hi = [-1e9, -1e9];
    for (const o of got) for (const c of Array.from(o.bound_box)) { const q = o.matrix_world.matmul(Vector(Array.from(c))); for (let i = 0; i < 2; i++) { lo[i] = Math.min(lo[i], q[i]); hi[i] = Math.max(hi[i], q[i]); } }
    const k = Math.min(3.6 / (hi[0] - lo[0]), 1.8 / (hi[1] - lo[1])), inner = empty('LogoFit'), H = (hi[1] - lo[1]) * k; W = (hi[0] - lo[0]) * k;
    hold.location.z = Math.max(1.45, 0.92 + H / 2); up = Math.max(0, hold.location.z + H / 2 - 2.0);   // always clear of the line
    got.forEach((o, i) => { o.data.dimensions = '2D'; o.data.fill_mode = 'BOTH'; o.data.extrude = 0.05 / k; o.data.bevel_depth = 0.006 / k; o.location.z += i * 0.004 / k; if (p.color) { o.data.materials.clear(); o.data.materials.append(ink); } o.parent = inner; });
    inner.scale = [k, k, k]; inner.location = [-(lo[0] + hi[0]) / 2 * k, -(lo[1] + hi[1]) / 2 * k, 0]; inner.parent = hold; hold.rotation_euler = [Math.PI / 2, 0, 0];
    move(hold, 'rotation_euler.z', [[0, -2.2], [1.0, 0, 'settle']]); move(hold, 'scale', [[0, [0.2, 0.2, 0.2]], [0.9, [1, 1, 1], 'pop']]);
  } else {
    let size = 1.15, set = letters('L', p.word, ink, { size, depth: 0.12, bevel: 0.01, at: [0, 0, 1.45] }); const w = Math.max(...set.map(l => l.x + l.w)) - Math.min(...set.map(l => l.x));
    const k = Math.min(1, 4.6 / w); W = w * k;
    stagger(set, ({ ob, x }, t) => { ob.data.size *= k; ob.data.offset_x = 0; const at = [x * k, 0, 1.45]; ob.location = at; if (t > 0) visible(ob, t);
      move(ob, 'location', [[t, [at[0], -0.9, 3.0]], [t + 0.5, at, 'settle']]); move(ob, 'rotation_euler.x', [[t, Math.PI / 2 - 1.1], [t + 0.6, Math.PI / 2, 'pop']]); }, { start: 0.1, total: 0.55 });
  }
  const line = tube('Line', [[-W / 2, 0, 0.72], [W / 2, 0, 0.72]], 0.035, acc); draw(line, 1.15, 1.7, 'settle');
  if (p.tag) { const t = fitText(text('Tag', p.tag, matte(s.mood.print, { name: 'TagInk' }), { at: [0, 0, 0.4], size: 0.25 }), Math.max(W * 0.94, 2.4)); visible(t, 1.4); move(t, 'location.z', [[1.4, 0.24], [1.9, 0.4, 'settle']]); }
  const look = [0, 0, 1.2 + up / 2], room = Math.max(W, p.tag ? 2.6 : 0);
  camera([[0, view({ look, yaw: -12, pitch: 10, wide: room + 0.8, tall: 3.0 + up, lens: 60 })], [1.8, view({ look, yaw: 0, pitch: 5, wide: room + 1.3, tall: 2.8 + up, lens: 60 }), 'settle'], [p.seconds, view({ look, yaw: 0, pitch: 5, wide: room + 1.15, tall: 2.7 + up, lens: 60 }), 'glide']]);
  return { subjects: ['Line', ...(p.tag ? ['Tag'] : [])] };
}
