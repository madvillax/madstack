// phone: a phone floats in and pieces of its screen lift off the glass.
import { stage, camera, view, move, card, plastic, matte, metal, picture, text, fitText, empty, stagger, glow, visible } from '../kit.js';
export const defaults = { seconds: 4, mood: 'violet', screen: null, title: 'Good morning', rows: [['Standup', '9:30'], ['Lunch with Ana', '13:00'], ['Ship it', '17:00']], button: 'Start the day' };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3, height: 2, floor: true }), hub = empty('Phone', [0, 0, 1.75]), W = 1.36, H = 2.86, on = o => { o.parent = hub; return o; };
  on(card('Body', W, H, metal('#3A3C44', { rough: 0.28 }), { corner: 0.24, depth: 0.16, edge: 0.035 }));
  on(card('Screen', W - 0.1, H - 0.1, p.screen ? picture(p.screen, { power: 1 }) : glow('#EDEAFF', 0.85, { name: 'Screen' }), { at: [0, -0.082, 0], corner: 0.2, depth: 0.012, edge: 0 }));
  if (!p.screen) {
    const dark = matte('#1C1830', { name: 'ScreenInk' }), soft = plastic('#FFFFFF', { name: 'Row' }), names = [plastic('#FF6FB1', { name: 'c0' }), plastic('#5B7CFF', { name: 'c1' }), plastic('#21C08B', { name: 'c2' })];
    const say = (n, b, x, z, size, align = 'LEFT', mat = dark, max = 0.7) => { const t = on(fitText(text(n, b, mat, { at: [x, -0.1, z], size, align, depth: 0.004, bevel: 0 }), max)); return t; };
    say('Hello', p.title, -0.5, 0.98, 0.17, 'LEFT', dark, 1.0);
    stagger(p.rows.slice(0, 3), ([a, b], t, i) => {
      const z = 0.5 - i * 0.46, row = empty(`Row ${i}`, [0, 0, z]); on(row);
      const c = card(`Card ${i}`, 1.1, 0.38, soft, { at: [0, -0.1, 0], corner: 0.09, depth: 0.03, edge: 0.008 }), d = card(`Tag ${i}`, 0.2, 0.2, names[i], { at: [-0.4, -0.125, 0], corner: 0.06, depth: 0.03, edge: 0.006 });
      const n = fitText(text(`What ${i}`, a, dark, { at: [-0.24, -0.125, 0.06], size: 0.105, align: 'LEFT', depth: 0.004, bevel: 0 }), 0.7), w = text(`When ${i}`, b, matte('#77718F', { name: 'Dim' }), { at: [-0.24, -0.125, -0.08], size: 0.085, align: 'LEFT', depth: 0.004, bevel: 0 });
      for (const o of [c, d, n, w]) o.parent = row;
      move(row, 'location', [[0, [0, 0, z]], [t, [0, 0, z]], [t + 0.8, [0.1 - i * 0.05, -0.42 + i * 0.08, z * 1.06], 'settle']]);
    }, { start: 1.1, total: 0.35 });
    const b = on(empty('Press', [0, 0, -1.08])); const bc = card('Button', 1.1, 0.3, plastic('#1C1830', { name: 'Btn' }), { at: [0, -0.1, 0], corner: 0.15, depth: 0.04 }), bt = fitText(text('Go', p.button, matte('#FFFFFF', { name: 'BtnInk' }), { at: [0, -0.128, 0], size: 0.11, depth: 0.004, bevel: 0 }), 0.95);
    bc.parent = b; bt.parent = b; move(b, 'location.y', [[1.5, 0], [2.2, -0.2, 'settle']]);
  }
  move(hub, 'location.z', [[0, 1.45], [1.2, 1.78, 'settle'], [p.seconds, 1.72, 'glide']]);
  move(hub, 'rotation_euler.z', [[0, -1.0], [1.3, -0.42, 'settle'], [p.seconds, -0.3, 'glide']]); move(hub, 'rotation_euler.x', [[0, 0.12], [1.3, -0.06, 'settle'], [p.seconds, -0.03, 'glide']]);
  const look = [0, 0, 1.72];
  camera([[0, view({ look, pitch: 6, wide: 2.2, tall: 3.9, lens: 60 })], [p.seconds, view({ look, yaw: 5, pitch: 5, wide: 2.0, tall: 3.25, lens: 60 }), 'glide']], { focus: hub, fstop: 5.6 });
  return { subjects: ['Body'] };
}
