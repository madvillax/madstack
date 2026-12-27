// madstack x baku: the kit. Light, surfaces, camera and timing for short 3D shots.
// Run with: ba --session NAME script --root WORKDIR --module_paths THIS_FOLDER -
//   import { stage, camera, move, plastic } from './kit.js';
// Units are metres, Z is up, the camera looks along +Y, and time is in seconds.
import bpy from 'bpy';
import { Vector } from 'mathutils';
const D = bpy.data, C = bpy.context;

// ---------- colour ----------
// Blender's sockets are linear; people write sRGB hex.
export function hex(h, alpha = 1) {
  const s = h.replace('#', '');
  const ch = [0, 2, 4].map(i => parseInt(s.slice(i, i + 2), 16) / 255);
  return [...ch.map(c => (c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4))), alpha];
}

// How light a colour looks (0 to 1), and the text colour that reads on it.
export const lightness = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255).map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export const readable = c => lightness(c) > 0.45 ? '#1B1A18' : '#FFFFFF';

export const MOODS = {
  // floor and wall colour, world light, then watts for key / fill / rim, and light colours
  paper:  { set: '#E9E4DA', world: '#FFFFFF', air: 0.85, key: 430, fill: 120, rim: 160, warm: '#FFF1DE', cool: '#E4EEFF', ink: '#1B1A18', accent: '#FF5A36' },
  ink:    { set: '#0B0C10', world: '#1A2030', air: 0.25, key: 620, fill: 40,  rim: 900, warm: '#FFE2C2', cool: '#7FA8FF', ink: '#F3F1EC', accent: '#FFB13D' },
  clay:   { set: '#C9694A', world: '#FFD9C4', air: 0.45, key: 520, fill: 120, rim: 240, warm: '#FFE6CF', cool: '#FFD2E0', ink: '#2A100A', print: '#FFF3E6', accent: '#FFE9C9' },
  mint:   { set: '#A9D6C3', world: '#EAFFF6', air: 0.75, key: 420, fill: 120, rim: 200, warm: '#FFF6E2', cool: '#DDF4FF', ink: '#0E2A22', accent: '#FF7A59' },
  violet: { set: '#2A1F5C', world: '#5B46C9', air: 0.35, key: 620, fill: 90,  rim: 760, warm: '#FFD9F2', cool: '#8FA2FF', ink: '#F6F2FF', accent: '#FF6FB1' },
};

// ---------- small makers ----------
export function link(ob) { C.scene.collection.objects.link(ob); return ob; }
export function empty(name, at = [0, 0, 0]) { const e = D.objects.new(name, null); e.location = at; e.empty_display_size = 0.2; return link(e); }
export function parent(child, to) { child.parent = to; return child; }

export function mesh(name, verts, faces, mat, { smooth = false } = {}) {
  const me = D.meshes.new(name);
  me.from_pydata(verts, [], faces); me.update();
  if (smooth) me.shade_smooth();
  const ob = link(D.objects.new(name, me));
  if (mat) me.materials.append(mat);
  return ob;
}

// Rounded box. Sharp CG edges look fake: every real edge catches a thin line of light.
export function box(name, size, mat, { at = [0, 0, 0], round = 0.03, segments = 4 } = {}) {
  const [x, y, z] = size.map(v => v / 2);
  const v = [[-x, -y, -z], [x, -y, -z], [x, y, -z], [-x, y, -z], [-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]];
  const f = [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [1, 2, 6, 5], [2, 3, 7, 6], [3, 0, 4, 7]];
  const ob = mesh(name, v, f, mat, { smooth: true });
  ob.location = at;
  const w = Math.min(round, x * 0.98, y * 0.98, z * 0.98);
  if (w > 0) { const b = ob.modifiers.new('Round', 'BEVEL'); b.width = w; b.segments = segments; b.limit_method = 'ANGLE'; b.harden_normals = true; }
  return ob;
}

