// trend: a line draws itself through the data with a ball at its head, then the last value lands.
import { stage, camera, view, move, box, plastic, matte, text, tube, draw, ball, glow, visible, fitText, at } from '../kit.js';
export const defaults = { seconds: 4, mood: 'ink', title: 'Weekly active users', end: '48K', data: [4, 6, 5, 9, 8, 14, 13, 22, 30, 48], labels: ['Jan', 'Oct'] };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 4, height: 2 }), n = p.data.length, W = 5, H = 2.1, hi = Math.max(...p.data), lo = Math.min(0, ...p.data);
  const pt = p.data.map((v, i) => [-W / 2 + W * i / (n - 1), 0, 0.45 + H * (v - lo) / (hi - lo)]), ink = matte(s.mood.print), t0 = 0.4, t1 = p.seconds * 0.62;
  // distance along the line, so the ball and the line's head stay together
  const cum = [0]; for (let i = 1; i < n; i++) cum.push(cum[i - 1] + Math.hypot(pt[i][0] - pt[i - 1][0], pt[i][2] - pt[i - 1][2]));
  const total = cum[n - 1], ease = u => u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  const along = u => { const d = u * total; let i = 1; while (i < n - 1 && cum[i] < d) i++; const f = (d - cum[i - 1]) / (cum[i] - cum[i - 1]); return pt[i].map((v, k) => pt[i - 1][k] + (v - pt[i - 1][k]) * f); };
  const line = tube('Line', pt, 0.045, glow(s.mood.accent, 2.2)); line.data.bevel_factor_mapping_end = 'SPLINE';
  const keys = Array.from({ length: 49 }, (_, i) => i / 48);
  move(line.data, 'bevel_factor_end', keys.map(u => [t0 + (t1 - t0) * u, ease(u), 'steady']));
  const head = ball('Head', 0.12, plastic('#FFFFFF', { rough: 0.2 }), pt[0]); move(head, 'location', keys.map(u => [t0 + (t1 - t0) * u, along(ease(u)), 'steady']));
  pt.forEach((q, i) => { const u = keys.find(k => ease(k) * total >= cum[i] - 1e-6) ?? 1, t = t0 + (t1 - t0) * u; const b = box(`Post ${i}`, [0.035, 0.035, q[2]], matte(p.mood === 'ink' ? '#3A4157' : '#9C968A'), { at: [q[0], 0.05, q[2] / 2], round: 0.008 }); move(b, 'location.z', [[Math.max(0, t - 0.25), -q[2] / 2 - 0.02], [t + 0.25, q[2] / 2, 'settle']]); });
  if (p.labels) { text('First', p.labels[0], ink, { at: [pt[0][0], -0.4, 0.13], size: 0.2 }); text('Last', p.labels[1], ink, { at: [pt[n - 1][0], -0.4, 0.13], size: 0.2 }); }
  const e = pt[n - 1], end = text('End', p.end, plastic(s.mood.accent), { at: [e[0], -0.05, e[2] + 0.45], size: 0.55, depth: 0.05 }); visible(end, t1 - 0.05); move(end, 'scale', [[t1 - 0.05, [0.4, 0.4, 0.4]], [t1 + 0.35, [1, 1, 1], 'pop']]);
  if (p.title) fitText(text('Title', p.title, ink, { at: [-W / 2, 0, 3.05], size: 0.3, align: 'LEFT' }), W * 0.8);
  camera([[0, view({ look: [0, 0, 1.7], yaw: -20, pitch: 8, wide: W + 1.9, tall: 4.1, lens: 50 })], [t1 + 0.3, view({ look: [0.15, 0, 1.7], yaw: 6, pitch: 7, wide: W + 1.7, tall: 3.9, lens: 50 }), 'glide'], [p.seconds, view({ look: [0.15, 0, 1.7], yaw: 9, pitch: 7, wide: W + 1.6, tall: 3.8, lens: 50 }), 'glide']]);
  return { subjects: ['Line', 'End', ...(p.title ? ['Title'] : [])] };
}
