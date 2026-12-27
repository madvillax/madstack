// globe: places on a globe light up and routes leap between them.
import { stage, camera, view, move, ball, tube, draw, plastic, matte, glow, text, empty, visible, metal, at, label } from '../kit.js';
export const defaults = { seconds: 5, mood: 'ink', places: { Delhi: [28.6, 77.2], London: [51.5, -0.1], Nairobi: [-1.3, 36.8], Singapore: [1.35, 103.8] }, routes: [['Delhi', 'London'], ['Delhi', 'Nairobi'], ['Delhi', 'Singapore']] };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3.4, height: 2 }), R = 1.35, Z = 1.75, tilt = empty('Tilt', [0, 0, Z]), hub = empty('Globe'); hub.parent = tilt;
  const at3 = ([la, lo], r = R) => { const a = la * Math.PI / 180, b = lo * Math.PI / 180; return [r * Math.cos(a) * Math.cos(b), r * Math.cos(a) * Math.sin(b), r * Math.sin(a)]; };
  ball('Sea', R, plastic(p.mood === 'ink' ? '#16243F' : '#F6F1E6', { rough: 0.42 })).parent = hub;
  const wire = matte(p.mood === 'ink' ? '#4A6090' : '#B8AE99', { name: 'Grid' }), ring = f => Array.from({ length: 96 }, (_, i) => f(i / 96 * 360));
  for (let la = -60; la <= 60; la += 20) tube(`Lat ${la}`, ring(d => at3([la, d], R + 0.002)), la ? 0.004 : 0.008, wire, { closed: true }).parent = hub;
  for (let lo = 0; lo < 180; lo += 20) tube(`Lon ${lo}`, ring(d => { const a = d * Math.PI / 180, b = lo * Math.PI / 180, r = R + 0.002; return [r * Math.cos(a) * Math.cos(b), r * Math.cos(a) * Math.sin(b), r * Math.sin(a)]; }), 0.004, wire, { closed: true }).parent = hub;
  const names = Object.keys(p.places), hot = glow(s.mood.accent, 3), ink = matte(s.mood.print), len = p.routes.length;
  for (const r of p.routes) for (const n of r) if (!p.places[n]) throw new Error(`globe: no place called ${n}`);
  const mid = names.map(n => at3(p.places[n])).reduce((a, b) => a.map((v, i) => v + b[i] / names.length), [0, 0, 0]), face = -Math.PI / 2 - Math.atan2(mid[1], mid[0]), lat = Math.asin(mid[2] / Math.hypot(...mid));
  names.forEach((n, i) => {
    const v = at3(p.places[n]), first = p.routes.findIndex(r => r[1] === n), t = first < 0 ? 0.5 : 1.0 + first * 0.45 + 0.75; const d = ball(`Pin ${n}`, 0.045, hot, v); d.parent = hub; visible(d, t); move(d, 'scale', [[t, [0.2, 0.2, 0.2]], [t + 0.35, [1, 1, 1], 'pop']]);
    const tag = text(`Tag ${n}`, n, ink, { at: [0, 0, 0], size: 0.17, depth: 0.01 }), h = empty(`Hang ${n}`, at3(p.places[n], R + 0.02)); h.parent = hub; tag.parent = h; tag.location = [0, 0.13, 0.4]; tag.rotation_euler = [0, 0, 0];   // the hanger faces the camera; the tag floats in front of it
    const c = h.constraints.new('COPY_ROTATION'); c.target = null; visible(tag, t + 0.1);
  });
  p.routes.forEach(([a, b], i) => {
    const u = at3(p.places[a], 1), v = at3(p.places[b], 1), dot = u.reduce((q, x, k) => q + x * v[k], 0), om = Math.acos(Math.min(1, Math.max(-1, dot))), N = 48, pts = [];
    for (let k = 0; k <= N; k++) { const f = k / N, A = Math.sin((1 - f) * om) / Math.sin(om), B = Math.sin(f * om) / Math.sin(om), r = R + 0.01 + Math.sin(f * Math.PI) * om * 0.28; pts.push(u.map((x, q) => (x * A + v[q] * B) * r)); }
    const arc = tube(`Route ${i}`, pts, 0.016, hot); arc.parent = hub; draw(arc, 1.0 + i * 0.45, 1.85 + i * 0.45, 'travel');
  });
  tilt.rotation_euler = [lat - 0.1, 0, 0]; move(hub, 'rotation_euler.z', [[0, face - 1.5], [1.5, face - 0.12, 'settle'], [p.seconds, face + 0.14, 'glide']]);
  const { cam } = camera([[0, view({ look: [0, 0, Z], pitch: 2, wide: 3.5, tall: 4.2, lens: 60 })], [p.seconds, view({ look: [0, 0, Z], pitch: 4, wide: 3.9, tall: 3.35, lens: 60 }), 'glide']]);
  for (const n of names) { bpyGet(`Hang ${n}`).constraints[0].target = cam; }
  return { subjects: ['Sea', ...names.map(n => `Tag ${n}`)] };
}
import bpy from 'bpy';
const bpyGet = n => bpy.data.objects.get(n);
