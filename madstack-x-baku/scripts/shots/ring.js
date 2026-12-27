// ring: a ring fills to a percentage around the number.
import { stage, camera, view, move, tube, draw, ball, plastic, matte, counter, text, fitText, empty, visible, lightness } from '../kit.js';
export const defaults = { seconds: 3.5, mood: 'mint', percent: 72, caption: 'finished on day one' };
export function build(p) {
  if (!(p.percent > 0 && p.percent <= 100)) throw new Error('ring: percent must be above 0 and at most 100');
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3, height: 2 }), R = 1.15, u = p.percent / 100, ink = matte(s.mood.print), hub = empty('Ring', [0, 0, 1.75]);
  const N = 160, pts = q => Array.from({ length: N + 1 }, (_, i) => { const a = Math.PI / 2 - i / N * Math.PI * 2 * q; return [R * Math.cos(a), 0, R * Math.sin(a)]; });
  const track = tube('Track', pts(1).slice(0, N), 0.115, matte(lightness(s.mood.accent) > 0.7 ? s.mood.ink : '#FFFFFF', { name: 'Track' }), { closed: true }), fill = tube('Fill', pts(u), 0.15, plastic(s.mood.accent));
  const t0 = 0.45, t1 = 2.1, ease = v => 1 - Math.pow(1 - v, 3), ks = Array.from({ length: 41 }, (_, i) => i / 40); fill.data.bevel_factor_mapping_end = 'SPLINE';
  move(fill.data, 'bevel_factor_end', ks.map(k => [t0 + (t1 - t0) * k, ease(k), 'steady'])); visible(fill, t0);
  const cap = ball('Cap', 0.15, plastic(s.mood.accent)), tail = ball('Tail', 0.15, plastic(s.mood.accent), [0, 0, R]); visible(cap, t0); visible(tail, t0);
  move(cap, 'location', ks.map(k => { const a = Math.PI / 2 - ease(k) * u * Math.PI * 2; return [t0 + (t1 - t0) * k, [R * Math.cos(a), 0, R * Math.sin(a)], 'steady']; }));
  const num = counter('Number', 0, p.percent, ink, { t0, t1: t1 - 0.1, steps: 36, size: 0.72, depth: 0.05, format: v => Math.round(v) + '%' });
  for (const o of [track, fill, cap, tail, ...num]) o.parent = hub;
  move(hub, 'rotation_euler.z', [[0, -0.55], [2.2, 0.08, 'settle'], [p.seconds, 0.14, 'glide']]);
  if (p.caption) fitText(text('Caption', p.caption, ink, { at: [0, -0.5, 0.22], size: 0.24 }), 3);
  camera([[0, view({ look: [0, 0, 1.6], yaw: 0, pitch: 5, wide: 3.7, tall: 3.9, lens: 60 })], [p.seconds, view({ look: [0, 0, 1.6], yaw: 0, pitch: 5, wide: 3.4, tall: 3.5, lens: 60 }), 'glide']], { focus: hub, fstop: 5.6 });
  return { subjects: ['Track', num.at(-1).name, ...(p.caption ? ['Caption'] : [])] };
}
