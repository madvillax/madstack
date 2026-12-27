// toasts: messages arrive one after another and push the older ones up.
import { stage, camera, view, move, card, plastic, matte, text, fitText, empty, visible } from '../kit.js';
export const defaults = { seconds: 4, mood: 'mint', items: [['New order', 'Two flat whites'], ['Paid', '₹480 received'], ['Review', 'Best coffee in town'], ['Goal reached', '100 orders today']], every: 0.65 };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3.6, height: 2 }), n = p.items.length, H = 0.78, W = 3.3, z0 = 0.62, face = plastic('#FFFFFF', { name: 'Toast', rough: 0.45 }), ink = matte(s.mood.ink), dim = matte('#5F7F74', { name: 'Dim' }), dots = ['#FF7A59', '#2FA77F', '#5B7CFF', '#F2B134', '#C15BD6']; if (n > 5) throw new Error('toasts: 5 messages at most');
  p.items.forEach(([a, b], i) => {
    const t = 0.25 + i * p.every, h = empty(`Toast ${i}`, [0, 0, z0]), c = card(`Card ${i}`, W, H - 0.1, face, { corner: 0.2, depth: 0.12, edge: 0.025 }), d = card(`Dot ${i}`, 0.42, 0.42, plastic(dots[i % 5], { name: `Dot ${i}` }), { at: [-1.28, -0.08, 0], corner: 0.13, depth: 0.08, edge: 0.012 });
    const x = fitText(text(`Head ${i}`, a, ink, { at: [-0.9, -0.075, 0.12], size: 0.22, align: 'LEFT', depth: 0.008 }), 2.3), y = fitText(text(`Body ${i}`, b, dim, { at: [-0.9, -0.075, -0.15], size: 0.165, align: 'LEFT', depth: 0.008 }), 2.3); for (const o of [c, d, x, y]) { o.parent = h; visible(o, t - 0.02); }
    const up = [[t, z0]]; for (let j = i + 1; j < n; j++) { const q = 0.25 + j * p.every; up.push([q, z0 + (j - i - 1) * H], [q + 0.4, z0 + (j - i) * H, 'settle']); }
    move(h, 'location.z', up); move(h, 'location.y', [[t, -2.2], [t + 0.45, 0, 'settle']]); move(h, 'rotation_euler.x', [[t, -0.7], [t + 0.5, 0, 'pop']]);
  });
  const look = [0, 0, z0 + (n - 1) * H / 2 - 0.02], tall = n * H;
  camera([[0, view({ look, yaw: -22, pitch: 6, wide: W + 1.2, tall: tall + 1.2, lens: 55 })], [p.seconds, view({ look, yaw: -6, pitch: 4, wide: W + 0.8, tall: tall + 0.75, lens: 55 }), 'glide']]);
  return { subjects: p.items.map((_, i) => `Card ${i}`) };
}
