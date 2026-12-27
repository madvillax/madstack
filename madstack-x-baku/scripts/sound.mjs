// Small sounds made from arithmetic, placed where things land. No samples, so nothing to license.
const SR = 48000;
export function effects(cues, seconds) {
  const n = Math.ceil(seconds * SR), L = new Float32Array(n), R = new Float32Array(n); let seed = 1; const noise = () => ((seed = (seed * 16807) % 2147483647) / 1073741823.5 - 1);
  cues.forEach((c, i) => {
    const s0 = Math.round(c.t * SR), pan = 0.5 + 0.22 * Math.sin(i * 2.4), gl = Math.cos(pan * Math.PI / 2), gr = Math.sin(pan * Math.PI / 2), put = (k, v) => { const j = s0 + k; if (j >= 0 && j < n) { L[j] += v * gl; R[j] += v * gr; } };
    if (c.kind === 'tick') { const f = 1150 + (i % 4) * 130; for (let k = 0; k < SR * 0.09; k++) { const t = k / SR; put(k, 0.32 * Math.sin(2 * Math.PI * f * t) * Math.exp(-t * 60) * Math.min(1, k / 60)); } }
    else if (c.kind === 'thud') { let ph = 0, lp = 0; for (let k = 0; k < SR * 0.4; k++) { const t = k / SR; ph += 2 * Math.PI * (52 + 70 * Math.exp(-t * 38)) / SR; lp += (noise() - lp) * 0.12; put(k, (0.75 * Math.sin(ph) * Math.exp(-t * 13) + 0.5 * lp * Math.exp(-t * 60)) * Math.min(1, k / 40)); } }
    else { const T = Math.min(1.6, Math.max(0.3, c.long ?? 0.6)); let a = 0, b = 0; for (let k = 0; k < SR * T; k++) { const u = k / (SR * T), g = Math.sin(Math.PI * u) ** 2, cut = 0.03 + 0.16 * u; a += (noise() - a) * cut; b += (a - b) * 0.02; put(k, 0.55 * (a - b) * g); } }
  });
  let pk = 1e-9; for (let i = 0; i < n; i++) pk = Math.max(pk, Math.abs(L[i]), Math.abs(R[i])); const g = Math.min(1, 0.8 / pk);
  const b = Buffer.alloc(44 + n * 4); b.write('RIFF', 0); b.writeUInt32LE(36 + n * 4, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(SR, 24); b.writeUInt32LE(SR * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(n * 4, 40);
  for (let i = 0; i < n; i++) { b.writeInt16LE(Math.round(L[i] * g * 32767), 44 + i * 4); b.writeInt16LE(Math.round(R[i] * g * 32767), 46 + i * 4); } return b;
}
