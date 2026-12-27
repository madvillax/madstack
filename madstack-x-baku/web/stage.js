// Plays shot.glb with what stage.json adds: lights, colours, when things appear, lines that draw, glows.
//   ?scroll   the page's scroll position drives the shot
//   ?film     nothing plays by itself; mx.mjs asks for each time
//   window.mx.seek(seconds) shows any moment
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const mx = window.mx = { ready: false, failed: '' }, q = new URLSearchParams(location.search), $ = s => document.querySelector(s);
const fromBlender = ([x, y, z]) => new THREE.Vector3(x, z, -y), clean = n => THREE.PropertyBinding.sanitizeNodeName(n);

async function start() {
  const st = await (await fetch('./stage.json')).json(), gltf = await new GLTFLoader().loadAsync('./shot.glb');
  const canvas = $('canvas'), gl = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: q.has('film') });
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.VSMShadowMap; gl.toneMapping = THREE.NeutralToneMapping; gl.toneMappingExposure = 2 ** (st.mood.exposure ?? 0);
  const scene = new THREE.Scene(); scene.add(gltf.scene); scene.background = new THREE.Color(st.mood.set);

  // even light from all round, as in the Blender world, plus soft shapes to reflect
  const room = new THREE.Scene(); room.background = new THREE.Color(st.mood.world).multiplyScalar(st.mood.air);
  for (const l of st.lights) if (!l.on) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(...l.size), new THREE.MeshBasicMaterial({ side: THREE.DoubleSide, color: new THREE.Color(l.colour).multiplyScalar(0.35 * l.watts / (Math.PI * l.size[0] * l.size[1])) }));
    m.position.copy(fromBlender(l.at)); m.lookAt(fromBlender(l.aim)); room.add(m);
  }
  const pm = new THREE.PMREMGenerator(gl); scene.environment = pm.fromScene(room, 0, 0.1, 100).texture;
  const c = new THREE.Color(st.mood.set), light = c.r * 0.21 + c.g * 0.72 + c.b * 0.07 > 0.3;   // a pale set would bloom all over, and its corners get less sky than open air
  scene.environmentIntensity = light ? 0.68 : 0.9;

  const nodes = {}; gltf.scene.traverse(n => { nodes[n.name] = n; });
  for (const l of st.lights) {   // a Blender area light of P watts is a light of P / pi candela
    const s = new THREE.SpotLight(l.colour, l.watts / Math.PI, 0, 1.15, 1, 2), host = l.on ? nodes[clean(l.on)] : scene; if (!host) continue;
    s.position.copy(fromBlender(l.at)); s.target.position.copy(fromBlender(l.aim)); host.add(s, s.target);
    if (l.name === 'Key' || l.name === 'Rim') { s.castShadow = true; s.shadow.mapSize.set(2048, 2048); s.shadow.radius = 9; s.shadow.blurSamples = 20; s.shadow.bias = -0.0004; s.shadow.normalBias = 0.02; const d = s.position.distanceTo(s.target.position); s.shadow.camera.near = d * 0.2; s.shadow.camera.far = d * 4; }
  }
  const glows = [], max = gl.capabilities.getMaxAnisotropy();
  gltf.scene.traverse(n => {
    if (!n.isMesh) return; n.castShadow = n.name !== 'Set'; n.receiveShadow = true; n.frustumCulled = false;
    if (n.material.map) n.material.map.anisotropy = max;
    const g = st.glows[n.material.name]; if (g) { n.material.emissive.set(g.colour); glows.push([n.material, g]); n.castShadow = false; }
  });

  const cam = gltf.cameras[0], aim = nodes.CamAim, shape = st.size[0] / st.size[1]; if (!cam) throw new Error('shot.glb has no camera');
  const mixer = new THREE.AnimationMixer(gltf.scene), last = Math.max(0, ...gltf.animations.map(c => c.duration));
  const actions = []; for (const c of gltf.animations) { const a = mixer.clipAction(c); actions.push(a); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; a.play(); }   // Blender writes one clip per moving object
  const first = Math.min(...gltf.animations.flatMap(c => c.tracks.map(k => k.times[0])), last);   // the time of Blender's first frame
  const meshes = n => { const out = []; n?.traverse(m => { if (m.isMesh) out.push([m, m.geometry.index?.count ?? m.geometry.attributes.position.count]); }); return out; };
  const show = Object.entries(st.show).map(([n, r]) => [nodes[clean(n)], r]).filter(x => x[0]), grow = Object.entries(st.grow).map(([n, v]) => [meshes(nodes[clean(n)]), v]); for (const n of st.hidden) if (nodes[clean(n)]) nodes[clean(n)].visible = false;
  const dial = (keys, t) => { let i = 1; while (i < keys.length - 1 && keys[i][0] < t) i++; const [a, x] = keys[i - 1], [b, y] = keys[i], u = Math.min(1, Math.max(0, (t - a) / (b - a || 1))); return x + (y - x) * u * u * (3 - 2 * u); };

  const target = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: 4 }), fx = new EffectComposer(gl, target), view = new THREE.PerspectiveCamera(); fx.addPass(new RenderPass(scene, view)); if (!light) fx.addPass(new UnrealBloomPass(new THREE.Vector2(1, 1), 0.035, 0.4, 1.4)); fx.addPass(new OutputPass());
  let t = 0, turn = 0, tip = 0; const p = new THREE.Vector3(), a = new THREE.Vector3(), orb = new THREE.Spherical();
  function draw() {
    for (const x of actions) x.paused = false;   // a clip that reached its end pauses itself, and would never go back
    mixer.setTime(Math.min(last, t + first));   // Blender's first frame is 1, not 0
    for (const [n, [from, to]] of show) n.visible = t >= from - 1e-3 && (to === null || t < to - 1e-3);
    for (const [list, v] of grow) { const f = t * st.fps, i = Math.min(v.length - 1, Math.floor(f)), j = Math.min(v.length - 1, i + 1), x = v[i] + (v[j] - v[i]) * (f - i); for (const [m, c] of list) m.geometry.setDrawRange(0, Math.floor(c * x / 3) * 3); }
    for (const [m, g] of glows) m.emissiveIntensity = g.strength * dial(st.dials[g.prop], t);
    gltf.scene.updateMatrixWorld(true); cam.getWorldPosition(p); aim ? aim.getWorldPosition(a) : a.set(0, 1, 0);
    orb.setFromVector3(p.sub(a)); orb.theta += turn; orb.phi = Math.min(1.54, Math.max(0.15, orb.phi + tip)); view.position.setFromSpherical(orb).add(a); view.lookAt(a);
    // the width the shot was framed for always fits; a wider window shows more at the sides
    const now = view.aspect = innerWidth / innerHeight, tall = Math.tan(cam.fov * Math.PI / 360); view.fov = 2 * Math.atan(now < shape ? tall * shape / now : tall) * 180 / Math.PI; view.near = 0.05; view.far = 300; view.updateProjectionMatrix(); fx.render();
  }
  function size() { const r = q.has('film') ? 1 : Math.min(2, devicePixelRatio); gl.setPixelRatio(r); gl.setSize(innerWidth, innerHeight, false); fx.setPixelRatio(r); fx.setSize(innerWidth, innerHeight); draw(); }
  mx.seconds = st.seconds; mx.seek = s => { t = Math.min(st.seconds, Math.max(0, s)); draw(); return t; };
  addEventListener('resize', size); size(); mx.ready = true; if (q.has('film')) return;

  let grab = null; canvas.addEventListener('pointerdown', e => { grab = [e.clientX, e.clientY, turn, tip]; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!grab) return; turn = grab[2] - (e.clientX - grab[0]) * 0.006; tip = Math.min(0.9, Math.max(-0.5, grab[3] - (e.clientY - grab[1]) * 0.004)); draw(); });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { grab = null; });
  if (q.has('scroll')) { document.body.classList.add('scroll'); const go = () => mx.seek(st.seconds * scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)); addEventListener('scroll', go, { passive: true }); go(); return; }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches, b = $('#play'); let on = !still, prev = 0; b.hidden = false; if (still) mx.seek(st.seconds);
  const name = () => { b.textContent = on ? 'Pause' : 'Play'; }, tick = n => { if (!on) return; if (prev) t += (n - prev) / 1000; prev = n; if (t > st.seconds + 0.8) t = 0; const k = t; t = Math.min(t, st.seconds); draw(); t = k; requestAnimationFrame(tick); };
  b.onclick = () => { on = !on; prev = 0; if (on && t >= st.seconds) t = 0; name(); if (on) requestAnimationFrame(tick); }; name(); if (on) requestAnimationFrame(tick);
}
start().catch(e => { mx.failed = String(e.message ?? e); const f = $('#fail'); f.hidden = false; f.textContent = 'This animation could not load. ' + mx.failed; });