// Flat card with rounded corners in the picture plane, facing the camera (-Y).
export function card(name, w, h, mat, { at = [0, 0, 0], corner = 0.12, depth = 0.05, steps = 10, edge = 0.008 } = {}) {
  const r = Math.min(corner, w / 2, h / 2), pts = [];
  for (const [cx, cz, a0] of [[w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, 1], [-w / 2 + r, -h / 2 + r, 2], [w / 2 - r, -h / 2 + r, 3]])
    for (let i = 0; i <= steps; i++) { const a = (a0 + i / steps) * Math.PI / 2; pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]); }
  const n = pts.length, v = [...pts.map(p => [p[0], -depth / 2, p[1]]), ...pts.map(p => [p[0], depth / 2, p[1]])];
  const f = [Array.from({ length: n }, (_, i) => i), Array.from({ length: n }, (_, i) => 2 * n - 1 - i)];
  for (let i = 0; i < n; i++) { const j = (i + 1) % n; f.push([i, i + n, j + n, j]); }
  const ob = mesh(name, v, f, mat, { smooth: true });
  ob.location = at;
  const uv = ob.data.uv_layers.new({ name: 'UV' }), order = f.flat();
  uv.data.foreach_set('uv', order.flatMap(i => [v[i][0] / w + 0.5, v[i][2] / h + 0.5]));
  if (edge > 0) { const b = ob.modifiers.new('Edge', 'BEVEL'); b.width = Math.min(edge, depth * 0.45); b.segments = 3; b.limit_method = 'ANGLE'; b.angle_limit = 0.9; b.harden_normals = true; }
  return ob;
}

// Turned shape: profile is [[radius, z], ...] from bottom to top.
export function lathe(name, profile, mat, { at = [0, 0, 0], sides = 96 } = {}) {
  const v = [], f = [], m = profile.length;
  for (const [r, z] of profile) for (let i = 0; i < sides; i++) { const a = i / sides * Math.PI * 2; v.push([r * Math.cos(a), r * Math.sin(a), z]); }
  for (let k = 0; k < m - 1; k++) for (let i = 0; i < sides; i++) { const j = (i + 1) % sides; f.push([k * sides + i, k * sides + j, (k + 1) * sides + j, (k + 1) * sides + i]); }
  if (profile[0][0] > 1e-4) f.push(Array.from({ length: sides }, (_, i) => sides - 1 - i));
  if (profile[m - 1][0] > 1e-4) f.push(Array.from({ length: sides }, (_, i) => (m - 1) * sides + i));
  const ob = mesh(name, v, f, mat, { smooth: true });
  ob.location = at;
  const e = ob.modifiers.new('Edge', 'BEVEL'); e.width = 0.006; e.segments = 3; e.limit_method = 'ANGLE'; e.angle_limit = 0.6; e.harden_normals = true;
  return ob;
}

// First font that loads on this machine wins; pass font: '/abs/brand.ttf' to use your own.
const FONTS = ['/System/Library/Fonts/Avenir Next.ttc', '/System/Library/Fonts/Supplemental/Arial Bold.ttf', 'C:/Windows/Fonts/segoeuib.ttf',
  '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf'];
let house = null;
// Many display fonts lack signs such as the rupee. Text with one of these uses the first font here that loads.
const WIDE = ['/System/Library/Fonts/HelveticaNeue.ttc', ...FONTS.slice(2)];
export function useFont(path) { house = path; }
function face(path, body = '') {
  if (!path && !house && /[^\u0000-\u024F\u2010-\u2026\u20AC]/.test(body)) for (const f of WIDE) { try { return D.fonts.load(f, { check_existing: true }); } catch (e) { /* next */ } }
  for (const f of path ? [path] : house ? [house] : FONTS) { try { return D.fonts.load(f, { check_existing: true }); } catch (e) { if (path || house) throw new Error(`Font not found: ${f}`); } }
  return null;   // Blender's built-in font
}

// Kept while building: what glTF cannot carry (stage.json for the web) and when things land (sound).
export const notes = { show: {}, grow: {}, dials: {}, glows: {}, cues: [], lights: [], mood: null };

