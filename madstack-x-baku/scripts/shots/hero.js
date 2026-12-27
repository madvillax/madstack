// hero: one object turns slowly while a strip of light travels across it.
import bpy from 'bpy';
import { stage, camera, view, move, lathe, text, plastic, metal, wear, empty, bringIn, hex, link, letters, notes } from '../kit.js';
export const defaults = { seconds: 4, mood: 'ink', model: null, tall: 2, turn: 50, title: 'NIGHT OIL', color: null };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 2.2, height: p.tall }), T = p.seconds;
  let hold;
  if (p.model) hold = bringIn(p.model, { tall: p.tall }).hold;
  else {   // stand-in bottle
    hold = empty('Hero');
    const k = p.tall / 2, body = [[0.001, 0], [0.40, 0], [0.46, 0.03], [0.48, 0.09]];
    for (let i = 0; i <= 14; i++) body.push([0.48, 0.12 + i * 0.07]);
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI / 2; body.push([0.19 + 0.29 * Math.cos(a), 1.10 + 0.27 * Math.sin(a)]); }
    body.push([0.19, 1.52]);
    const c = pr => pr.map(q => q.map(v => v * k));
    lathe('Bottle', c(body), wear(plastic(p.color ?? s.mood.accent, { rough: 0.3 }), { amount: 0.06, bump: 0.004 })).parent = hold;
    lathe('Collar', c([[0.2, 1.46], [0.235, 1.47], [0.235, 1.55], [0.2, 1.56]]), metal('#D9B26A', { rough: 0.18 })).parent = hold;
    const cap = [[0.001, 1.56], [0.25, 1.56]]; for (let i = 0; i <= 6; i++) cap.push([0.25, 1.58 + i * 0.06]); cap.push([0.23, 1.98], [0.001, 2.0]);
    lathe('Cap', c(cap), plastic('#15161A', { rough: 0.25 })).parent = hold;
    // letters set one by one round the glass, so the label follows the curve
    const ink = plastic('#FFF6E6', { name: 'LabelInk' }), r = 0.482 * k, set = letters('Label', p.title, ink, { size: 0.15 * k, depth: 0.004, bevel: 0 });
    const span = Math.max(...set.map(l => l.x + l.w)) - Math.min(...set.map(l => l.x)), fit = Math.min(1, 1.25 * r / span);
    for (const { ob, x, w } of set) { const a = (x + w / 2) * fit / r; ob.data.align_x = 'CENTER'; ob.data.size *= fit; ob.location = [r * Math.sin(a), -r * Math.cos(a), 0.66 * k]; ob.rotation_euler = [Math.PI / 2, 0, a]; ob.parent = hold; }
  }
  const a = p.turn * Math.PI / 180;   // ends almost facing us, so the front can be read in the last frame
  move(hold, 'rotation_euler.z', [[0, -0.86 * a], [T, 0.14 * a, 'glide']]);
  // the sweep: a narrow light on an arm, so its reflection slides over the surface
  const l = bpy.data.lights.new('Sweep', 'AREA'); l.energy = 260; l.shape = 'RECTANGLE'; l.size = 0.25; l.size_y = 3.2; l.color = hex('#FFFFFF').slice(0, 3);
  const arm = empty('SweepArm', [0, 0, p.tall * 0.55]), lo = link(bpy.data.objects.new('Sweep', l));
  lo.parent = arm; lo.location = [0, -3.4, 0]; lo.rotation_euler = [Math.PI / 2, 0, 0];
  notes.lights.push({ name: 'Sweep', on: 'SweepArm', at: [0, -3.4, 0], aim: [0, 0, 0], watts: 260, size: [0.25, 3.2], colour: '#FFFFFF' });
  move(arm, 'rotation_euler.z', [[0, -1.5], [T * 0.75, 1.3, 'glide'], [T, 1.5, 'glide']]);
  const look = [0, 0, p.tall * 0.5];
  camera([[0, view({ look, yaw: 0, pitch: 4, wide: 2.0, tall: p.tall * 1.45, lens: 85 })], [T, view({ look, yaw: 0, pitch: 7, wide: 1.7, tall: p.tall * 1.2, lens: 85 }), 'glide']], { fstop: 4 });
  return { subjects: p.model ? [] : ['Bottle', 'Cap'] };
}
