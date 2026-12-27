// words: short lines slam in on the beat and build a wall you can read.
import { stage, camera, view, move, card, plastic, matte, text, sizeOf, empty, visible, stagger } from '../kit.js';
export const defaults = { seconds: 3.5, mood: 'clay', lines: ['MAKE', 'LESS', 'NOISE'], beat: 0.4, star: 2 };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3.6, height: 2 }), n = p.lines.length, H = 0.94, gap = 0.06, W = 3.6, names = [];
  if (n > 5) throw new Error('words: 5 lines at most; split longer copy into two shots');
  p.lines.forEach((l, i) => {
    const star = i === p.star, z = 0.5 + (n - 1 - i) * (H + gap), t = 0.15 + i * p.beat, hub = empty(`Line ${i}`, [0, 0, z]);
    const c = card(`Slab ${i}`, W, H, plastic(star ? '#1B1512' : (i % 2 ? '#FFD9A8' : '#FFF3E4'), { name: `Slab ${i}`, rough: 0.4 }), { corner: 0.13, depth: 0.34, edge: 0.03 }), tx = text(`Word ${i}`, l, matte(star ? '#FFF3E4' : '#1B1512', { name: `Ink ${i}` }), { at: [0, -0.19, 0], size: 0.86, depth: 0.03 });
    const [w, , h] = [sizeOf(tx)[0], 0, sizeOf(tx)[1]], k = Math.min(1, (W - 0.4) / w); tx.data.size *= k; c.parent = hub; tx.parent = hub; names.push(c.name);
    if (t > 0) { visible(c, t - 0.1); visible(tx, t - 0.1); }
    // each slab flies in from the camera side, so it never passes through the ones already there
    move(hub, 'location.y', [[t - 0.12, -5], [t + 0.16, 0.12, 'leave'], [t + 0.36, 0, 'glide']]);
    move(hub, 'rotation_euler.x', [[t - 0.12, -0.5], [t + 0.16, 0, 'steady']]);
  });
  const mid = [0, 0, 0.5 + (n - 1) * (H + gap) / 2], tall = n * (H + gap);
  camera([[0, view({ look: mid, yaw: 18, pitch: 3, wide: W + 1.4, tall: tall + 1.2, lens: 45 })], [p.seconds, view({ look: mid, yaw: -10, pitch: 5, wide: W + 1.0, tall: tall + 0.75, lens: 45 }), 'glide']]);
  return { subjects: names };
}