// Text that faces the camera, centred on its own height.
export function text(name, body, mat, { at = [0, 0, 0], size = 0.4, depth = 0.02, align = 'CENTER', font = null, bevel = 0.003, spacing = 1, lie = false } = {}) {
  const cu = D.curves.new(name, 'FONT');
  cu.body = String(body); cu.size = size; cu.extrude = depth / 2; cu.bevel_depth = Math.min(bevel, size * 0.02); cu.bevel_resolution = 2;
  cu.align_x = align; cu.align_y = 'CENTER'; cu.space_character = spacing;
  const f = face(font, String(body)); if (f) cu.font = f;
  if (mat) cu.materials.append(mat);
  const ob = link(D.objects.new(name, cu));
  ob.location = at; ob.rotation_euler = [lie ? 0 : Math.PI / 2, 0, 0];
  return ob;
}

export const sizeOf = ob => { C.view_layer.update(); return ob.dimensions.toArray(); };

// Shrink text until it is no wider than `width`. Real names are longer than sample names.
export function fitText(ob, width) { const w = sizeOf(ob)[0]; if (w > width) { ob.data.size *= width / w; C.view_layer.update(); } return ob; }

// One object per letter, spaced as the font spaces them. Returns [{ob, x}] with spaces left out.
export function letters(name, word, mat, o = {}) {
  const probe = text(name + ' probe', word, null, { ...o, at: [0, 0, 0], align: 'LEFT' }), full = sizeOf(probe)[0], out = [];
  const chars = Array.from(word);
  chars.forEach((ch, i) => {
    if (!ch.trim()) return;
    probe.data.body = chars.slice(0, i + 1).join(''); const end = sizeOf(probe)[0];
    const ob = text(`${name} ${i} ${ch}`, ch, mat, { ...o, at: [0, 0, 0], align: 'LEFT' }), w = sizeOf(ob)[0];
    const x = (o.at?.[0] ?? 0) + end - w - full / 2;
    ob.location = [x, o.at?.[1] ?? 0, o.at?.[2] ?? 0]; out.push({ ob, x, w });
  });
  D.objects.remove(probe);
  return out;
}

// A number that counts. Text cannot be keyframed, so this swaps a short run of ready-made texts.
export function counter(name, from, to, mat, { t0 = 0, t1 = 1, steps = 24, format = v => String(Math.round(v)), ...o } = {}) {
  const made = [];
  let last = null;
  for (let i = 0; i <= steps; i++) {
    const u = i / steps, body = format(from + (to - from) * u), t = t0 + (t1 - t0) * (1 - Math.pow(1 - u, 0.5));
    if (body !== last) made.push({ t, body }); last = body;
  }
  return made.map((m, i) => visible(text(`${name} ${i}`, m.body, mat, o), i ? m.t : 0, made[i + 1]?.t ?? Infinity));
}

