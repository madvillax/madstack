// key: one big key is pressed, and light spills out from under it.
import { stage, camera, view, move, box, plastic, matte, glow, dial, text, fitText, empty } from '../kit.js';
export const defaults = { seconds: 2.5, mood: 'ink', word: 'Send', press: 0.9 };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 2.6, height: 0.8, bloom: 0.45 }), hub = empty('Cap', [0, 0, 0.92]), t = p.press;
  dial('lit', [[0, 0.02], [t, 0.02], [t + 0.12, 1], [t + 0.5, 0.75], [p.seconds, 0.6]]);
  box('Base', [2.7, 2.7, 0.42], plastic('#23262E', { name: 'Base', rough: 0.5 }), { at: [0, 0, 0.21], round: 0.16 }); box('Light', [2.0, 2.0, 0.1], glow(s.mood.accent, 9, { prop: 'lit' }), { at: [0, 0, 0.44], round: 0.05 });
  box('Key', [2.1, 2.1, 0.62], plastic('#F1EEE6', { name: 'Key', rough: 0.42 }), { round: 0.2, segments: 8 }).parent = hub;
  const w = fitText(text('Word', p.word, matte('#1B1A18', { name: 'Word' }), { at: [0, 0, 0.312], size: 0.6, depth: 0.012, lie: true }), 1.6); w.parent = hub;
  move(hub, 'location.z', [[0, 1.0], [t - 0.12, 1.0], [t, 0.8, 'leave'], [t + 0.14, 0.8], [t + 0.5, 1.0, 'pop']]);
  camera([[0, view({ look: [0, 0, 0.55], yaw: -26, pitch: 40, wide: 4.4, tall: 3.4, lens: 60 })], [p.seconds, view({ look: [0, 0, 0.6], yaw: -14, pitch: 36, wide: 3.9, tall: 3.15, lens: 60 }), 'glide']], { focus: hub, fstop: 4 });
  return { subjects: ['Base'] };
}
