// drums: a mechanical counter rolls to the number.
import { stage, camera, view, move, box, lathe, plastic, metal, matte, text, fitText, empty, glass } from '../kit.js';
export const defaults = { seconds: 3.5, mood: 'clay', number: '20,480', caption: 'cups poured this year' };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 3.4, height: 1.6 }), chars = Array.from(String(p.number)), R = 0.72, wide = c => /\d/.test(c) ? 0.62 : 0.26;
  if (chars.length > 9) throw new Error('drums: 9 characters at most, for example 1,284,000 or 20.5K');
  const W = chars.reduce((a, c) => a + wide(c), 0), Z = 1.35, drum = plastic('#F7F3EA', { rough: 0.5 }), ink = matte('#1B1A18'); let x = -W / 2;
  chars.forEach((c, i) => {
    const w = wide(c), cx = x + w / 2; x += w;
    if (!/\d/.test(c)) { text(`Mark ${i}`, c, matte('#F7F3EA', { name: 'Mark' }), { at: [cx, -R - 0.02, Z], size: 0.5 }); box(`Gap ${i}`, [w, 1.2, 1.1], matte('#120E0C', { name: 'Gap' }), { at: [cx, 0, Z], round: 0 }); return; }
    const hub = empty(`Drum ${i}`, [cx, 0, Z]), d = lathe(`Wheel ${i}`, [[0.001, -w / 2 + 0.025], [R - 0.02, -w / 2 + 0.025], [R, -w / 2 + 0.045], [R, w / 2 - 0.045], [R - 0.02, w / 2 - 0.025], [0.001, w / 2 - 0.025]], drum, { sides: 120 });
    d.rotation_euler = [0, Math.PI / 2, 0]; d.parent = hub;
    for (let k = 0; k < 10; k++) { const a = k * Math.PI / 5, t = text(`D${i}.${k}`, k, ink, { size: 0.46, depth: 0.006, bevel: 0 }); t.parent = hub; t.location = [0, -(R + 0.002) * Math.cos(a), -(R + 0.002) * Math.sin(a)]; t.rotation_euler = [Math.PI / 2 + a, 0, 0]; }
    const rest = -Number(c) * Math.PI / 5, spin = Math.PI * 2 * (1 + (i % 3) * 0.5 + 0.0), whole = Math.PI * 2 * Math.round(spin / (Math.PI * 2));
    move(hub, 'rotation_euler.x', [[0.25, rest + whole + Math.PI / 5 * (i + 2)], [1.5 + i * 0.18, rest, 'settle']]);
  });
  const frame = plastic(s.mood.ink, { rough: 0.35 });
  box('Top', [W + 0.36, 0.5, 0.52], frame, { at: [0, -0.62, Z + 0.62], round: 0.08 }); box('Bottom', [W + 0.36, 0.5, 0.52], frame, { at: [0, -0.62, Z - 0.62], round: 0.08 });
  box('Left', [0.18, 1.7, 1.76], frame, { at: [-W / 2 - 0.1, -0.02, Z], round: 0.08 }); box('Right', [0.18, 1.7, 1.76], frame, { at: [W / 2 + 0.1, -0.02, Z], round: 0.08 });
  box('Foot', [W + 0.7, 1.9, 0.47], frame, { at: [0, 0, 0.235], round: 0.08 });
  if (p.caption) fitText(text('Caption', p.caption, matte(p.mood === 'ink' || p.mood === 'violet' ? '#101014' : '#FFF3E4'), { at: [0, -0.97, 0.24], size: 0.2, depth: 0.012 }), W + 0.3);
  const look = [0, -0.4, 1.12];
  camera([[0, view({ look, yaw: -24, pitch: 14, wide: W + 1.9, tall: 3.2, lens: 55 })], [p.seconds, view({ look, yaw: 0, pitch: 8, wide: W + 1.3, tall: 2.8, lens: 55 }), 'settle']]);
  return { subjects: ['Top', 'Foot', 'Left', 'Right'] };
}