// A tube through points. draw() grows it from the first point to the last.
export function tube(name, pts, radius, mat, { closed = false, smooth = false } = {}) {
  const cu = D.curves.new(name, 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = radius; cu.bevel_resolution = 6; cu.use_fill_caps = true;
  const sp = cu.splines.new(smooth ? 'NURBS' : 'POLY'); sp.points.add(pts.length - 1);
  sp.points.foreach_set('co', pts.flatMap(q => [...q, 1])); sp.use_cyclic_u = closed;
  if (smooth) { sp.use_endpoint_u = true; sp.order_u = 4; sp.resolution_u = 8; }
  if (mat) cu.materials.append(mat);
  return link(D.objects.new(name, cu));
}
export function draw(tb, t0, t1, feel = 'travel', upTo = 1) {
  tb.data.bevel_factor_mapping_end = 'SPLINE';
  move(tb.data, 'bevel_factor_end', [[t0, 0], [t1, upTo, feel]]); notes.cues.push({ t: t0, kind: 'swish', long: t1 - t0 }); if (t0 > 0) visible(tb, t0); return tb;
}

export const ballProfile = (r, n = 32) => Array.from({ length: n + 1 }, (_, i) => [Math.max(1e-5, r * Math.sin(i / n * Math.PI)), -r * Math.cos(i / n * Math.PI)]);
export const ball = (name, r, mat, at = [0, 0, 0]) => lathe(name, ballProfile(r), mat, { at, sides: 64 });

// A caption with a thin line to the thing it names.
export function label(name, body, from, to, mat, { size = 0.16, t = 0, right = true } = {}) {
  const ln = tube(name + ' line', [from, to], 0.006, mat), dot = ball(name + ' dot', 0.022, mat, from);
  const tx = text(name, body, mat, { at: [to[0] + (right ? 0.08 : -0.08), to[1], to[2]], size, align: right ? 'LEFT' : 'RIGHT', depth: 0.008 });
  draw(ln, t, t + 0.35, 'settle'); if (t > 0) { visible(dot, t); visible(tx, t + 0.2); }
  move(tx, 'location.x', [[t + 0.2, tx.location[0] + (right ? 0.12 : -0.12)], [t + 0.65, tx.location[0], 'settle']]);
  return { ln, dot, tx };
}

// Bring in the user's own model, stand it on the floor and scale it to `tall` metres. Returns one handle to move.
export function bringIn(path, { tall = 2, at = [0, 0, 0], turn = 0 } = {}) {
  const before = new Set(Array.from(D.objects).map(o => o.name)), ext = path.split('.').pop().toLowerCase(), w = bpy.ops.wm;
  if (ext === 'blend') { const got = D.libraries.load(path, { objects: Object.values(D.libraries.load(path).objects ?? {}).map(o => o.name ?? o) }); for (const o of got.objects) if (o && !['CAMERA', 'LIGHT'].includes(o.type)) link(o); }
  else if (ext === 'glb' || ext === 'gltf') bpy.ops.import_scene.gltf({ filepath: path });
  else if (ext === 'obj') w.obj_import({ filepath: path }); else if (ext === 'stl') w.stl_import({ filepath: path });
  else if (ext === 'fbx') w.fbx_import({ filepath: path }); else if (ext === 'ply') w.ply_import({ filepath: path });
  else if (ext.startsWith('usd')) w.usd_import({ filepath: path });
  else throw new Error(`Cannot import .${ext}. Use glb, gltf, obj, fbx, stl, ply, usd or blend.`);
  const fresh = Array.from(D.objects).filter(o => !before.has(o.name)); C.view_layer.update();
  const lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9];
  for (const o of fresh) if (['MESH', 'CURVE', 'FONT', 'SURFACE'].includes(o.type)) for (const c of Array.from(o.bound_box)) {
    const q = o.matrix_world.matmul(Vector(Array.from(c))); for (let i = 0; i < 3; i++) { lo[i] = Math.min(lo[i], q[i]); hi[i] = Math.max(hi[i], q[i]); } }
  if (hi[2] < lo[2]) throw new Error(`Nothing visible in ${path}`);
  let plain = null;   // obj, stl and ply often arrive with no surface at all: smooth them and give them a quiet one
  for (const o of fresh) if (o.type === 'MESH' && !Array.from(o.material_slots).some(m => m.material)) { plain ??= plastic('#B9B4AA', { name: 'Model surface' }); o.data.materials.clear(); o.data.materials.append(plain); o.data.set_sharp_from_angle({ angle: 0.6 }); for (const f of Array.from(o.data.polygons)) f.use_smooth = true; }
  const s = tall / (hi[2] - lo[2]), hold = empty('Model'), inner = empty('Model fit');
  for (const o of fresh) if (!o.parent) o.parent = inner;
  inner.scale = [s, s, s]; inner.location = [-(lo[0] + hi[0]) / 2 * s, -(lo[1] + hi[1]) / 2 * s, -lo[2] * s];
  inner.parent = hold; hold.location = at; hold.rotation_euler = [0, 0, turn]; C.view_layer.update();
  return { hold, parts: fresh.filter(o => o.type === 'MESH').map(o => o.name) };
}

