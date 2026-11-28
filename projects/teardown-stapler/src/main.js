// "One Press, Two Bends — How a Stapler Works"
// Exploded Teardown — original code for this film.
// Geometry helpers follow the technique in STYLE.md §10 / demo/src/parts.js;
// the layout, story, shots and timeline are original: a generic full-strip
// desktop stapler (model, no brand), NOT the demo's keyboard.
// Units: millimetres, scaled by K = 1/12 (1 model unit = 12 mm).
// Model dimensions follow the published spec of a standard full-strip desktop
// stapler (Bostitch B515BK): 173 × 41 × 56 mm; 26/6 staples; 20 sheets.
// See FACTS.md for every sourced number.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------- helpers
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ss = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const eio = x => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const D2R = Math.PI / 180;
const K = 1 / 12; // mm -> model units

const W = 1080, H = 1920;
const INK = '#f1efe9', INK60 = 'rgba(241,239,233,0.6)', ACCENT = '#ff6b3d';
const HL = '#ffd21e';

const QS = new URLSearchParams(location.search);
const TEST = true; // GH 5 s TEST ONLY — revert before the full run

// ---------------------------------------------------------------- geometry helpers (loft, after STYLE.md §10)
function rrect(w, d, r, segN = 6) {
  r = Math.min(r, w / 2 - 1e-3, d / 2 - 1e-3);
  const pts = [], cs = [[w / 2 - r, d / 2 - r, 0], [-w / 2 + r, d / 2 - r, 1], [-w / 2 + r, -d / 2 + r, 2], [w / 2 - r, -d / 2 + r, 3]];
  for (const [cx, cz, q] of cs) for (let i = 0; i <= segN; i++) {
    const a = (q + i / segN) * Math.PI / 2; pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  return pts;
}
function loft(rings, segN = 6, flip = false) {
  const R = rings.map(g => rrect(g.w, g.d, g.r, segN).map(([x, z]) => [x + (g.ox || 0), g.y, z + (g.oz || 0)]));
  const n = R[0].length, pos = [], idx = [];
  for (const ring of R) for (const p of ring) pos.push(...p);
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < n; i++) {
    const a = j * n + i, b = j * n + (i + 1) % n, c = (j + 1) * n + i, e = (j + 1) * n + (i + 1) % n;
    if (!flip) idx.push(a, c, b, b, c, e); else idx.push(a, b, c, b, e, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function dishedCap(top, dish, segN = 6, rings = 8) {
  const base = rrect(top.w, top.d, top.r, segN), n = base.length, pos = [], idx = [];
  for (let k = 0; k <= rings; k++) {
    const s = 1 - k / rings;
    for (const [x, z] of base) {
      const px = x * s, pz = z * s;
      const rr = Math.min(1, (px * px) / (top.w * top.w / 4) + (pz * pz) / (top.d * top.d / 4));
      pos.push(px + (top.ox || 0), top.y - dish * (1 - rr), pz + (top.oz || 0));
    }
  }
  for (let k = 0; k < rings; k++) for (let i = 0; i < n; i++) {
    const a = k * n + i, b = k * n + (i + 1) % n, c = (k + 1) * n + i, e = (k + 1) * n + (i + 1) % n;
    idx.push(a, c, b, b, c, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function flatCap(r, flipUp = true) {
  const pts = rrect(r.w, r.d, r.r, 6), pos = [r.ox || 0, r.y, r.oz || 0], idx = [];
  for (const [x, z] of pts) pos.push(x + (r.ox || 0), r.y, z + (r.oz || 0));
  const n = pts.length;
  for (let i = 0; i < n; i++) flipUp ? idx.push(0, 1 + (i + 1) % n, 1 + i) : idx.push(0, 1 + i, 1 + (i + 1) % n);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const strip = g => { const o = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(o.attributes)) if (k !== 'position' && k !== 'normal') o.deleteAttribute(k); return o; };
const merge = gs => mergeGeometries(gs.map(strip));
function box(w, h, d, x = 0, y = 0, z = 0) {
  const g = new THREE.BoxGeometry(w, h, d); g.translate(x, y, z); return g;
}
// One U-shaped 26/6 staple (model units): crown 12.7 mm across (z), legs 6 mm,
// wire 0.5 mm thick along the strip (x). Legs are separate pivot groups in the
// hero staple; for the strip they are merged into one static geometry.
const WIRE = 0.042, CROWN_Z = 1.06, LEG_L = 0.5;
function stapleGeometry() {
  const g = merge([
    box(WIRE, 0.04, CROWN_Z, 0, 0, 0),                              // crown
    box(WIRE, LEG_L, 0.04, 0, -LEG_L / 2, -CROWN_Z / 2 + 0.02),     // leg -
    box(WIRE, LEG_L, 0.04, 0, -LEG_L / 2, CROWN_Z / 2 - 0.02),      // leg +
  ]);
  return mergeVertices(g, 1e-4);
}

// ---------------------------------------------------------------- renderer
const glCanvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 300);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;

// ---------------------------------------------------------------- lights
const key = new THREE.DirectionalLight(0xfff0dd, 2.4);
key.position.set(8, 14, 6);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = -16; key.shadow.camera.right = 16;
key.shadow.camera.top = 16; key.shadow.camera.bottom = -16;
key.shadow.camera.near = 1; key.shadow.camera.far = 70;
key.shadow.bias = -0.0004;
scene.add(key);

const rim = new THREE.DirectionalLight(0xbcd2ff, 1.3);
rim.position.set(-6, 8, -10);
scene.add(rim);

const top = new THREE.DirectionalLight(0xffffff, 0.5);
top.position.set(0, 16, 0);
scene.add(top);

// Slow warm sweep: the scene breathes (design rule 3).
const sweep = new THREE.DirectionalLight(0xffe0b8, 0.35);
scene.add(sweep);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 80),
  new THREE.ShadowMaterial({ opacity: 0.42 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.28;
floor.receiveShadow = true;
scene.add(floor);

// ---------------------------------------------------------------- materials
const MAT = {
  cover: new THREE.MeshStandardMaterial({ color: 0xa33327, roughness: 0.5, metalness: 0.35 }),
  coverDark: new THREE.MeshStandardMaterial({ color: 0x7e2620, roughness: 0.55, metalness: 0.3 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: 0.3, metalness: 1.0 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x6a6e75, roughness: 0.4, metalness: 1.0 }),
  blade: new THREE.MeshStandardMaterial({ color: 0xd7dbe0, roughness: 0.22, metalness: 1.0 }),
  staple: new THREE.MeshStandardMaterial({ color: 0xcfd4da, roughness: 0.25, metalness: 1.0 }),
  base: new THREE.MeshStandardMaterial({ color: 0x2e3134, roughness: 0.5, metalness: 0.6 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x141518, roughness: 0.9, metalness: 0 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xf5f2ea, roughness: 0.85, metalness: 0 }),
  paperLine: new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.8, metalness: 0 }),
  spring: new THREE.MeshStandardMaterial({ color: 0xc8ccd2, roughness: 0.25, metalness: 1.0 }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }

// Stack heights (model units; ×12 = mm): base top 0.5, paper 0.65, magazine
// rail 1.15, staple crown rest 1.45, blade 2.2, cover top 4.67 (56 mm).
const Y = { base: 0, anvil: 0.56, paper: 0.65, rail: 1.15, crown: 1.45, blade: 2.2, coverTop: 4.67 };
const LIFT = { cover: 4.08, blade: 2.9, staples: 2.16, mag: 1.2 };
const HERO_X = 6.35;  // front staple station (76 mm)
const HINGE_X = -6.9; // rear hinge pivot
const ARM_ANGLE = 0.075; // press rotation (front drops ~0.97 units ≈ blade drop)

// ---------------------------------------------------------------- 05 BASE + ANVIL (stays on the floor)
const baseGroup = new THREE.Group();
scene.add(baseGroup);
const baseBody = shadowed(new THREE.Mesh(
  new RoundedBoxGeometry(14.4, 0.5, 3.4, 4, 0.12),
  MAT.base
));
baseBody.position.y = 0.25;
baseGroup.add(baseBody);
for (const [fx, fz] of [[-6.6, -1.35], [-6.6, 1.35], [6.6, -1.35], [6.6, 1.35]]) {
  const foot = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.22, 16), MAT.rubber);
  foot.position.set(fx, -0.11, fz);
  baseGroup.add(foot);
}
// Anvil: steel plate at the front with two clinch grooves.
const anvil = shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.12, 1.7), MAT.steel));
anvil.position.set(6.4, Y.anvil, 0);
baseGroup.add(anvil);
for (const gz of [-0.42, 0.42]) {
  const groove = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.03, 0.12), MAT.steelDark);
  groove.position.set(6.4, Y.anvil + 0.065, gz);
  baseGroup.add(groove);
}
// Hinge pin at the rear.
const hinge = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 3.6, 20), MAT.steelDark));
hinge.rotation.x = Math.PI / 2;
hinge.position.set(HINGE_X, 1.0, 0);
baseGroup.add(hinge);

