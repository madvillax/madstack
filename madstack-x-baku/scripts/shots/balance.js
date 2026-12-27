// balance: two things drop on a beam, and the heavier one wins.
import { stage, camera, view, move, box, lathe, ball, plastic, metal, matte, text, fitText, empty, card, readable } from '../kit.js';
export const defaults = { seconds: 4, mood: 'mint', left: { name: 'Meetings', value: '6 h' }, right: { name: 'Real work', value: '31 h' }, heavier: 'right' };
export function build(p) {
  if (!['left', 'right', 'same'].includes(p.heavier)) throw new Error("balance: heavier must be 'left', 'right' or 'same'");
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 4, height: 2 }), ink = matte(s.mood.print), way = { left: -1, right: 1, same: 0 }[p.heavier], beam = empty('Beam', [0, 0, 1.02]), A = 0.2 * way;
  lathe('Pivot', [[0.001, 0], [0.62, 0], [0.62, 0.05], [0.1, 0.92], [0.001, 0.95]], plastic(s.mood.ink, { name: 'Pivot' }));
  box('Plank', [4.6, 0.95, 0.12], plastic('#F6F1E6', { name: 'Plank' }), { round: 0.05 }).parent = beam; ball('Axle', 0.13, metal('#D9B26A'), [0, -0.5, 0]).parent = beam;
  const put = (side, d, big, t) => {
    const w = big ? 1.35 : 0.85, h = empty(`Load ${side}`, [side * 1.55, 0, 0]); h.parent = beam;
    const b = box(`Block ${side}`, [w, 0.8, w * 0.92], plastic(big ? s.mood.accent : '#7FB8A4', { name: `Load ${side}` }), { at: [0, 0, 0.06 + w * 0.46], round: 0.09 }), v = fitText(text(`Value ${side}`, d.value, matte(big ? readable(s.mood.accent) : '#FFFFFF', { name: `V${side}` }), { at: [0, -0.41, 0.06 + w * 0.46], size: big ? 0.42 : 0.28 }), w * 0.84);
    const n = fitText(text(`Name ${side}`, d.name, ink, { at: [0, -0.2, 0.06 + w * 0.92 + 0.24], size: 0.24 }), 1.7); for (const o of [b, v, n]) o.parent = h;
    move(h, 'location.z', [[0, 3.6], [t, 3.6], [t + 0.42, 0, 'leave']]);
  };
  const L = way <= 0, l0 = 0.35, r0 = 1.05; put(-1, p.left, way === -1 || way === 0, l0); put(1, p.right, way === 1 || way === 0, r0);
  // positive rotation about Y lowers the right side
  move(beam, 'rotation_euler.y', [[0, 0], [l0 + 0.42, 0], [l0 + 0.62, -0.13, 'settle'], [r0 + 0.42, -0.13], [r0 + 0.78, A * 1.18, 'settle'], [r0 + 1.15, A * 0.92, 'glide'], [r0 + 1.55, A, 'glide']]);
  const look = [0, 0, 1.5];
  camera([[0, view({ look, yaw: -14, pitch: 8, wide: 5.6, tall: 3.9, lens: 50 })], [p.seconds, view({ look, yaw: 8, pitch: 6, wide: 5.8, tall: 3.5, lens: 50 }), 'glide']]);
  return { subjects: ['Plank', 'Name -1', 'Name 1'] };
}