// ---------- surfaces ----------
function principled(name, set) {
  const m = D.materials.new(name); m.use_nodes = true;
  const b = m.node_tree.nodes.get('Principled BSDF');
  for (const [k, v] of Object.entries(set)) b.inputs.get(k).default_value = v;
  return m;
}
export const plastic = (c, o = {}) => principled(o.name ?? 'Plastic', { 'Base Color': hex(c), Roughness: o.rough ?? 0.38, 'Coat Weight': o.coat ?? 0.25, 'Coat Roughness': 0.12 });
export const matte = (c, o = {}) => principled(o.name ?? 'Matte', { 'Base Color': hex(c), Roughness: o.rough ?? 0.85, 'Specular IOR Level': 0.25 });
export const metal = (c = '#C9CCD2', o = {}) => principled(o.name ?? 'Metal', { 'Base Color': hex(c), Metallic: 1, Roughness: o.rough ?? 0.24 });
export function glass(c = '#FFFFFF', o = {}) {
  const m = principled(o.name ?? 'Glass', { 'Base Color': hex(c), Roughness: o.rough ?? 0.03, 'Transmission Weight': 1, IOR: o.ior ?? 1.45 });
  m.use_raytrace_refraction = true; return m;
}
// Light-emitting surface. Pass prop (a scene property made with dial) to animate it.
export function glow(c, strength = 4, { name = 'Glow', prop = null } = {}) {
  const m = principled(name, { 'Base Color': hex('#000000'), 'Emission Color': hex(c), 'Emission Strength': strength, Roughness: 0.6 });
  if (prop) {
    notes.glows[m.name] = { prop, strength, colour: c };
    const nt = m.node_tree, a = nt.nodes.new('ShaderNodeAttribute');
    a.attribute_type = 'VIEW_LAYER'; a.attribute_name = prop;
    const x = nt.nodes.new('ShaderNodeMath'); x.operation = 'MULTIPLY'; x.inputs[1].default_value = strength;
    nt.links.new(a.outputs.get('Fac'), x.inputs[0]);
    nt.links.new(x.outputs[0], nt.nodes.get('Principled BSDF').inputs.get('Emission Strength'));
  }
  return m;
}
// An image on a surface that has UVs (card fronts do). lit: true makes it shine like a screen.
export function picture(path, { name = 'Picture', lit = true, power = 1 } = {}) {
  const m = principled(name, { 'Base Color': hex('#000000'), Roughness: 0.35 }), nt = m.node_tree, b = nt.nodes.get('Principled BSDF');
  const im = nt.nodes.new('ShaderNodeTexImage'); im.image = D.images.load(path, { check_existing: true }); im.extension = 'EXTEND';
  nt.links.new(im.outputs.get('Color'), b.inputs.get(lit ? 'Emission Color' : 'Base Color')); if (lit) b.inputs.get('Emission Strength').default_value = power;
  return m;
}
// Breaks up a perfect surface: fine noise in roughness and a little bump.
export function wear(mat, { scale = 60, amount = 0.12, bump = 0.02 } = {}) {
  const nt = mat.node_tree, b = nt.nodes.get('Principled BSDF'), rough = b.inputs.get('Roughness').default_value;
  const co = nt.nodes.new('ShaderNodeTexCoord'), n = nt.nodes.new('ShaderNodeTexNoise'), r = nt.nodes.new('ShaderNodeMapRange'), p = nt.nodes.new('ShaderNodeBump');
  n.inputs.get('Scale').default_value = scale; n.inputs.get('Detail').default_value = 6;
  r.inputs.get('To Min').default_value = Math.max(0.02, rough - amount); r.inputs.get('To Max').default_value = Math.min(1, rough + amount);
  p.inputs.get('Strength').default_value = bump * 5; p.inputs.get('Distance').default_value = 0.01;
  nt.links.new(co.outputs.get('Object'), n.inputs.get('Vector'));
  nt.links.new(n.outputs.get('Fac') ?? n.outputs[0], r.inputs.get('Value'));
  nt.links.new(r.outputs.get('Result'), b.inputs.get('Roughness'));
  nt.links.new(n.outputs.get('Fac') ?? n.outputs[0], p.inputs.get('Height'));
  nt.links.new(p.outputs.get('Normal'), b.inputs.get('Normal'));
  return mat;
}

// ---------- the set ----------
function softbox(name, at, aim, watts, size, colour) {
  const l = D.lights.new(name, 'AREA'); l.energy = watts; l.shape = 'RECTANGLE'; l.size = size[0]; l.size_y = size[1]; l.color = hex(colour).slice(0, 3);
  const ob = link(D.objects.new(name, l)); ob.location = at;
  ob.rotation_euler = Vector(aim).sub(Vector(at)).to_track_quat('-Z', 'Y').to_euler();
  notes.lights.push({ name, at, aim, watts, size, colour });
  return ob;
}