// Paper: two sheets waiting under the nose, overhanging the front.
const paperGroup = new THREE.Group();
scene.add(paperGroup);
const paperGeo = new THREE.BoxGeometry(9.0, 0.03, 5.0);
const sheet1 = shadowed(new THREE.Mesh(paperGeo, MAT.paper));
sheet1.position.set(5.4, Y.paper, 0);
paperGroup.add(sheet1);
const sheet2 = shadowed(new THREE.Mesh(paperGeo, MAT.paper));
sheet2.position.set(5.4, Y.paper + 0.035, 0);
paperGroup.add(sheet2);
for (let i = 0; i < 5; i++) {
  const line = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.005, 0.03), MAT.paperLine);
  line.position.set(5.2, Y.paper + 0.055, -1.6 + i * 0.8);
  paperGroup.add(line);
}

// ---------------------------------------------------------------- 04 MAGAZINE (channel + spring + pusher)
const magGroup = new THREE.Group();
scene.add(magGroup);
// Rail: a narrow bar under the staple crowns; the legs straddle it.
const magRail = shadowed(new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.15, 0.4), MAT.steelDark));
magRail.position.y = Y.rail;
magGroup.add(magRail);
for (const rz of [-1.0, 1.0]) {
  const rail = shadowed(new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.55, 0.1), MAT.steel));
  rail.position.set(0, 1.32, rz);
  magGroup.add(rail);
}
// Pusher block + coil spring behind the strip.
const pusher = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.4, 1.2), MAT.steelDark));
pusher.position.set(-6.2, Y.crown, 0);
magGroup.add(pusher);
const springPts = [];
for (let i = 0; i <= 80; i++) {
  const a = (i / 80) * Math.PI * 2 * 6;
  springPts.push(new THREE.Vector3(-6.8 + (i / 80) * 0.55, Y.crown + Math.cos(a) * 0.14, Math.sin(a) * 0.14));
}
const springCurve = new THREE.CatmullRomCurve3(springPts);
const spring = new THREE.Mesh(new THREE.TubeGeometry(springCurve, 160, 0.02, 6, false), MAT.spring);
spring.castShadow = true;
magGroup.add(spring);

// ---------------------------------------------------------------- 03 STAPLE STRIP (instanced, except the hero)
// A full strip holds 210 staples; the film shows 200, glued side by side at
// ~0.72 mm spacing — a fine ridge, as the real strip reads.
const N_STAPLES = 200;
const stripGeo = stapleGeometry();
const stripInst = new THREE.InstancedMesh(stripGeo, MAT.staple, N_STAPLES);
stripInst.castShadow = true; stripInst.receiveShadow = true;
scene.add(stripInst);
const STRIP_X0 = -5.9, STRIP_DX = 0.06;
const stripX = i => STRIP_X0 + i * STRIP_DX;
const staggerOf = i => i / (N_STAPLES - 1); // wave from the rear

// ---------------------------------------------------------------- 02 DRIVER BLADE
const bladeGroup = new THREE.Group();
scene.add(bladeGroup);
const blade = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.1, 0.9), MAT.blade));
blade.position.set(HERO_X, Y.blade, 0);
bladeGroup.add(blade);
// Blade guide: the slot walls it rides between.
for (const bz of [-0.5, 0.5]) {
  const guide = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.05), MAT.steelDark);
  guide.position.set(HERO_X, Y.blade, bz);
  bladeGroup.add(guide);
}

// ---------------------------------------------------------------- 01 COVER / TOP ARM (pivots on the rear hinge)
// Lofted arch: tall at the rear, sloping to the nose — the real stapler's
// profile. Rings are in arm-local coords (hinge y = 1.0).
const armGroup = new THREE.Group();
armGroup.position.set(HINGE_X, 1.0, 0);
scene.add(armGroup);
{
  const rings = [
    { w: 14.3, d: 3.3, r: 0.5, y: 1.3 },
    { w: 14.2, d: 3.2, r: 0.6, y: 1.9 },
    { w: 13.6, d: 3.0, r: 0.8, y: 2.6 },
    { w: 12.2, d: 2.7, r: 0.9, y: 3.3 },
    { w: 9.5, d: 2.2, r: 0.9, y: 3.67 },
  ];
  const coverGeo = merge([
    loft(rings, 6),
    dishedCap({ w: 9.5, d: 2.2, r: 0.9, y: 3.67 }, 0.22, 6, 8),
    flatCap({ w: 14.3, d: 3.3, r: 0.5, y: 1.3 }, false),
  ]);
  const cover = shadowed(new THREE.Mesh(mergeVertices(coverGeo, 1e-4), MAT.cover));
  cover.position.set(6.9, 0, 0); // world centre x = 0
  armGroup.add(cover);
}
const nose = shadowed(new THREE.Mesh(
  new RoundedBoxGeometry(1.2, 1.3, 2.6, 4, 0.25),
  MAT.coverDark
));
nose.position.set(13.6, 1.6, 0); // world (6.7, 2.6)
armGroup.add(nose);
// Rear hinge ears, flanking the cover.
for (const ez of [-1.7, 1.7]) {
  const ear = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.18, 16), MAT.coverDark);
  ear.rotation.x = Math.PI / 2;
  ear.position.set(0, -0.2, ez);
  armGroup.add(ear);
}

// ---------------------------------------------------------------- hero staple (detailed, openable)
// Crown + two leg pivots. Legs bend inward by the anvil coupling:
//   angle = acos((crownY - anvilY) / LEG_L), clamped to [0, 85°].
const heroGroup = new THREE.Group();
scene.add(heroGroup);
const heroCrown = shadowed(new THREE.Mesh(
  new THREE.BoxGeometry(WIRE, 0.04, CROWN_Z), MAT.staple));
heroGroup.add(heroCrown);
function makeLeg(zSign) {
  const pivot = new THREE.Group();
  const leg = new THREE.Mesh(new THREE.BoxGeometry(WIRE, LEG_L, 0.04), MAT.staple);
  leg.castShadow = true;
  leg.position.y = -LEG_L / 2;
  pivot.add(leg);
  pivot.position.set(0, 0, zSign * (CROWN_Z / 2 - 0.02));
  heroGroup.add(pivot);
  return pivot;
}
const legPlus = makeLeg(1), legMinus = makeLeg(-1);
// Glow where the legs meet the anvil.
const clinchGlow = new THREE.Mesh(
  new THREE.SphereGeometry(0.12, 12, 10),
  new THREE.MeshBasicMaterial({ color: 0xffb37a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
);
heroGroup.add(clinchGlow);

// Finger: simplified matte fingertip, descends only for the press.
const finger = new THREE.Group();
{
  const cap = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.68, 1.7, 6, 16),
    new THREE.MeshStandardMaterial({ color: 0xd9a184, roughness: 0.75, metalness: 0 })
  );
  cap.castShadow = true;
  finger.add(cap);
}
finger.rotation.set(0.35, 0, -0.5);
finger.scale.setScalar(0.7);
finger.visible = false;
scene.add(finger);

// Dust motes: the scene breathes (design rule 3). Positions are a pure
// function of t, so the render stays deterministic.
const MOTES = 36;
const moteBase = [];
for (let i = 0; i < MOTES; i++) {
  moteBase.push([
    -8 + (i * 37 % 160) / 10,
    0.5 + (i * 53 % 50) / 10,
    -3 + (i * 29 % 60) / 10,
  ]);
}
const moteGeo = new THREE.BufferGeometry();
moteGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MOTES * 3), 3));
const motes = new THREE.Points(moteGeo, new THREE.PointsMaterial({
  color: 0xffe8c8, size: 0.045, transparent: true, opacity: 0.5,
  blending: THREE.AdditiveBlending, depthWrite: false,
}));
scene.add(motes);

