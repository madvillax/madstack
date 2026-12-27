// wave: a field of pillars breathes in a ripple. The last frame flows into the first, so it loops for ever.
import { stage, camera, view, move, box, plastic, link } from '../kit.js';
import bpy from 'bpy';
export const defaults = { seconds: 4, mood: 'clay', size: 21, height: 0.55 };
export function build(p) {
  const s = stage({ mood: p.mood, seconds: p.seconds, subject: 5, height: 1, floor: true }), n = p.size, step = 0.42, half = (n - 1) / 2, a = plastic('#FFE9C9', { name: 'Low', rough: 0.45 }), b = plastic('#F4A259', { name: 'High', rough: 0.4 }), c = plastic('#8E2F1C', { name: 'Core', rough: 0.4 });
  const src = [a, b, c].map((m, i) => box(`Src${i}`, [step * 0.9, step * 0.9, 2], m, { round: 0.05, segments: 3 })), K = 12, fps = bpy.context.scene.render.fps, end = p.seconds + 0 / fps;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const d = Math.hypot(i - half, j - half), ob = src[d < 1.6 ? 2 : (Math.round(d) % 3 === 0 ? 1 : 0)].copy(); ob.name = `C${i}.${j}`; link(ob); const x = (i - half) * step, y = (j - half) * step; ob.location = [x, y, 0];
    // key K+1 sits on the frame after the last one and equals key 0: no doubled frame, no jump
    move(ob, 'location.z', Array.from({ length: K + 1 }, (_, k) => [end * k / K, -0.35 + p.height * Math.exp(-d * 0.09) * Math.sin(2 * Math.PI * k / K - d * 0.75), 'glide']));
    const fc = ob.animation_data.action.layers.get(0).strips.get(0).channelbag(ob.animation_data.action.slots.get(0)).fcurves[0]; for (const kp of Array.from(fc.keyframe_points)) kp.interpolation = 'BEZIER'; const m = fc.modifiers.new('CYCLES'); fc.update();
  }
  for (const o of src) bpy.data.objects.remove(o);
  camera([[0, view({ look: [0, 0, 0.5], yaw: 38, pitch: 32, wide: 5.4, tall: 3.4, lens: 60 })]]);
  return { subjects: [] };
}