// Call right after session.reset. subject = rough size of what you film, in metres.
export function stage({ mood = 'paper', seconds = 4, subject = 2, height = 1, floor = true, samples = 24, blur = 0.45, bloom = 0.25 } = {}) {
  let m = typeof mood === 'string' ? MOODS[mood] : mood; const sc = C.scene, k = subject / 2;
  if (!m) throw new Error(`Unknown mood ${mood}. Use one of ${Object.keys(MOODS).join(', ')} or pass an object like MOODS.paper`);
  m = { print: m.ink, ...m };   // print: words that stand on the set itself; ink: words on pale things
  sc.frame_start = 1; sc.frame_end = Math.round(seconds * sc.render.fps);
  sc.render.engine = 'BLENDER_EEVEE';
  const ev = sc.eevee; ev.taa_render_samples = samples; ev.use_raytracing = true; ev.use_shadows = true; ev.shadow_resolution_scale = 0.5;
  sc.render.use_motion_blur = blur > 0; if (blur > 0) sc.render.motion_blur_shutter = blur;
  sc.view_settings.view_transform = 'Khronos PBR Neutral'; sc.view_settings.exposure = m.exposure ?? 0;   // keeps brand colours; Three.js has the same one
  const w = D.worlds.new('Air'); w.use_nodes = true; sc.world = w;
  const bg = w.node_tree.nodes.get('Background'); bg.inputs.get('Color').default_value = hex(m.world); bg.inputs.get('Strength').default_value = m.air;
  const aim = [0, 0, height * 0.6], s = k * k;
  const lights = {
    key: softbox('Key', [-3.2 * k, -3.0 * k, 4.6 * k], aim, m.key * s, [2.6 * k, 2.6 * k], m.warm),
    fill: softbox('Fill', [4.4 * k, -3.4 * k, 2.2 * k], aim, m.fill * s, [4 * k, 4 * k], m.cool),
    rim: softbox('Rim', [2.6 * k, 3.6 * k, 4.2 * k], aim, m.rim * s, [3.4 * k, 1.2 * k], m.cool),
  };
  notes.mood = m;
  lights.fill.data.use_shadow = false;   // half the render time goes on soft shadows, and nobody misses this one
  let set = null;
  if (floor) {
    // one sheet that curves up behind the subject, so there is no horizon line
    const y0 = -14 * k, y1 = 5 * k, r = 4 * k, top = 16 * k, x = 30 * k, prof = [[y0, 0], [y1, 0]];
    for (let i = 1; i <= 24; i++) { const a = i / 24 * Math.PI / 2; prof.push([y1 + r * Math.sin(a), r - r * Math.cos(a)]); }
    prof.push([y1 + r, top]);
    const v = prof.flatMap(([y, z]) => [[-x, y, z], [x, y, z]]), f = prof.slice(1).map((_, i) => [2 * i, 2 * i + 1, 2 * i + 3, 2 * i + 2]);
    set = mesh('Set', v, f, matte(m.set, { name: 'SetPaper', rough: 0.9 }), { smooth: true });
  }
  if (bloom > 0) glareNode(bloom);
  return { mood: m, lights, set, k };
}

function glareNode(amount) {
  const t = D.node_groups.new('Grade', 'CompositorNodeTree');
  t.interface.new_socket({ name: 'Image', in_out: 'OUTPUT', socket_type: 'NodeSocketColor' });
  const rl = t.nodes.new('CompositorNodeRLayers'), g = t.nodes.new('CompositorNodeGlare'), out = t.nodes.new('NodeGroupOutput');
  g.inputs.get('Type').default_value = 'Bloom'; g.inputs.get('Threshold').default_value = 1.0;
  g.inputs.get('Strength').default_value = amount; g.inputs.get('Size').default_value = 0.6;
  t.links.new(rl.outputs.get('Image'), g.inputs.get('Image')); t.links.new(g.outputs.get('Image'), out.inputs.get('Image'));
  C.scene.compositing_node_group = t;
}

