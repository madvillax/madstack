// slice: a solid ball opens and shows what it is made of, layer by layer.
import { stage, camera, view, move, ball, plastic, matte, glow, box, label, empty, portrait, at } from '../kit.js';
export const web = false;   // the cut is a live boolean, which glTF cannot hold
export const defaults = { seconds: 5, mood: 'ink', layers: [{ name: 'Crust', color: '#4F8A6B', r: 1.4 }, { name: 'Mantle', color: '#C2452D', r: 1.3 }, { name: 'Outer core', color: '#FF8A2B', r: 0.82 }, { name: 'Inner core', color: '#FFE08A', r: 0.42, hot: 2.2 }] };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3.4, height: 2 }), Z = 1.75, hub = empty('Ball', [0, 0, Z]), n = p.layers.length, ink = matte(s.mood.print), tall = portrait();
  // a block slides in from the front, top right. Each layer has its own, set 1.5 cm apart: solids cut on one shared plane flicker or break
  const knife = i => { const o = 2.007 + i * 0.015, k = box(`Knife ${i}`, [4, 4, 4], null, { round: 0 }); k.hide_render = true; k.display_type = 'WIRE'; k.parent = hub; move(k, 'location', [[0, [3.6, -3.6, 3.6]], [0.7, [3.6, -3.6, 3.6]], [2.1, [o, -o, o], 'settle']]); return k; };
  p.layers.forEach((l, i) => {
    const b = ball(l.name, l.r, l.hot ? glow(l.color, l.hot, { name: l.name }) : plastic(l.color, { name: l.name, rough: 0.55 })); b.modifiers.clear(); b.parent = hub;
    if (i < n - 1) { const m = b.modifiers.new('Cut', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.object = knife(i); m.solver = 'EXACT'; }
    const mid = i === n - 1 ? l.r * 0.72 : (l.r + p.layers[i + 1].r) / 2, a = 0.95 - i * 0.24, from = i === n - 1 ? [mid * 0.72, -mid * 0.95, Z + mid * 0.35] : [mid * Math.cos(a), -0.012, Z + mid * Math.sin(a)];
    label(`Name ${l.name}`, l.name, from, [tall ? 1.55 : 1.95, -0.3, Z + 1.35 - i * 0.42], ink, { size: tall ? 0.16 : 0.22, t: 2.1 + i * 0.22 });
  });
  move(hub, 'rotation_euler.z', [[0, -0.5], [2.0, 0, 'settle']]);
  const a = [tall ? 0.7 : 0.75, 0, Z];
  camera([[0, view({ look: [0, 0, Z], yaw: 8, pitch: 10, wide: 3.3, tall: 3.5, lens: 60 })], [2.2, view({ look: a, yaw: 22, pitch: 16, wide: tall ? 4.5 : 5.2, tall: 3.5, lens: 60 }), 'glide'], [p.seconds, view({ look: a, yaw: 18, pitch: 14, wide: tall ? 4.4 : 5.0, tall: 3.35, lens: 60 }), 'glide']]);
  return { subjects: p.layers.map(l => `Name ${l.name}`) };
}