// ---------------------------------------------------------------- timeline
const CAM_KEYS_FILM = [
  { t: 0, az: -25, el: 42, d: 46, tgt: [0, 1.5, 0], off: 0 },
  { t: 8, az: 10, el: 42, d: 46, tgt: [0, 1.5, 0], off: 0 },
  { t: 14, az: 25, el: 38, d: 48, tgt: [0, 1.8, 0], off: 0 },
  { t: 22, az: 55, el: 26, d: 54, tgt: [0, 4.2, 0], off: -140 },
  { t: 40, az: 55, el: 26, d: 54, tgt: [0, 4.2, 0], off: -140 },
  { t: 44, az: 18, el: 28, d: 10.5, tgt: [7.4, 3.9, 0], off: 0 },
  { t: 50, az: -15, el: 40, d: 46, tgt: [0, 1.8, 0], off: 0 },
  { t: 70, az: -15, el: 40, d: 56, tgt: [0, 1.8, 0], off: 0 },
  { t: 82, az: 20, el: 34, d: 56, tgt: [0, 1.5, 0], off: 0 },
  { t: 90, az: 35, el: 34, d: 48, tgt: [0, 1.5, 0], off: 0 },
];
const CAM_KEYS_TEST = [
  { t: 0, az: -20, el: 45, d: 46, tgt: [0, 1.5, 0], off: 0 },
  { t: 1, az: 5, el: 42, d: 46, tgt: [0, 1.5, 0], off: 0 },
  { t: 2.5, az: 50, el: 28, d: 54, tgt: [0, 4.2, 0], off: 0 },
  { t: 4, az: 18, el: 28, d: 10.5, tgt: [7.4, 3.9, 0], off: 0 },
  { t: 5, az: 18, el: 28, d: 10.5, tgt: [7.4, 3.9, 0], off: 0 },
];
const P = TEST ? {
  dur: 5,
  camKeys: CAM_KEYS_TEST,
  sep: { cover: [1.0, 1.8], blade: [1.1, 1.9], staples: [1.2, 2.0], mag: [1.3, 2.1] },
  stag: { staples: 0.3 },
  close: null,
  fingerIn: [2.8, 3.4], fingerOut: [4.2, 4.8],
  pressIn: [2.9, 3.5], pressOut: [4.2, 4.8],
  macroIn: [2.2, 2.8], macroOut: [4.0, 4.6],
  advance: null,
} : {
  dur: 90,
  camKeys: CAM_KEYS_FILM,
  sep: { cover: [14.0, 16.0], blade: [14.5, 16.5], staples: [15.0, 17.0], mag: [15.5, 17.5] },
  stag: { staples: 1.5 },
  close: { mag: [44, 45], staples: [44.5, 45.5], blade: [45, 46], cover: [45.5, 46.5] },
  fingerIn: [47, 49], fingerOut: [60, 62],
  pressIn: [49, 53], pressOut: [60, 62],
  macroIn: [40, 42], macroOut: [44, 46],
  advance: [62, 64],
};
function camAt(t) {
  const KEYS = P.camKeys;
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const u = ss(seg(t, a.t, b.t));
  return {
    az: lerp(a.az, b.az, u), el: lerp(a.el, b.el, u), d: lerp(a.d, b.d, u),
    tgt: [lerp(a.tgt[0], b.tgt[0], u), lerp(a.tgt[1], b.tgt[1], u), lerp(a.tgt[2], b.tgt[2], u)],
    off: lerp(a.off, b.off, u),
  };
}
function liftAt(t, win, stag) {
  return eio(seg(t, win[0] + stag, win[1] + stag));
}
// Macro window: the hero staple is pulled out of the front of the magazine
// (forward +x, up) so its crown and legs read in clear space.
function macroAt(t) {
  return eio(seg(t, P.macroIn[0], P.macroIn[1])) * (1 - seg(t, P.macroOut[0], P.macroOut[1]));
}
function explodeAt(t) {
  const open = {
    cover: liftAt(t, P.sep.cover, 0), blade: liftAt(t, P.sep.blade, 0),
    staples: liftAt(t, P.sep.staples, 0), mag: liftAt(t, P.sep.mag, 0),
  };
  const c = P.close;
  const close = c ? {
    cover: 1 - seg(t, c.cover[0], c.cover[1]), blade: 1 - seg(t, c.blade[0], c.blade[1]),
    staples: 1 - seg(t, c.staples[0], c.staples[1]), mag: 1 - seg(t, c.mag[0], c.mag[1]),
  } : { cover: 1, blade: 1, staples: 1, mag: 1 };
  return {
    cover: open.cover * close.cover, blade: open.blade * close.blade,
    staples: open.staples * close.staples, mag: open.mag * close.mag,
  };
}
// Press: 0 at rest, 1 fully pressed. In the film the press latches the staple
// (drive stays 1 after the arm returns); the arm/blade return with pressOut.
function pressAt(t) {
  return eio(seg(t, P.pressIn[0], P.pressIn[1])) * (1 - seg(t, P.pressOut[0], P.pressOut[1]));
}
function driveAt(t) {
  return eio(seg(t, P.pressIn[0], P.pressIn[1])); // latches: the staple stays clinched
}
// Leg bend from the anvil coupling: the tips stay on the anvil plane while the
// crown descends, so the angle is acos((crownY - anvilY) / legLength).
function legAngle(crownY, anvilY) {
  const c = clamp((crownY - anvilY) / LEG_L, Math.cos(85 * D2R), 1);
  return Math.acos(c);
}