// ---------- time ----------
export const at = s => 1 + s * C.scene.render.fps;             // seconds to frame
export const span = () => C.scene.frame_end / C.scene.render.fps;

// Feelings, not curve names. Each is [interpolation, easing].
export const FEEL = {
  settle: ['QUINT', 'EASE_OUT'], leave: ['CUBIC', 'EASE_IN'], glide: ['SINE', 'EASE_IN_OUT'], travel: ['CUBIC', 'EASE_IN_OUT'],
  pop: ['BACK', 'EASE_OUT'], drop: ['BOUNCE', 'EASE_OUT'], steady: ['LINEAR', 'AUTO'], cut: ['CONSTANT', 'AUTO'],
};

// move(ob, 'location', [[0, [0,0,0]], [1.2, [0,0,1], 'settle']]): the feel is how you ARRIVE at that key.
// path may name one axis: 'location.z', 'rotation_euler.x'.
const AXIS = { x: 0, y: 1, z: 2 };
export function move(ob, path, keys) {
  notes.last = Math.max(notes.last ?? 0, ...keys.map(k => k[0]));
  const [prop, ax] = path.split('.');
  const first = ax ? null : (Array.isArray(keys[0][1]) ? keys[0][1].length : 0);
  const axes = ax ? [AXIS[ax]] : first ? Array.from({ length: first }, (_, i) => i) : [-1];
  if (!ob.animation_data) ob.animation_data_create();
  if (!ob.animation_data.action) ob.animation_data.action = D.actions.new(ob.name + ' move');
  for (const i of axes) {
    const fc = ob.animation_data.action.fcurve_ensure_for_datablock(ob, prop, i < 0 ? {} : { index: i });
    const start = fc.keyframe_points.length;
    fc.keyframe_points.add(keys.length);
    keys.forEach(([t, v], n) => { fc.keyframe_points[start + n].co = [at(t), Array.isArray(v) ? v[ax ? 0 : i] : v]; });
    keys.forEach(([, , feel], n) => {
      if (n === 0) return;
      if (feel === 'pop' || feel === 'leave') notes.cues.push({ t: keys[n][0], kind: feel === 'pop' ? 'tick' : 'thud' });
      const f = FEEL[feel ?? 'travel']; if (!f) throw new Error(`Unknown feel ${feel}. Use ${Object.keys(FEEL).join(', ')}`);
      const p = fc.keyframe_points[start + n - 1]; p.interpolation = f[0]; p.easing = f[1];
      if (f[0] === 'BACK') p.back = 1.4;
    });
    fc.update();
  }
  return ob;
}

// A number on the scene that materials can read (glow's prop). Safe for EEVEE: compiles once.
export function dial(name, keys) {
  const sc = C.scene; sc[name] = 0.123; notes.dials[name] = keys; notes.last = Math.max(notes.last ?? 0, ...keys.map(k => k[0]));
  if (!sc.animation_data) sc.animation_data_create();
  for (const [t, v] of keys) { sc[name] = v; sc.keyframe_insert(`["${name}"]`, { frame: at(t) }); }
  return name;
}

// Show an object only between two times. Never fake this with scale 0.
export function visible(ob, from, to = Infinity) {
  const set = (f, hide) => { ob.hide_render = hide; ob.keyframe_insert('hide_render', { frame: f }); };
  notes.show[ob.name] = [from, to === Infinity ? null : to]; notes.last = Math.max(notes.last ?? 0, from, to === Infinity ? 0 : to);
  if (from > 0) set(1, true);
  set(Math.round(at(Math.max(0, from))), false);
  if (to < Infinity) set(Math.round(at(to)), true);
  return ob;
}

// stagger(items, (item, delay, i) => ...): the gap shrinks as the count grows, so a row never drags.
export function stagger(items, fn, { start = 0, total = 0.6 } = {}) {
  const gap = items.length > 1 ? total / (items.length - 1) : 0;
  items.forEach((it, i) => fn(it, start + i * gap, i));
}

