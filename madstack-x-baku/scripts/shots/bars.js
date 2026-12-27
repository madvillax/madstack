// bars: columns grow to their true height and the values count up with them.
import { stage, camera, view, move, box, plastic, matte, text, counter, stagger, fitText, portrait } from '../kit.js';
export const defaults = { seconds: 4, mood: 'paper', title: 'Orders per month', unit: '', prefix: '', star: -1, data: [['Jan', 120], ['Feb', 180], ['Mar', 160], ['Apr', 260], ['May', 410]] };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 4, height: 2 }), n = p.data.length, step = 0.95, W = (n - 1) * step, max = Math.max(...p.data.map(d => d[1]));
  if (p.data.some(d => d[1] < 0)) throw new Error('bars: values must be zero or more');
  const star = p.star < 0 ? p.data.findIndex(d => d[1] === max) : p.star, quiet = plastic(p.mood === 'paper' ? '#B9B3A6' : '#8B8FA3', { name: 'Quiet' }), loud = plastic(s.mood.accent, { name: 'Loud' }), ink = matte(s.mood.print), names = [];
  stagger(p.data, ([name, v], t, i) => {
    const h = Math.max(0.03, 2.4 * v / max), x = -W / 2 + i * step, b = box(`Bar ${i}`, [0.62, 0.62, h], i === star ? loud : quiet, { at: [x, 0, h / 2], round: 0.05 });
    move(b, 'location.z', [[t, -h / 2 - 0.02], [t + 1.1, h / 2, 'settle']]); names.push(b.name);
    fitText(text(`Month ${i}`, name, ink, { at: [x, -1.0, 0.1], size: 0.22 }), 0.85); names.push(`Month ${i}`);
    const val = counter(`Value ${i}`, 0, v, ink, { t0: t, t1: t + 1.0, size: i === star ? 0.3 : 0.22, at: [x, -0.1, 0.2], format: q => p.prefix + (Number.isInteger(v) ? Math.round(q).toLocaleString('en-US') : q.toFixed(1)) + p.unit });
    val.forEach(o => { fitText(o, 0.9); move(o, 'location.z', [[t, 0.2], [t + 1.1, h + 0.24, 'settle']]); }); names.push(val.at(-1).name);
  }, { start: 0.35, total: 0.8 });
  if (p.title) { fitText(text('Title', p.title, ink, { at: [0, 0.4, 3.35], size: 0.34 }), W + 1.2); names.push('Title'); }
  const look = [0, 0, 1.68];
  camera([[0, view({ look, yaw: -16, pitch: 9, wide: W + 2.3, tall: 4.2, lens: 55 })], [p.seconds, view({ look, yaw: 0, pitch: 6, wide: W + 2.3, tall: 3.95, lens: 55 }), 'settle']]);
  return { subjects: names };
}
