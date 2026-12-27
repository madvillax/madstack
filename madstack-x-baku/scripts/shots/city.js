// city: a small city grows out of the ground around one building that matters.
import { stage, camera, view, move, box, plastic, glow, matte, text, fitText, visible, label, tube, draw } from '../kit.js';
export const defaults = { seconds: 4.5, mood: 'violet', name: 'Head office', size: 9, seed: 7 };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 5, height: 1.5 }), n = p.size, step = 0.72, half = (n - 1) / 2; let q = p.seed; const rnd = () => ((q = (q * 16807) % 2147483647) / 2147483647);
  const walls = ['#6F62C9', '#8478DB', '#5A4DB4'].map((c, i) => plastic(c, { name: `Wall ${i}`, rough: 0.6 })), win = glow('#FFD59A', 2.4, { name: 'Window' }), hero = plastic(s.mood.accent, { name: 'Hero' });
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const x = (i - half) * step, y = (j - half) * step, d = Math.hypot(i - half, j - half), main = i === half && j === half; if (!main && rnd() < 0.12) continue;
    const lane = j < half && i <= half && half - i <= 1, h = main ? 2.7 : Math.min(lane ? 0.75 : 9, Math.max(0.22, (1.55 - d * 0.2) * (0.45 + rnd() * 0.9))), w = main ? 0.56 : 0.42 + rnd() * 0.12, t = 0.2 + d * 0.13 + rnd() * 0.12 + (main ? 1.1 : 0);
    const b = box(main ? 'Main' : `B${i}.${j}`, [w, w, h], main ? hero : walls[Math.floor(rnd() * 3)], { at: [x, y, h / 2], round: 0.025, segments: 2 });
    for (let k = 0; k < Math.floor(h / 0.24) - 1; k++) for (const side of [-1, 1]) if (rnd() < (main ? 0.95 : 0.4)) box(`W${i}.${j}.${k}.${side}`, [w * 0.24, 0.01, 0.09], win, { at: [side * w * 0.21, -w / 2 - 0.002, -h / 2 + 0.2 + k * 0.24], round: 0 }).parent = b;
    move(b, 'location.z', [[t, -h / 2 - 0.03], [t + 0.9, h / 2, main ? 'pop' : 'settle']]);
  }
  if (p.name) label('Sign', p.name, [0.05, -0.29, 2.62], [0.75, -0.6, 3.3], matte(s.mood.print), { size: 0.3, t: 2.5 });
  camera([[0, view({ look: [0, 0, 0.6], yaw: -44, pitch: 34, wide: 6.6, tall: 4.6, lens: 45 })], [p.seconds, view({ look: [0.3, 0, 1.45], yaw: -14, pitch: 20, wide: 5.4, tall: 4.6, lens: 45 }), 'glide']]);
  return { subjects: ['Main', ...(p.name ? ['Sign'] : [])] };
}