// ---------- camera ----------
// Say what must fit, not where to stand. wide x tall is the area around `look` that has to stay in frame,
// so the same shot works in 16:9, 1:1 and 9:16. yaw 0 is straight on; pitch is how far the camera looks down (degrees).
export function view({ look = [0, 0, 1], yaw = 0, pitch = 10, wide = 4, tall = 2.5, lens = 50 }) {
  const r = C.scene.render, half = 18 / lens, aspect = r.resolution_x / r.resolution_y;
  const d = Math.max(wide / 2 / half, tall / 2 / (half / aspect)), a = yaw * Math.PI / 180, p = pitch * Math.PI / 180;
  return { from: [look[0] + d * Math.sin(a) * Math.cos(p), look[1] - d * Math.cos(a) * Math.cos(p), look[2] + d * Math.sin(p)], look, lens };
}
export const portrait = () => C.scene.render.resolution_y > C.scene.render.resolution_x;
// keys: [[seconds, {from:[x,y,z], look:[x,y,z], lens}, feel], ...]. One entry makes a locked camera.
export function camera(keys, { focus = null, fstop = 0 } = {}) {
  const cd = D.cameras.new('Cam'), cam = link(D.objects.new('Cam', cd)), aim = empty('CamAim');
  C.scene.camera = cam; cd.clip_end = 500; cd.sensor_width = 36; cd.sensor_fit = 'HORIZONTAL';
  const t = cam.constraints.new('TRACK_TO'); t.target = aim; t.track_axis = 'TRACK_NEGATIVE_Z'; t.up_axis = 'UP_Y';
  const [, k0] = keys[0]; cam.location = k0.from; aim.location = k0.look; cd.lens = k0.lens ?? 50;
  if (keys.length > 1) {
    move(cam, 'location', keys.map(([s, k, f]) => [s, k.from, f ?? 'glide']));
    move(aim, 'location', keys.map(([s, k, f]) => [s, k.look, f ?? 'glide']));
    if (keys.some(([, k]) => k.lens && k.lens !== cd.lens)) move(cd, 'lens', keys.map(([s, k, f]) => [s, k.lens ?? 50, f ?? 'glide']));
  }
  if (fstop > 0) { cd.dof.use_dof = true; cd.dof.focus_object = focus ?? aim; cd.dof.aperture_fstop = fstop; }
  return { cam, aim };
}

// Is every named subject inside the frame at these times? Returns only the problems.
export async function framing(ba, names, times) {
  const bad = [];
  for (const t of times) {
    C.scene.frame_set(Math.min(C.scene.frame_end, Math.round(at(t))));
    const r = await ba.camera.project({ objects: names, exact: true });
    for (const o of r.objects) if (!o.in_frame || (o.cropped && o.cropped.length)) bad.push({ t, name: o.name, in_frame: o.in_frame, cropped: o.cropped });
  }
  return bad;
}

// Everything the web page needs that a .glb does not hold. Call after build().
export function stageNotes(seconds) {
  const sc = C.scene, fps = sc.render.fps, n = sc.frame_end, grow = {}, dials = {};
  for (const ob of Array.from(D.objects)) {
    if (ob.type !== 'CURVE' || !ob.data.animation_data?.action) continue;
    const act = ob.data.animation_data.action, fcs = act.layers.get(0).strips.get(0).channelbag(ob.data.animation_data.action_slot)?.fcurves; if (!fcs) continue;
    for (const fc of Array.from(fcs)) if (fc.data_path === 'bevel_factor_end') grow[ob.name] = Array.from({ length: n }, (_, i) => +fc.evaluate(i + 1).toFixed(4));
  }
  for (const [k, keys] of Object.entries(notes.dials)) dials[k] = keys;
  const hidden = Array.from(D.objects).filter(o => o.hide_render && !notes.show[o.name]).map(o => o.name);
  const seen = []; for (const c of notes.cues.sort((a, b) => a.t - b.t)) if (!seen.some(q => q.kind === c.kind && Math.abs(q.t - c.t) < 0.07)) seen.push(c);
  return { fps, seconds, size: [sc.render.resolution_x, sc.render.resolution_y], mood: notes.mood, lights: notes.lights, show: notes.show, grow, dials, glows: notes.glows, hidden, cues: seen };
}
