// road: the camera travels along a path from milestone to milestone.
import { stage, camera, view, move, box, plastic, matte, text, fitText, tube, draw, ball, empty, card, portrait, readable } from '../kit.js';
export const defaults = { seconds: 6, mood: 'paper', stops: [['2023', 'First sketch'], ['2024', '100 users'], ['2025', 'Seed round'], ['2026', 'One million']] };
export function build(p) {
  const n = p.stops.length, step = 3.4; if (n < 2 || n > 6) throw new Error('road: use 2 to 6 stops');
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 4, height: 1.6 }), L = (n - 1) * step, ink = matte(s.mood.ink), T0 = 0.4, T1 = p.seconds - 0.8, N = 120;
  const path = u => [u * L, -0.75 + 0.35 * Math.sin(u * L * 1.1), 0.05], pts = Array.from({ length: N + 1 }, (_, i) => path(i / N)); tube('Track', pts, 0.05, matte('#CFC7B8', { name: 'Track' }));
  const done = tube('Done', pts, 0.065, plastic(s.mood.accent)), leg = (T1 - T0) / (n - 1), head = ball('Head', 0.17, plastic(s.mood.accent, { name: 'Head' }), path(0)); done.data.bevel_factor_mapping_end = 'SPLINE';
  // rest briefly at every stop
  const cum = [0]; for (let i = 1; i <= N; i++) cum.push(cum[i - 1] + Math.hypot(...pts[i].map((v, k) => v - pts[i - 1][k]))); const S = u => { const f = u * N, i = Math.min(N - 1, Math.floor(f)); return (cum[i] + (cum[i + 1] - cum[i]) * (f - i)) / cum[N]; };
  const ks = []; for (let i = 0; i < n - 1; i++) for (let k = i ? 1 : 0; k <= 16; k++) { const f = k / 16, e = f * f * f * (f * (6 * f - 15) + 10); ks.push([T0 + (i + f) * leg, (i + e) / (n - 1)]); }
  move(done.data, 'bevel_factor_end', ks.map(([t, u]) => [t, S(u), 'steady'])); move(head, 'location', ks.map(([t, u]) => [t, path(u).map((v, i) => i === 2 ? 0.17 : v), 'steady']));
  p.stops.forEach(([when, what], i) => {
    const x = i * step, t = T0 + i * leg, last = i === n - 1, h = empty(`Stop ${i}`, [x, 0.5, 0]), c = card(`Board ${i}`, 2.3, 1.3, plastic(last ? s.mood.accent : '#FFFFFF', { name: `Board ${i}`, rough: 0.5 }), { at: [0, 0, 1.35], corner: 0.14, depth: 0.1 });
    const a = fitText(text(`When ${i}`, when, last ? matte(readable(s.mood.accent), { name: 'W' }) : ink, { at: [0, -0.07, 1.56], size: 0.5 }), 2), b = fitText(text(`What ${i}`, what, last ? matte(readable(s.mood.accent), { name: 'W2' }) : ink, { at: [0, -0.07, 1.02], size: 0.24 }), 2), legs = [-0.7, 0.7].map(q => box(`Leg ${i} ${q}`, [0.06, 0.06, 0.75], matte('#8E8678', { name: 'Leg' }), { at: [q, 0.02, 0.37], round: 0.01 }));
    for (const o of [c, a, b, ...legs]) o.parent = h;
    if (i) { const w = Math.max(0, t - 0.55); move(h, 'rotation_euler.x', [[w, 1.45], [t + 0.05, 0, 'pop']]); move(h, 'location.z', [[w, -0.02], [t + 0.05, 0, 'settle']]); }
  });
  const look = (u, z = 1.0) => [u * L, 0, z], v = u => view({ look: look(u), yaw: 16, pitch: 9, wide: 3.6, tall: 2.9, lens: 40 });
  camera([[0, v(0)], [T0, v(0), 'glide'], ...Array.from({ length: n - 1 }, (_, i) => [T0 + (i + 1) * leg, v((i + 1) / (n - 1)), 'travel']), [p.seconds, view({ look: look(1), yaw: 8, pitch: 7, wide: 3.3, tall: 2.6, lens: 40 }), 'glide']]);
  return { subjects: [`Board ${n - 1}`] };
}