// Labels: [start, end] windows in seconds; anchors in world space.
const LABELS = [
  { id: '01', name: 'COVER', spec: 'pressed steel · push here', win: [20.5, 40], slot: 0, anchor: (t, ex) => new THREE.Vector3(-3.0, Y.coverTop + 0.15 + LIFT.cover * ex.cover, 0) },
  { id: '02', name: 'DRIVER BLADE', spec: 'steel · pushes one staple down', win: [24, 40], slot: 1, anchor: (t, ex) => new THREE.Vector3(HERO_X, Y.blade - 0.2 + LIFT.blade * ex.blade, 0) },
  { id: '03', name: 'STAPLES', spec: '26/6 · steel wire, U-shaped', win: [27, 40], slot: 2, anchor: (t, ex) => new THREE.Vector3(-1.5, Y.crown + LIFT.staples * ex.staples + 0.1, 0) },
  { id: '04', name: 'MAGAZINE', spec: 'channel + spring · feeds staples', win: [31, 40], slot: 3, anchor: (t, ex) => new THREE.Vector3(4.5, 1.32 + LIFT.mag * ex.mag, -1.0) },
  { id: '05', name: 'BASE + ANVIL', spec: 'steel anvil · bends legs inward', win: [34, 40], slot: 4, anchor: () => new THREE.Vector3(7.2, Y.anvil + 0.02, 0.8) },
  { id: '06', name: 'STAPLE', spec: 'crown + two legs · 6 mm legs', win: [41, 44], slot: 0, macro: true, anchor: (t) => new THREE.Vector3(HERO_X + 1.2 * macroAt(t), Y.crown + LIFT.staples * explodeAt(t).staples + 0.7 * macroAt(t) + 0.1, 0) },
];
// Sentence subtitles (fallback; replaced by word groups once VO timings exist).
const SUBS = [
  { text: 'It looks like one solid thing.', win: [8, 14] },
  { text: 'Inside, five parts do the work.', win: [21, 40] },
  { text: 'One staple. Two legs. One bend.', win: [40, 44] },
  { text: 'Press — and the legs bend inward.', win: [47, 57] },
  { text: 'Two sheets, bound by one staple.', win: [62, 66] },
];
// Word-by-word caption groups, baked in from the real Whisper timings of the
// VO take (see audio/words.json). Empty until the VO exists; SUBS cover the gap.
const WORDS = [{"w": "It", "s": 9.0, "e": 9.08}, {"w": "looks", "s": 9.08, "e": 9.24}, {"w": "like", "s": 9.24, "e": 9.42}, {"w": "one", "s": 9.42, "e": 9.66}, {"w": "solid", "s": 9.66, "e": 10.14}, {"w": "thing.", "s": 10.14, "e": 10.44}, {"w": "A", "s": 11.1, "e": 11.14}, {"w": "stapler,", "s": 11.14, "e": 11.52}, {"w": "but", "s": 11.8, "e": 11.92}, {"w": "press", "s": 11.92, "e": 12.1}, {"w": "it", "s": 12.1, "e": 12.3}, {"w": "and", "s": 12.3, "e": 12.42}, {"w": "five", "s": 12.42, "e": 12.68}, {"w": "parts", "s": 12.68, "e": 13.0}, {"w": "move", "s": 13.0, "e": 13.36}, {"w": "as", "s": 13.36, "e": 13.56}, {"w": "one.", "s": 13.56, "e": 13.74}, {"w": "Lift", "s": 14.26, "e": 14.44}, {"w": "the", "s": 14.44, "e": 14.66}, {"w": "cover", "s": 14.66, "e": 14.84}, {"w": "and", "s": 14.84, "e": 15.08}, {"w": "the", "s": 15.08, "e": 15.16}, {"w": "machine", "s": 15.16, "e": 15.42}, {"w": "comes", "s": 15.42, "e": 15.7}, {"w": "apart.", "s": 15.7, "e": 16.04}, {"w": "The", "s": 16.76, "e": 16.88}, {"w": "cover,", "s": 16.88, "e": 17.08}, {"w": "the", "s": 17.36, "e": 17.46}, {"w": "blade,", "s": 17.46, "e": 17.62}, {"w": "a", "s": 18.16, "e": 18.2}, {"w": "strip", "s": 18.2, "e": 18.36}, {"w": "of", "s": 18.36, "e": 18.56}, {"w": "staples,", "s": 18.56, "e": 18.72}, {"w": "the", "s": 19.18, "e": 19.22}, {"w": "magazine", "s": 19.22, "e": 19.44}, {"w": "and", "s": 19.44, "e": 20.0}, {"w": "the", "s": 20.0, "e": 20.1}, {"w": "base.", "s": 20.1, "e": 20.3}, {"w": "The", "s": 20.86, "e": 20.94}, {"w": "cover", "s": 20.94, "e": 21.16}, {"w": "is", "s": 21.16, "e": 21.38}, {"w": "a", "s": 21.38, "e": 21.48}, {"w": "lever.", "s": 21.48, "e": 21.64}, {"w": "The", "s": 22.36, "e": 22.4}, {"w": "hinge", "s": 22.4, "e": 22.6}, {"w": "at", "s": 22.6, "e": 22.76}, {"w": "the", "s": 22.76, "e": 22.84}, {"w": "back", "s": 22.84, "e": 23.06}, {"w": "is", "s": 23.06, "e": 23.3}, {"w": "its", "s": 23.3, "e": 23.42}, {"w": "pivot.", "s": 23.42, "e": 23.66}, {"w": "The", "s": 24.32, "e": 24.4}, {"w": "driver", "s": 24.4, "e": 24.58}, {"w": "blade", "s": 24.58, "e": 24.88}, {"w": "is", "s": 24.88, "e": 25.2}, {"w": "a", "s": 25.2, "e": 25.3}, {"w": "thin", "s": 25.3, "e": 25.48}, {"w": "plate", "s": 25.48, "e": 25.84}, {"w": "of", "s": 25.84, "e": 26.04}, {"w": "hardened", "s": 26.04, "e": 26.34}, {"w": "steel.", "s": 26.34, "e": 26.8}, {"w": "The", "s": 27.48, "e": 27.52}, {"w": "staples,", "s": 27.52, "e": 27.82}, {"w": "a", "s": 28.22, "e": 28.36}, {"w": "whole", "s": 28.36, "e": 28.52}, {"w": "strip", "s": 28.52, "e": 28.86}, {"w": "of", "s": 28.86, "e": 29.06}, {"w": "them", "s": 29.06, "e": 29.24}, {"w": "glued", "s": 29.24, "e": 29.54}, {"w": "side", "s": 29.54, "e": 29.98}, {"w": "by", "s": 29.98, "e": 30.3}, {"w": "side.", "s": 30.3, "e": 30.68}, {"w": "A", "s": 31.36, "e": 31.38}, {"w": "spring", "s": 31.38, "e": 31.6}, {"w": "keeps", "s": 31.6, "e": 31.92}, {"w": "them", "s": 31.92, "e": 32.18}, {"w": "pushed", "s": 32.18, "e": 32.4}, {"w": "forward,", "s": 32.4, "e": 32.84}, {"w": "always", "s": 32.84, "e": 33.3}, {"w": "ready.", "s": 33.3, "e": 33.68}, {"w": "And", "s": 34.24, "e": 34.26}, {"w": "under", "s": 34.26, "e": 34.44}, {"w": "it", "s": 34.44, "e": 34.56}, {"w": "all,", "s": 34.56, "e": 34.74}, {"w": "the", "s": 34.76, "e": 34.9}, {"w": "base", "s": 34.9, "e": 35.12}, {"w": "with", "s": 35.12, "e": 35.36}, {"w": "a", "s": 35.36, "e": 35.44}, {"w": "small", "s": 35.44, "e": 35.7}, {"w": "steel", "s": 35.7, "e": 35.98}, {"w": "plate", "s": 35.98, "e": 36.36}, {"w": "called", "s": 36.36, "e": 36.64}, {"w": "the", "s": 36.64, "e": 36.78}, {"w": "anvil.", "s": 36.78, "e": 37.08}, {"w": "Look", "s": 37.52, "e": 37.66}, {"w": "at", "s": 37.66, "e": 37.74}, {"w": "one", "s": 37.74, "e": 37.9}, {"w": "staple.", "s": 37.9, "e": 38.18}, {"w": "A", "s": 39.0, "e": 39.06}, {"w": "crown", "s": 39.06, "e": 39.28}, {"w": "across", "s": 39.28, "e": 39.54}, {"w": "the", "s": 39.54, "e": 39.82}, {"w": "top,", "s": 39.82, "e": 40.04}, {"w": "two", "s": 40.24, "e": 40.36}, {"w": "legs,", "s": 40.36, "e": 40.62}, {"w": "six", "s": 40.88, "e": 41.06}, {"w": "millimeters", "s": 41.06, "e": 41.48}, {"w": "long.", "s": 41.48, "e": 41.76}, {"w": "26", "s": 42.4, "e": 42.74}, {"w": "gauge", "s": 42.74, "e": 43.14}, {"w": "steel", "s": 43.14, "e": 43.48}, {"w": "wire,", "s": 43.48, "e": 43.82}, {"w": "put", "s": 44.08, "e": 44.22}, {"w": "it", "s": 44.22, "e": 44.32}, {"w": "back", "s": 44.32, "e": 44.46}, {"w": "together.", "s": 44.46, "e": 44.76}, {"w": "Now", "s": 45.36, "e": 45.52}, {"w": "watch", "s": 45.52, "e": 45.76}, {"w": "one", "s": 45.76, "e": 46.06}, {"w": "staple", "s": 46.06, "e": 46.36}, {"w": "do", "s": 46.36, "e": 46.68}, {"w": "its", "s": 46.68, "e": 46.8}, {"w": "job,", "s": 46.8, "e": 47.1}, {"w": "press.", "s": 47.38, "e": 47.62}, {"w": "The", "s": 48.22, "e": 48.4}, {"w": "arm", "s": 48.4, "e": 48.62}, {"w": "turns", "s": 48.62, "e": 48.86}, {"w": "on", "s": 48.86, "e": 49.12}, {"w": "its", "s": 49.12, "e": 49.24}, {"w": "hinge.", "s": 49.24, "e": 49.46}, {"w": "The", "s": 50.1, "e": 50.2}, {"w": "blade", "s": 50.2, "e": 50.34}, {"w": "drops,", "s": 50.34, "e": 50.86}, {"w": "shears", "s": 50.88, "e": 51.44}, {"w": "one", "s": 51.44, "e": 51.64}, {"w": "staple", "s": 51.64, "e": 51.96}, {"w": "off", "s": 51.96, "e": 52.28}, {"w": "the", "s": 52.28, "e": 52.42}, {"w": "strip", "s": 52.42, "e": 52.68}, {"w": "and", "s": 52.68, "e": 52.92}, {"w": "drives", "s": 52.92, "e": 53.24}, {"w": "it", "s": 53.24, "e": 53.46}, {"w": "through", "s": 53.46, "e": 53.6}, {"w": "the", "s": 53.6, "e": 53.72}, {"w": "paper.", "s": 53.72, "e": 54.04}, {"w": "Underneath", "s": 54.66, "e": 55.18}, {"w": "the", "s": 55.18, "e": 55.44}, {"w": "legs", "s": 55.44, "e": 55.72}, {"w": "hit", "s": 55.72, "e": 56.02}, {"w": "the", "s": 56.02, "e": 56.18}, {"w": "anvil.", "s": 56.18, "e": 56.52}, {"w": "The", "s": 57.16, "e": 57.18}, {"w": "grooves", "s": 57.18, "e": 57.52}, {"w": "bend", "s": 57.52, "e": 57.78}, {"w": "them", "s": 57.78, "e": 58.0}, {"w": "inward,", "s": 58.0, "e": 58.18}, {"w": "flat", "s": 58.58, "e": 58.74}, {"w": "against", "s": 58.74, "e": 58.98}, {"w": "the", "s": 58.98, "e": 59.24}, {"w": "paper.", "s": 59.24, "e": 59.44}, {"w": "That", "s": 59.98, "e": 60.14}, {"w": "bend", "s": 60.14, "e": 60.34}, {"w": "is", "s": 60.34, "e": 60.62}, {"w": "the", "s": 60.62, "e": 60.76}, {"w": "clinch,", "s": 60.76, "e": 60.94}, {"w": "the", "s": 61.34, "e": 61.48}, {"w": "whole", "s": 61.48, "e": 61.62}, {"w": "trick.", "s": 61.62, "e": 61.98}, {"w": "Let", "s": 62.5, "e": 62.68}, {"w": "go", "s": 62.68, "e": 62.92}, {"w": "and", "s": 62.92, "e": 63.26}, {"w": "the", "s": 63.26, "e": 63.38}, {"w": "spring", "s": 63.38, "e": 63.58}, {"w": "slides", "s": 63.58, "e": 63.94}, {"w": "the", "s": 63.94, "e": 64.36}, {"w": "next", "s": 64.36, "e": 64.5}, {"w": "staple", "s": 64.5, "e": 64.86}, {"w": "forward.", "s": 64.86, "e": 65.34}, {"w": "A", "s": 65.8, "e": 66.1}, {"w": "standard", "s": 66.1, "e": 66.36}, {"w": "stapler", "s": 66.36, "e": 66.94}, {"w": "is", "s": 66.94, "e": 67.16}, {"w": "173", "s": 67.16, "e": 67.96}, {"w": "millimeters", "s": 67.96, "e": 68.82}, {"w": "long", "s": 68.82, "e": 69.14}, {"w": "and", "s": 69.44, "e": 69.74}, {"w": "one", "s": 69.74, "e": 69.92}, {"w": "staple", "s": 69.92, "e": 70.2}, {"w": "holds", "s": 70.2, "e": 70.58}, {"w": "about", "s": 70.58, "e": 70.92}, {"w": "20", "s": 70.92, "e": 71.16}, {"w": "sheets.", "s": 71.16, "e": 71.52}, {"w": "The", "s": 72.32, "e": 72.5}, {"w": "first", "s": 72.5, "e": 72.68}, {"w": "machine", "s": 72.68, "e": 73.06}, {"w": "that", "s": 73.06, "e": 73.34}, {"w": "drove", "s": 73.34, "e": 73.58}, {"w": "and", "s": 73.58, "e": 73.96}, {"w": "clinched", "s": 73.96, "e": 74.42}, {"w": "in", "s": 74.42, "e": 74.54}, {"w": "one", "s": 74.54, "e": 74.7}, {"w": "motion", "s": 74.7, "e": 75.06}, {"w": "was", "s": 75.06, "e": 75.34}, {"w": "patented", "s": 75.34, "e": 75.74}, {"w": "in", "s": 75.74, "e": 76.04}, {"w": "1877.", "s": 76.04, "e": 76.98}, {"w": "The", "s": 77.86, "e": 78.0}, {"w": "top", "s": 78.0, "e": 78.18}, {"w": "loading", "s": 78.18, "e": 78.46}, {"w": "design", "s": 78.46, "e": 78.94}, {"w": "we", "s": 78.94, "e": 79.24}, {"w": "still", "s": 79.24, "e": 79.42}, {"w": "use", "s": 79.42, "e": 79.84}, {"w": "came", "s": 79.84, "e": 80.06}, {"w": "in", "s": 80.06, "e": 80.2}, {"w": "1937.", "s": 80.2, "e": 80.88}, {"w": "One", "s": 81.84, "e": 82.06}, {"w": "press,", "s": 82.06, "e": 82.3}, {"w": "two", "s": 83.04, "e": 83.12}, {"w": "bends,", "s": 83.12, "e": 83.4}, {"w": "two", "s": 84.1, "e": 84.2}, {"w": "sheets", "s": 84.2, "e": 84.48}, {"w": "one.", "s": 84.48, "e": 84.9}]; // baked from audio/words.json (VO offset 9.0 s)
const WORD_GROUPS = [{"words": [{"w": "It", "s": 9.0, "e": 9.08}, {"w": "looks", "s": 9.08, "e": 9.24}, {"w": "like", "s": 9.24, "e": 9.42}], "s": 9.0, "e": 9.42}, {"words": [{"w": "one", "s": 9.42, "e": 9.66}, {"w": "solid", "s": 9.66, "e": 10.14}, {"w": "thing.", "s": 10.14, "e": 10.44}], "s": 9.42, "e": 10.44}, {"words": [{"w": "A", "s": 11.1, "e": 11.14}, {"w": "stapler,", "s": 11.14, "e": 11.52}, {"w": "but", "s": 11.8, "e": 11.92}], "s": 11.1, "e": 11.92}, {"words": [{"w": "press", "s": 11.92, "e": 12.1}, {"w": "it", "s": 12.1, "e": 12.3}, {"w": "and", "s": 12.3, "e": 12.42}], "s": 11.92, "e": 12.42}, {"words": [{"w": "five", "s": 12.42, "e": 12.68}, {"w": "parts", "s": 12.68, "e": 13.0}, {"w": "move", "s": 13.0, "e": 13.36}], "s": 12.42, "e": 13.36}, {"words": [{"w": "as", "s": 13.36, "e": 13.56}, {"w": "one.", "s": 13.56, "e": 13.74}], "s": 13.36, "e": 13.74}, {"words": [{"w": "Lift", "s": 14.26, "e": 14.44}, {"w": "the", "s": 14.44, "e": 14.66}, {"w": "cover", "s": 14.66, "e": 14.84}], "s": 14.26, "e": 14.84}, {"words": [{"w": "and", "s": 14.84, "e": 15.08}, {"w": "the", "s": 15.08, "e": 15.16}, {"w": "machine", "s": 15.16, "e": 15.42}], "s": 14.84, "e": 15.42}, {"words": [{"w": "comes", "s": 15.42, "e": 15.7}, {"w": "apart.", "s": 15.7, "e": 16.04}], "s": 15.42, "e": 16.04}, {"words": [{"w": "The", "s": 16.76, "e": 16.88}, {"w": "cover,", "s": 16.88, "e": 17.08}, {"w": "the", "s": 17.36, "e": 17.46}], "s": 16.76, "e": 17.46}, {"words": [{"w": "blade,", "s": 17.46, "e": 17.62}, {"w": "a", "s": 18.16, "e": 18.2}, {"w": "strip", "s": 18.2, "e": 18.36}], "s": 17.46, "e": 18.36}, {"words": [{"w": "of", "s": 18.36, "e": 18.56}, {"w": "staples,", "s": 18.56, "e": 18.72}, {"w": "the", "s": 19.18, "e": 19.22}], "s": 18.36, "e": 19.22}, {"words": [{"w": "magazine", "s": 19.22, "e": 19.44}, {"w": "and", "s": 19.44, "e": 20.0}, {"w": "the", "s": 20.0, "e": 20.1}], "s": 19.22, "e": 20.1}, {"words": [{"w": "base.", "s": 20.1, "e": 20.3}], "s": 20.1, "e": 20.3}, {"words": [{"w": "The", "s": 20.86, "e": 20.94}, {"w": "cover", "s": 20.94, "e": 21.16}, {"w": "is", "s": 21.16, "e": 21.38}], "s": 20.86, "e": 21.38}, {"words": [{"w": "a", "s": 21.38, "e": 21.48}, {"w": "lever.", "s": 21.48, "e": 21.64}], "s": 21.38, "e": 21.64}, {"words": [{"w": "The", "s": 22.36, "e": 22.4}, {"w": "hinge", "s": 22.4, "e": 22.6}, {"w": "at", "s": 22.6, "e": 22.76}], "s": 22.36, "e": 22.76}, {"words": [{"w": "the", "s": 22.76, "e": 22.84}, {"w": "back", "s": 22.84, "e": 23.06}, {"w": "is", "s": 23.06, "e": 23.3}], "s": 22.76, "e": 23.3}, {"words": [{"w": "its", "s": 23.3, "e": 23.42}, {"w": "pivot.", "s": 23.42, "e": 23.66}], "s": 23.3, "e": 23.66}, {"words": [{"w": "The", "s": 24.32, "e": 24.4}, {"w": "driver", "s": 24.4, "e": 24.58}, {"w": "blade", "s": 24.58, "e": 24.88}], "s": 24.32, "e": 24.88}, {"words": [{"w": "is", "s": 24.88, "e": 25.2}, {"w": "a", "s": 25.2, "e": 25.3}, {"w": "thin", "s": 25.3, "e": 25.48}], "s": 24.88, "e": 25.48}, {"words": [{"w": "plate", "s": 25.48, "e": 25.84}, {"w": "of", "s": 25.84, "e": 26.04}, {"w": "hardened", "s": 26.04, "e": 26.34}], "s": 25.48, "e": 26.34}, {"words": [{"w": "steel.", "s": 26.34, "e": 26.8}], "s": 26.34, "e": 26.8}, {"words": [{"w": "The", "s": 27.48, "e": 27.52}, {"w": "staples,", "s": 27.52, "e": 27.82}, {"w": "a", "s": 28.22, "e": 28.36}], "s": 27.48, "e": 28.36}, {"words": [{"w": "whole", "s": 28.36, "e": 28.52}, {"w": "strip", "s": 28.52, "e": 28.86}, {"w": "of", "s": 28.86, "e": 29.06}], "s": 28.36, "e": 29.06}, {"words": [{"w": "them", "s": 29.06, "e": 29.24}, {"w": "glued", "s": 29.24, "e": 29.54}, {"w": "side", "s": 29.54, "e": 29.98}], "s": 29.06, "e": 29.98}, {"words": [{"w": "by", "s": 29.98, "e": 30.3}, {"w": "side.", "s": 30.3, "e": 30.68}], "s": 29.98, "e": 30.68}, {"words": [{"w": "A", "s": 31.36, "e": 31.38}, {"w": "spring", "s": 31.38, "e": 31.6}, {"w": "keeps", "s": 31.6, "e": 31.92}], "s": 31.36, "e": 31.92}, {"words": [{"w": "them", "s": 31.92, "e": 32.18}, {"w": "pushed", "s": 32.18, "e": 32.4}, {"w": "forward,", "s": 32.4, "e": 32.84}], "s": 31.92, "e": 32.84}, {"words": [{"w": "always", "s": 32.84, "e": 33.3}, {"w": "ready.", "s": 33.3, "e": 33.68}], "s": 32.84, "e": 33.68}, {"words": [{"w": "And", "s": 34.24, "e": 34.26}, {"w": "under", "s": 34.26, "e": 34.44}, {"w": "it", "s": 34.44, "e": 34.56}], "s": 34.24, "e": 34.56}, {"words": [{"w": "all,", "s": 34.56, "e": 34.74}, {"w": "the", "s": 34.76, "e": 34.9}, {"w": "base", "s": 34.9, "e": 35.12}], "s": 34.56, "e": 35.12}, {"words": [{"w": "with", "s": 35.12, "e": 35.36}, {"w": "a", "s": 35.36, "e": 35.44}, {"w": "small", "s": 35.44, "e": 35.7}], "s": 35.12, "e": 35.7}, {"words": [{"w": "steel", "s": 35.7, "e": 35.98}, {"w": "plate", "s": 35.98, "e": 36.36}, {"w": "called", "s": 36.36, "e": 36.64}], "s": 35.7, "e": 36.64}, {"words": [{"w": "the", "s": 36.64, "e": 36.78}, {"w": "anvil.", "s": 36.78, "e": 37.08}], "s": 36.64, "e": 37.08}, {"words": [{"w": "Look", "s": 37.52, "e": 37.66}, {"w": "at", "s": 37.66, "e": 37.74}, {"w": "one", "s": 37.74, "e": 37.9}], "s": 37.52, "e": 37.9}, {"words": [{"w": "staple.", "s": 37.9, "e": 38.18}], "s": 37.9, "e": 38.18}, {"words": [{"w": "A", "s": 39.0, "e": 39.06}, {"w": "crown", "s": 39.06, "e": 39.28}, {"w": "across", "s": 39.28, "e": 39.54}], "s": 39.0, "e": 39.54}, {"words": [{"w": "the", "s": 39.54, "e": 39.82}, {"w": "top,", "s": 39.82, "e": 40.04}, {"w": "two", "s": 40.24, "e": 40.36}], "s": 39.54, "e": 40.36}, {"words": [{"w": "legs,", "s": 40.36, "e": 40.62}, {"w": "six", "s": 40.88, "e": 41.06}, {"w": "millimeters", "s": 41.06, "e": 41.48}], "s": 40.36, "e": 41.48}, {"words": [{"w": "long.", "s": 41.48, "e": 41.76}], "s": 41.48, "e": 41.76}, {"words": [{"w": "26", "s": 42.4, "e": 42.74}, {"w": "gauge", "s": 42.74, "e": 43.14}, {"w": "steel", "s": 43.14, "e": 43.48}], "s": 42.4, "e": 43.48}, {"words": [{"w": "wire,", "s": 43.48, "e": 43.82}, {"w": "put", "s": 44.08, "e": 44.22}, {"w": "it", "s": 44.22, "e": 44.32}], "s": 43.48, "e": 44.32}, {"words": [{"w": "back", "s": 44.32, "e": 44.46}, {"w": "together.", "s": 44.46, "e": 44.76}], "s": 44.32, "e": 44.76}, {"words": [{"w": "Now", "s": 45.36, "e": 45.52}, {"w": "watch", "s": 45.52, "e": 45.76}, {"w": "one", "s": 45.76, "e": 46.06}], "s": 45.36, "e": 46.06}, {"words": [{"w": "staple", "s": 46.06, "e": 46.36}, {"w": "do", "s": 46.36, "e": 46.68}, {"w": "its", "s": 46.68, "e": 46.8}], "s": 46.06, "e": 46.8}, {"words": [{"w": "job,", "s": 46.8, "e": 47.1}, {"w": "press.", "s": 47.38, "e": 47.62}], "s": 46.8, "e": 47.62}, {"words": [{"w": "The", "s": 48.22, "e": 48.4}, {"w": "arm", "s": 48.4, "e": 48.62}, {"w": "turns", "s": 48.62, "e": 48.86}], "s": 48.22, "e": 48.86}, {"words": [{"w": "on", "s": 48.86, "e": 49.12}, {"w": "its", "s": 49.12, "e": 49.24}, {"w": "hinge.", "s": 49.24, "e": 49.46}], "s": 48.86, "e": 49.46}, {"words": [{"w": "The", "s": 50.1, "e": 50.2}, {"w": "blade", "s": 50.2, "e": 50.34}, {"w": "drops,", "s": 50.34, "e": 50.86}], "s": 50.1, "e": 50.86}, {"words": [{"w": "shears", "s": 50.88, "e": 51.44}, {"w": "one", "s": 51.44, "e": 51.64}, {"w": "staple", "s": 51.64, "e": 51.96}], "s": 50.88, "e": 51.96}, {"words": [{"w": "off", "s": 51.96, "e": 52.28}, {"w": "the", "s": 52.28, "e": 52.42}, {"w": "strip", "s": 52.42, "e": 52.68}], "s": 51.96, "e": 52.68}, {"words": [{"w": "and", "s": 52.68, "e": 52.92}, {"w": "drives", "s": 52.92, "e": 53.24}, {"w": "it", "s": 53.24, "e": 53.46}], "s": 52.68, "e": 53.46}, {"words": [{"w": "through", "s": 53.46, "e": 53.6}, {"w": "the", "s": 53.6, "e": 53.72}, {"w": "paper.", "s": 53.72, "e": 54.04}], "s": 53.46, "e": 54.04}, {"words": [{"w": "Underneath", "s": 54.66, "e": 55.18}, {"w": "the", "s": 55.18, "e": 55.44}, {"w": "legs", "s": 55.44, "e": 55.72}], "s": 54.66, "e": 55.72}, {"words": [{"w": "hit", "s": 55.72, "e": 56.02}, {"w": "the", "s": 56.02, "e": 56.18}, {"w": "anvil.", "s": 56.18, "e": 56.52}], "s": 55.72, "e": 56.52}, {"words": [{"w": "The", "s": 57.16, "e": 57.18}, {"w": "grooves", "s": 57.18, "e": 57.52}, {"w": "bend", "s": 57.52, "e": 57.78}], "s": 57.16, "e": 57.78}, {"words": [{"w": "them", "s": 57.78, "e": 58.0}, {"w": "inward,", "s": 58.0, "e": 58.18}, {"w": "flat", "s": 58.58, "e": 58.74}], "s": 57.78, "e": 58.74}, {"words": [{"w": "against", "s": 58.74, "e": 58.98}, {"w": "the", "s": 58.98, "e": 59.24}, {"w": "paper.", "s": 59.24, "e": 59.44}], "s": 58.74, "e": 59.44}, {"words": [{"w": "That", "s": 59.98, "e": 60.14}, {"w": "bend", "s": 60.14, "e": 60.34}, {"w": "is", "s": 60.34, "e": 60.62}], "s": 59.98, "e": 60.62}, {"words": [{"w": "the", "s": 60.62, "e": 60.76}, {"w": "clinch,", "s": 60.76, "e": 60.94}, {"w": "the", "s": 61.34, "e": 61.48}], "s": 60.62, "e": 61.48}, {"words": [{"w": "whole", "s": 61.48, "e": 61.62}, {"w": "trick.", "s": 61.62, "e": 61.98}], "s": 61.48, "e": 61.98}, {"words": [{"w": "Let", "s": 62.5, "e": 62.68}, {"w": "go", "s": 62.68, "e": 62.92}, {"w": "and", "s": 62.92, "e": 63.26}], "s": 62.5, "e": 63.26}, {"words": [{"w": "the", "s": 63.26, "e": 63.38}, {"w": "spring", "s": 63.38, "e": 63.58}, {"w": "slides", "s": 63.58, "e": 63.94}], "s": 63.26, "e": 63.94}, {"words": [{"w": "the", "s": 63.94, "e": 64.36}, {"w": "next", "s": 64.36, "e": 64.5}, {"w": "staple", "s": 64.5, "e": 64.86}], "s": 63.94, "e": 64.86}, {"words": [{"w": "forward.", "s": 64.86, "e": 65.34}], "s": 64.86, "e": 65.34}, {"words": [{"w": "A", "s": 65.8, "e": 66.1}, {"w": "standard", "s": 66.1, "e": 66.36}, {"w": "stapler", "s": 66.36, "e": 66.94}], "s": 65.8, "e": 66.94}, {"words": [{"w": "is", "s": 66.94, "e": 67.16}, {"w": "173", "s": 67.16, "e": 67.96}, {"w": "millimeters", "s": 67.96, "e": 68.82}], "s": 66.94, "e": 68.82}, {"words": [{"w": "long", "s": 68.82, "e": 69.14}, {"w": "and", "s": 69.44, "e": 69.74}, {"w": "one", "s": 69.74, "e": 69.92}], "s": 68.82, "e": 69.92}, {"words": [{"w": "staple", "s": 69.92, "e": 70.2}, {"w": "holds", "s": 70.2, "e": 70.58}, {"w": "about", "s": 70.58, "e": 70.92}], "s": 69.92, "e": 70.92}, {"words": [{"w": "20", "s": 70.92, "e": 71.16}, {"w": "sheets.", "s": 71.16, "e": 71.52}], "s": 70.92, "e": 71.52}, {"words": [{"w": "The", "s": 72.32, "e": 72.5}, {"w": "first", "s": 72.5, "e": 72.68}, {"w": "machine", "s": 72.68, "e": 73.06}], "s": 72.32, "e": 73.06}, {"words": [{"w": "that", "s": 73.06, "e": 73.34}, {"w": "drove", "s": 73.34, "e": 73.58}, {"w": "and", "s": 73.58, "e": 73.96}], "s": 73.06, "e": 73.96}, {"words": [{"w": "clinched", "s": 73.96, "e": 74.42}, {"w": "in", "s": 74.42, "e": 74.54}, {"w": "one", "s": 74.54, "e": 74.7}], "s": 73.96, "e": 74.7}, {"words": [{"w": "motion", "s": 74.7, "e": 75.06}, {"w": "was", "s": 75.06, "e": 75.34}, {"w": "patented", "s": 75.34, "e": 75.74}], "s": 74.7, "e": 75.74}, {"words": [{"w": "in", "s": 75.74, "e": 76.04}, {"w": "1877.", "s": 76.04, "e": 76.98}], "s": 75.74, "e": 76.98}, {"words": [{"w": "The", "s": 77.86, "e": 78.0}, {"w": "top", "s": 78.0, "e": 78.18}, {"w": "loading", "s": 78.18, "e": 78.46}], "s": 77.86, "e": 78.46}, {"words": [{"w": "design", "s": 78.46, "e": 78.94}, {"w": "we", "s": 78.94, "e": 79.24}, {"w": "still", "s": 79.24, "e": 79.42}], "s": 78.46, "e": 79.42}, {"words": [{"w": "use", "s": 79.42, "e": 79.84}, {"w": "came", "s": 79.84, "e": 80.06}, {"w": "in", "s": 80.06, "e": 80.2}], "s": 79.42, "e": 80.2}, {"words": [{"w": "1937.", "s": 80.2, "e": 80.88}], "s": 80.2, "e": 80.88}, {"words": [{"w": "One", "s": 81.84, "e": 82.06}, {"w": "press,", "s": 82.06, "e": 82.3}], "s": 81.84, "e": 82.3}, {"words": [{"w": "two", "s": 83.04, "e": 83.12}, {"w": "bends,", "s": 83.12, "e": 83.4}], "s": 83.04, "e": 83.4}, {"words": [{"w": "two", "s": 84.1, "e": 84.2}, {"w": "sheets", "s": 84.2, "e": 84.48}, {"w": "one.", "s": 84.48, "e": 84.9}], "s": 84.1, "e": 84.9}]; // baked from audio/words.json (VO offset 9.0 s)
// Dimensions drawn on the closed stapler (66–82 s). From FACTS.md §8:
// Bostitch B515BK: 173 × 41 × 56 mm.
const DIMS = [
  { text: '173 mm', win: [66, 82], a: [-7.2, 0.1, 2.4], b: [7.2, 0.1, 2.4] },
  { text: '41 mm', win: [69, 82], a: [7.7, 0.1, -1.7], b: [7.7, 0.1, 1.7] },
  { text: '56 mm', win: [72, 82], a: [-7.6, 0.1, 2.4], b: [-7.6, 4.67, 2.4] },
];

