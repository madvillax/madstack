// layers: a flat thing lifts apart into its parts, and each part is named.
import { stage, camera, view, move, card, plastic, metal, glass, matte, label, empty, portrait, box, stagger, hex } from '../kit.js';
export const defaults = { seconds: 5, mood: 'paper', gap: 0.52, layers: [
  { name: 'Aluminium back', color: '#C9CCD2', look: 'metal' }, { name: 'Battery', color: '#2B2D33' }, { name: 'Logic board', color: '#1F7A5C', parts: true },
  { name: 'Display', color: '#FF5A36' }, { name: 'Cover glass', color: '#DDEBFF', look: 'glass' }] };
export function build(p) {
  const n = p.layers.length, T = p.seconds, tall = portrait(), s = stage({ mood: p.mood, seconds: T, subject: 3, height: 2 });
  const H = (n - 1) * p.gap, thin = 0.13, ink = matte(s.mood.print, { name: 'Ink' }), names = [];
  p.layers.forEach((l, i) => {
    const mat = l.look === 'metal' ? metal(l.color, { rough: 0.32 }) : l.look === 'glass' ? glass(l.color, { rough: 0.02 }) : plastic(l.color, { rough: 0.45 });
    const c = card(`Layer ${i}`, 2.0, 1.35, mat, { corner: 0.2, depth: thin - 0.02, edge: 0.018 }); names.push(c.name);
    c.rotation_euler = [-Math.PI / 2, 0, 0];
    const hub = empty(`Lift ${i}`, [0, 0, 0]); c.parent = hub; hub.rotation_euler = [0, 0, -0.42];
    if (l.parts) [[-0.5, 0.2, 0.42, 0.34], [0.1, 0.28, 0.3, 0.2], [0.55, 0.1, 0.24, 0.5], [-0.1, -0.3, 0.6, 0.2], [-0.62, -0.32, 0.2, 0.24]].forEach(([x, y, w, d], j) => { box(`Chip ${i}.${j}`, [w, d, 0.07], plastic(j % 2 ? '#20242B' : '#D8B45A'), { at: [x, y, thin / 2 + 0.03], round: 0.015 }).parent = hub; });
    const shut = 0.75 + i * thin * (p.layers.some(q => q.parts) ? 1.25 : 1), open = 0.45 + i * p.gap, t0 = 0.6 + (n - 1 - i) * 0.1;
    move(hub, 'location.z', [[0, shut], [t0, shut], [t0 + 1.1, open, 'settle']]);
    const side = tall ? 0.95 : 1.75, t = 1.7 + (n - 1 - i) * 0.16;
    label(`Name ${i}`, l.name, [0.93, -0.41, open], [side + 0.15, -0.6, open + 0.1], ink, { size: tall ? 0.17 : 0.22, t }); names.push(`Name ${i}`);
  });
  const look = [tall ? 0.55 : 0.95, 0, 0.45 + H / 2 + 0.05];
  camera([[0, view({ look: [0, 0, 1.0], yaw: 14, pitch: 24, wide: 3.6, tall: 2.6, lens: 60 })], [1.6, view({ look, yaw: 4, pitch: 17, wide: tall ? 4.4 : 5.2, tall: H + 1.7, lens: 60 }), 'travel'], [T, view({ look, yaw: -1, pitch: 15, wide: tall ? 4.3 : 5.0, tall: H + 1.6, lens: 60 }), 'glide']]);
  return { subjects: names };
}
