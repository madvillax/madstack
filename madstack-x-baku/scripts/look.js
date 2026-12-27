// Program behind `mx.mjs`. params: {shot, set, size, fps, blend, sheet?, frames?, glb?, notes?}
const mod = await import(`./shots/${params.shot}.js`), [w, h] = params.size ?? [1920, 1080];
const wrong = Object.keys(params.set ?? {}).filter(k => !(k in mod.defaults));
if (wrong.length) throw new Error(`${params.shot} has no setting ${wrong.join(', ')}. It has: ${Object.keys(mod.defaults).join(', ')}`);
if (params.glb && mod.web === false) throw new Error(`${params.shot} cannot go to the web. Render it as video instead.`);
await ba.session.reset({ width: w, height: h, fps: params.fps ?? 30 });
const kit = await import('./kit.js'), p = { ...mod.defaults, ...(params.set ?? {}) };
if (params.font) kit.useFont(params.font);
const r = mod.build(p), end = C.scene.frame_end, T = p.seconds, out = { shot: params.shot, frames: end, seconds: T };
// a shot cut short can show the wrong number, so refuse it
if (kit.notes.last > T + 0.02) throw new Error(`${params.shot} is still moving at ${T} s. With these settings it needs at least ${(Math.ceil(kit.notes.last * 10 + 5) / 10).toFixed(1)} s.`);
out.settles = +kit.notes.last.toFixed(2);
// subjects must be whole at the end
if (r.subjects?.length) { const bad = await kit.framing(ba, r.subjects, [T - 0.05]); if (bad.length) out.cropped = bad; }
if (params.notes) fs.write(params.notes, JSON.stringify(kit.stageNotes(T)));
if (params.samples) C.scene.eevee.taa_render_samples = params.samples;
C.scene.frame_set(end);
if (params.glb) {
  for (const o of Array.from(D.objects)) if (o.type === 'CURVE') { if (o.data.animation_data) o.data.animation_data.action = null; o.data.bevel_factor_end = 1; }
  for (const o of Array.from(D.objects)) { o.hide_render = false; }
  // text is most of the download: a counter is one mesh for each number it shows
  for (const o of Array.from(D.objects)) if (o.type === 'FONT') { const big = o.data.size > 0.9; o.data.resolution_u = big ? 6 : o.data.size > 0.4 ? 4 : 3; o.data.bevel_resolution = 0; if (!big) o.data.bevel_depth = 0; }
  bpy.ops.export_scene.gltf({ filepath: params.glb, export_format: 'GLB', export_apply: true, export_cameras: true, export_lights: false, export_animations: true, export_animation_mode: 'SCENE', export_force_sampling: true, export_frame_range: true, export_yup: true });
  out.glb = params.glb; return out;
}
if (params.blend) await ba.session.save({ path: params.blend });
if (params.sheet) { const fr = params.frames ?? [0.1, 0.3, 0.45, 0.6, 0.8, 1].map(u => Math.max(1, Math.round(end * u))); await ba.render.contact_sheet({ path: params.sheet, frames: fr, tile_width: params.tile ?? 640, cols: w > h ? 2 : 3 }); out.sheet = params.sheet; }
return out;