// ---------------------------------------------------------------- 2D marks
const marks = document.getElementById('marks');
marks.width = W; marks.height = H;
const ctx = marks.getContext('2d');
let vignette = null;
function getVignette() {
  if (vignette) return vignette;
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.34)');
  vignette = g; return g;
}
const proj = new THREE.Vector3();
function toScreen(v) {
  proj.copy(v).project(camera);
  return { x: (proj.x + 1) / 2 * W, y: (1 - proj.y) / 2 * H, behind: proj.z > 1 };
}
function wrapText(text, maxW) {
  const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
function drawLabel(l, t, ex) {
  const [a, b] = l.win;
  const pIn = eio(seg(t, a, a + 1.2));
  const pOut = 1 - seg(t, b - 1, b);
  const p = pIn * pOut;
  if (p <= 0.01) return null;
  const anchor = l.anchor(t, ex);
  const s = toScreen(anchor);
  if (s.behind) return null;
  const slotY = l.macro ? 470 : 620 + l.slot * 128;
  const boxX = 64, boxW = 420, boxH = 96;
  const boxY = slotY + (1 - pIn) * 10;
  ctx.globalAlpha = p;
  ctx.fillStyle = 'rgba(8,9,11,0.68)';
  ctx.beginPath(); ctx.roundRect(boxX - 12, boxY - 8, boxW + 24, boxH + 16, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(boxX + boxW, boxY + boxH / 2); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(boxX + boxW, boxY + boxH / 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.arc(s.x, s.y, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(s.x, s.y, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = ACCENT;
  ctx.beginPath(); ctx.arc(s.x, s.y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 34px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = ACCENT;
  ctx.fillText(l.id, boxX, boxY + 40);
  const idW = ctx.measureText(l.id + '  ').width;
  ctx.font = '600 34px Inter, system-ui, sans-serif';
  ctx.fillStyle = INK;
  ctx.fillText(l.name, boxX + idW, boxY + 40);
  ctx.font = '21px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = INK60;
  ctx.fillText(l.spec, boxX, boxY + 76);
  ctx.globalAlpha = 1;
  return { id: l.id, text: l.id + ' ' + l.name + ' — ' + l.spec, x0: boxX, y0: boxY, x1: boxX + boxW, y1: boxY + boxH };
}
// Word-by-word caption strip (single in-scene layer). Current word in yellow.
function drawCaption(t) {
  if (TEST) return null;
  if (WORD_GROUPS.length) {
    const g = WORD_GROUPS.find(g => t >= g.s && t <= g.e + 0.05);
    if (!g) return null;
    const cur = g.words.find(w => t >= w.s && t <= w.e + 0.12) || g.words[g.words.length - 1];
    const p = eio(seg(t, g.s, g.s + 0.15)) * (1 - seg(t, g.e - 0.05, g.e + 0.05));
    if (p <= 0.01) return null;
    ctx.globalAlpha = p;
    ctx.font = '700 44px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    const text = g.words.map(w => w.w.toUpperCase()).join(' ');
    const tw = ctx.measureText(text).width;
    const baseY = H * 0.86;
    ctx.fillStyle = 'rgba(8,9,11,0.45)';
    ctx.beginPath(); ctx.roundRect(W / 2 - tw / 2 - 22, baseY - 52, tw + 44, 76, 14); ctx.fill();
    // Draw word by word so the current one can be highlighted.
    let x = W / 2 - tw / 2;
    ctx.textAlign = 'left';
    ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 2;
    for (const w of g.words) {
      const ww = w.w.toUpperCase();
      ctx.fillStyle = (w === cur) ? HL : INK;
      ctx.fillText(ww, x, baseY);
      x += ctx.measureText(ww + ' ').width;
    }
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
    return { id: 'cap', text, x0: W / 2 - tw / 2, y0: baseY - 52, x1: W / 2 + tw / 2, y1: baseY + 24 };
  }
  for (const s of SUBS) {
    const [a, b] = s.win;
    const p = eio(seg(t, a, a + 0.8)) * (1 - seg(t, b - 0.8, b));
    if (p <= 0.01) continue;
    ctx.globalAlpha = p;
    ctx.font = '38px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    const lines = wrapText(s.text, 920);
    const baseY = H * 0.875;
    const maxW = Math.max(...lines.map(ln => ctx.measureText(ln).width));
    ctx.fillStyle = 'rgba(8,9,11,0.4)';
    ctx.beginPath(); ctx.roundRect(W / 2 - maxW / 2 - 18, baseY - 46, maxW + 36, lines.length * 50 + 24, 12); ctx.fill();
    ctx.fillStyle = INK;
    ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 2;
    lines.forEach((ln, i) => ctx.fillText(ln, W / 2, baseY + i * 50));
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
    return { id: 'sub', text: s.text, x0: 80, y0: baseY - 46, x1: W - 80, y1: baseY + lines.length * 50 };
  }
  return null;
}
function drawTitle(t) {
  const p = eio(seg(t, 0.5, 1.5)) * (1 - seg(t, 6, 8));
  if (p <= 0.01) return null;
  ctx.globalAlpha = p;
  ctx.textAlign = 'center';
  ctx.font = '600 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = ACCENT;
  try { ctx.letterSpacing = '6px'; } catch (e) { /* older canvas */ }
  ctx.fillText('EXPLODED TEARDOWN', W / 2, 380);
  try { ctx.letterSpacing = '0px'; } catch (e) { /* older canvas */ }
  ctx.font = '600 46px Inter, system-ui, sans-serif';
  ctx.fillStyle = INK;
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 3;
  const lines = wrapText('How does a stapler work?', 880);
  lines.forEach((ln, i) => ctx.fillText(ln, W / 2, 440 + i * 58));
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;
  return { id: 'title', text: 'How does a stapler work?', x0: 100, y0: 380, x1: W - 100, y1: 440 + lines.length * 58 };
}
function drawDimension(d, t) {
  const [a, b] = d.win;
  const p = eio(seg(t, a, a + 1.0)) * (1 - seg(t, b - 1, b));
  if (p <= 0.01) return null;
  const p1 = toScreen(new THREE.Vector3(...d.a));
  const p2 = toScreen(new THREE.Vector3(...d.b));
  if (p1.behind || p2.behind) return null;
  ctx.globalAlpha = p;
  ctx.strokeStyle = ACCENT; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
  // End ticks.
  const dx = p2.x - p1.x, dy = p2.y - p1.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len * 12, ny = dx / len * 12;
  for (const pt of [p1, p2]) {
    ctx.beginPath(); ctx.moveTo(pt.x - nx, pt.y - ny); ctx.lineTo(pt.x + nx, pt.y + ny); ctx.stroke();
  }
  // Text plate at the midpoint.
  const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
  ctx.font = '600 30px "JetBrains Mono", ui-monospace, monospace';
  const tw = ctx.measureText(d.text).width;
  ctx.fillStyle = 'rgba(8,9,11,0.8)';
  ctx.beginPath(); ctx.roundRect(mx - tw / 2 - 14, my - 46, tw + 28, 52, 10); ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'center';
  ctx.fillText(d.text, mx, my - 10);
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;
  return { id: 'dim', text: d.text, x0: mx - tw / 2, y0: my - 46, x1: mx + tw / 2, y1: my + 6 };
}
function drawEndCard(t) {
  const p = eio(seg(t, 82, 83.5));
  if (p <= 0.01) return null;
  ctx.globalAlpha = p;
  ctx.textAlign = 'center';
  ctx.font = '600 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = ACCENT;
  try { ctx.letterSpacing = '6px'; } catch (e) { /* older canvas */ }
  ctx.fillText('EXPLODED TEARDOWN', W / 2, 340);
  try { ctx.letterSpacing = '0px'; } catch (e) { /* older canvas */ }
  ctx.font = '600 54px Inter, system-ui, sans-serif';
  ctx.fillStyle = INK;
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 3;
  const lines = wrapText('One press, two bends.', 880);
  lines.forEach((ln, i) => ctx.fillText(ln, W / 2, 410 + i * 66));
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.font = '28px Inter, system-ui, sans-serif';
  ctx.fillStyle = INK60;
  ctx.fillText('How a stapler works', W / 2, 410 + lines.length * 66 + 20);
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;
  return { id: 'card', text: 'One press, two bends. How a stapler works', x0: 100, y0: 340, x1: W - 100, y1: 520 };
}

// ---------------------------------------------------------------- render(t)
const dummy = new THREE.Object3D();
function render(t) {
  const ex = explodeAt(t);
  const macroP = macroAt(t);
  const pressP = pressAt(t);
  const driveP = driveAt(t);

  // Staple strip: wave lift per staple, then the spring feeds it forward one
  // staple after the press.
  const advP = P.advance ? eio(seg(t, P.advance[0], P.advance[1])) : 0;
  for (let i = 0; i < N_STAPLES; i++) {
    const lift = liftAt(t, P.sep.staples, staggerOf(i) * P.stag.staples) * (P.close ? 1 - seg(t, P.close.staples[0], P.close.staples[1]) : 1);
    dummy.position.set(stripX(i) + STRIP_DX * advP, Y.crown + LIFT.staples * lift, 0);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    stripInst.setMatrixAt(i, dummy.matrix);
  }
  stripInst.instanceMatrix.needsUpdate = true;

  magGroup.position.y = LIFT.mag * ex.mag;
  bladeGroup.position.y = LIFT.blade * ex.blade;

  // Arm: lifts with the cover layer, then pivots on the rear hinge to press.
  armGroup.position.y = 1.0 + LIFT.cover * ex.cover;
  armGroup.rotation.z = -ARM_ANGLE * pressP;

  // Blade descends with the press (it rides with the arm's front).
  const bladeDrop = 0.97 * pressP;
  blade.position.y = Y.blade - bladeDrop;
  bladeGroup.children.forEach(ch => { if (ch !== blade) ch.position.y = Y.blade - bladeDrop; });

  // Hero staple: rides the strip layer, pulls out in the macro window, then
  // is driven down through the paper by the blade. The legs bend by the anvil
  // coupling against the anvil plane (film) or a local plane (test macro).
  const heroLiftY = LIFT.staples * liftAt(t, P.sep.staples, 0.95 * P.stag.staples) * (P.close ? 1 - seg(t, P.close.staples[0], P.close.staples[1]) : 1);
  const heroX = HERO_X + 1.2 * macroP;
  const heroCrownY = Y.crown + heroLiftY + 0.7 * macroP - 0.81 * driveP;
  heroGroup.position.set(heroX, heroCrownY, 0);
  const anvilY = TEST ? heroCrownY + LEG_L - 0.81 * driveP : Y.anvil + 0.07;
  // In the film the anvil plane is fixed; in the test the hero floats, so the
  // coupling plane follows the drive instead (legs fold in the air, readable).
  const a = TEST
    ? (85 * D2R) * eio(seg(driveP, 0.3, 1))
    : legAngle(heroCrownY, anvilY);
  legPlus.rotation.x = a;
  legMinus.rotation.x = -a;
  clinchGlow.position.set(0, -LEG_L * 0.9, 0);
  clinchGlow.material.opacity = 0.9 * seg(driveP, 0.7, 0.95) * (1 - seg(t, (P.pressOut || [99, 100])[0], (P.pressOut || [99, 100])[1]));
  clinchGlow.visible = !TEST || driveP > 0.7;

  // Paper: when the layers separate, the sheets slide back out of the way,
  // exposing the anvil; they return under the nose as the stapler closes.
  paperGroup.position.x = -6.5 * ex.mag;
  // The top sheet gets a tiny lift at the front once the staple binds it —
  // the sheets are one now.
  const boundP = eio(seg(t, (P.pressIn || [99, 100])[1], (P.pressIn || [99, 100])[1] + 2));
  sheet2.position.y = Y.paper + 0.035 + 0.02 * boundP;

  // Camera: orbit while separating, dive to the hero staple, pull back to
  // close, hold wide for the press, drift for the dimensions and card.
  const c = camAt(t);
  const az = c.az * D2R, el = c.el * D2R;
  camera.position.set(
    c.tgt[0] + c.d * Math.sin(az) * Math.cos(el),
    c.tgt[1] + c.d * Math.sin(el),
    c.tgt[2] + c.d * Math.cos(az) * Math.cos(el)
  );
  camera.lookAt(c.tgt[0], c.tgt[1], c.tgt[2]);
  camera.setViewOffset(W, H, c.off, 0, W, H);
  camera.updateProjectionMatrix();

  // Sweep light drifts slowly around the scene.
  const swA = t * 0.06;
  sweep.position.set(Math.sin(swA) * 10, 10, Math.cos(swA) * 10);
  sweep.intensity = 0.3 + 0.1 * Math.sin(t * 0.12);
  // Dust motes drift (pure function of t — deterministic).
  const pos = moteGeo.attributes.position;
  for (let i = 0; i < MOTES; i++) {
    pos.array[i * 3] = moteBase[i][0] + Math.sin(t * 0.12 + i * 1.7) * 0.35;
    pos.array[i * 3 + 1] = moteBase[i][1] + Math.sin(t * 0.09 + i * 2.3) * 0.3;
    pos.array[i * 3 + 2] = moteBase[i][2] + Math.cos(t * 0.1 + i) * 0.3;
  }
  pos.needsUpdate = true;

  // Finger descends onto the cover front, holds, lifts.
  const fIn = eio(seg(t, P.fingerIn[0], P.fingerIn[1])), fOut = 1 - seg(t, P.fingerOut[0], P.fingerOut[1]);
  const fVis = fIn * fOut;
  finger.visible = fVis > 0.01;
  if (finger.visible) {
    // Cover front top in world: hinge (-6.9, 1.0) + rotated offset; at full
    // press the cover front has dropped 0.97, tip ends 0.11 above it.
    const fx = 6.0, fy = 4.69 - 0.97 * pressP + LIFT.cover * ex.cover;
    const tipY = lerp(fy + 4.0, fy + 0.02, fIn);
    const up = new THREE.Vector3(0, 1, 0).applyEuler(finger.rotation);
    finger.position.set(fx + up.x * 1.07, tipY + up.y * 1.07, up.z * 1.07);
  }

  renderer.render(scene, camera);

  // 2D marks: vignette, labels, captions, title, dimensions, end card.
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = getVignette();
  ctx.fillRect(0, 0, W, H);
  const texts = [];
  if (!TEST) {
    for (const l of LABELS) { const r = drawLabel(l, t, ex); if (r) texts.push(r); }
    const cap = drawCaption(t); if (cap) texts.push(cap);
    const title = drawTitle(t); if (title) texts.push(title);
    for (const d of DIMS) { const r = drawDimension(d, t); if (r) texts.push(r); }
    const card = drawEndCard(t); if (card) texts.push(card);
  }
  render._texts = texts;
}

function TEXTS(t) {
  if (TEST) return [];
  const out = [];
  for (const l of LABELS) {
    const [a, b] = l.win;
    if (t >= a && t <= b) out.push({ id: l.id, text: l.id + ' ' + l.name + ' — ' + l.spec, x0: 64, y0: l.macro ? 470 : 620 + l.slot * 128, x1: 484, y1: (l.macro ? 470 : 620 + l.slot * 128) + 96 });
  }
  for (const s of SUBS) if (t >= s.win[0] && t <= s.win[1]) out.push({ id: 'sub', text: s.text, x0: 80, y0: H * 0.875 - 46, x1: W - 80, y1: H * 0.875 + 50 });
  if (t >= 0.5 && t <= 8) out.push({ id: 'title', text: 'How does a stapler work?', x0: 100, y0: 380, x1: W - 100, y1: 560 });
  if (t >= 82) out.push({ id: 'card', text: 'One press, two bends. How a stapler works', x0: 100, y0: 340, x1: W - 100, y1: 520 });
  return out;
}

window.DUR = P.dur;
window.DURATION = P.dur;
window.render = render;
window.renderAt = render;
window.TEXTS = TEXTS;
window.EV = [];

// First frame, then signal ready.
render(0);
window.READY = true;
