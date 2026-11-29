// "How Bridges Work" — 10 s sample (Three.js / Lemo format, original code).
// Beat 1 only: a short beam holds, a long beam sags, a pier fixes it.
// Units are metres-ish. X = along the bridge, Y = up, Z = toward camera.
// The whole world is yawed so the long bridge reads diagonally in the
// portrait 1080x1920 frame. Deterministic: render(t) only.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ---------------------------------------------------------------- helpers
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ss = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const eio = x => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
function mulberry32(a) { return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const rng = mulberry32(20261129);

const W = 1080, H = 1920;
const INK = '#2b2620', INK_SOFT = 'rgba(43,38,32,0.72)';
const ACCENT = '#ff7a2f', RED = '#e5482f', TEAL = '#1f8a70';
const DUR = 10;

// Framing (tune from stills): world yaw + camera distance / FOV.
const YAW = -0.72, FOV = 50;

// ---------------------------------------------------------------- renderer
const glCanvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false);
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 300);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;

const world = new THREE.Group();
world.rotation.y = YAW;
scene.add(world);

// ---------------------------------------------------------------- lights
const sun = new THREE.DirectionalLight(0xfff1d6, 2.6);
sun.position.set(10, 18, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -22; sun.shadow.camera.right = 22;
sun.shadow.camera.top = 22; sun.shadow.camera.bottom = -22;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 70;
sun.shadow.bias = -0.0004;
scene.add(sun);
const sky = new THREE.HemisphereLight(0xbfe3ff, 0x8a9a6a, 0.9);
scene.add(sky);
const fill = new THREE.DirectionalLight(0xcfe4ff, 0.7);
fill.position.set(-8, 6, -10);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  grass: new THREE.MeshStandardMaterial({ color: 0x6fae4e, roughness: 0.95 }),
  grass2: new THREE.MeshStandardMaterial({ color: 0x7cbf57, roughness: 0.95 }),
  water: new THREE.MeshStandardMaterial({ color: 0x3f9fd8, roughness: 0.25, metalness: 0.1, transparent: true, opacity: 0.92 }),
  riverbed: new THREE.MeshStandardMaterial({ color: 0x5d6b52, roughness: 1 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0xd9d4c8, roughness: 0.85 }),
  concreteDark: new THREE.MeshStandardMaterial({ color: 0xb9b2a2, roughness: 0.9 }),
  pierStain: new THREE.MeshStandardMaterial({ color: 0x8a8272, roughness: 0.95 }),
  asphalt: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.9 }),
  lineWhite: new THREE.MeshStandardMaterial({ color: 0xf5f2e8, roughness: 0.7 }),
  rail: new THREE.MeshStandardMaterial({ color: 0xf2ede2, roughness: 0.6 }),
  rock: new THREE.MeshStandardMaterial({ color: 0x9a938a, roughness: 1, flatShading: true }),
  rock2: new THREE.MeshStandardMaterial({ color: 0x7d766c, roughness: 1, flatShading: true }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.95 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  leaf2: new THREE.MeshStandardMaterial({ color: 0x57a85e, roughness: 0.9, flatShading: true }),
  truckCab: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.5 }),
  truckBox: new THREE.MeshStandardMaterial({ color: 0xf8f4e8, roughness: 0.6 }),
  truckGlass: new THREE.MeshStandardMaterial({ color: 0x9fd8ef, roughness: 0.15, metalness: 0.3 }),
  tyre: new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.95 }),
  hub: new THREE.MeshStandardMaterial({ color: 0xd8d8d8, roughness: 0.4, metalness: 0.6 }),
  arrow: new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0 }),
  arrowRed: new THREE.MeshBasicMaterial({ color: RED, transparent: true, opacity: 0 }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- ground + river
// Banks: two big green slabs left/right of the river (river runs along Z).
const bankL = box(26, 1.0, 60, MAT.grass); bankL.position.set(-18, -0.5, 0); world.add(bankL);
const bankR = box(26, 1.0, 60, MAT.grass2); bankR.position.set(18, -0.5, 0); world.add(bankR);
// Riverbed + water strip between the banks (x in [-5, 5]).
const bed = box(10.4, 0.6, 60, MAT.riverbed); bed.position.set(0, -0.9, 0); world.add(bed);
const water = new THREE.Mesh(new THREE.PlaneGeometry(10, 60), MAT.water);
water.rotation.x = -Math.PI / 2; water.position.set(0, 0.12, 0); water.receiveShadow = true;
world.add(water);
// Flow streaks on the water (white dashes drifting along +Z).
const streaks = [];
for (let i = 0; i < 9; i++) {
  const s = new THREE.Mesh(new THREE.BoxGeometry(0.28 + rng() * 0.5, 0.05, 1.6 + rng() * 2.2),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }));
  s.position.set(-4 + rng() * 8, 0.18, -28 + rng() * 56);
  s.userData.speed = 2.2 + rng() * 1.6;
  s.userData.z0 = s.position.z;
  world.add(s); streaks.push(s);
}
// Approach roads on the banks (flat strips the truck drives on).
const roadL = box(12, 0.12, 3.6, MAT.asphalt); roadL.position.set(-11, 0.06, 0); world.add(roadL);
const roadR = box(12, 0.12, 3.6, MAT.asphalt); roadR.position.set(11, 0.06, 0); world.add(roadR);
// Trees + bushes + grass tufts on the banks (deterministic placement).
// NOTE: nothing tall may sit near the camera sightline (world x in -4..14,
// z > 4) — a tree there blocks the bridge in every shot.
const treeSpots = [[-9, -8], [-12, 7], [-20, -3], [9, -9], [-24, -10], [21, -6], [-22, 10], [-26, -14]];
for (const [x, z] of treeSpots) {
  const g = new THREE.Group();
  const trunk = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.6, 7), MAT.trunk));
  trunk.position.y = 0.8; g.add(trunk);
  const c1 = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.6, 8), rng() > 0.5 ? MAT.leaf : MAT.leaf2));
  c1.position.y = 2.6; g.add(c1);
  const c2 = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 8), MAT.leaf2));
  c2.position.y = 4.0; g.add(c2);
  g.position.set(x, 0, z); world.add(g);
}
for (let i = 0; i < 10; i++) {
  const b = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.5 + rng() * 0.5, 8, 6), rng() > 0.5 ? MAT.leaf : MAT.leaf2));
  const side = rng() > 0.5 ? 1 : -1;
  b.position.set(side * (7.5 + rng() * 12), 0.35, -16 + rng() * 20); // z <= 4: stays out of the near-camera centre
  b.scale.y = 0.7; world.add(b);
}
for (let i = 0; i < 16; i++) {
  const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 5), MAT.leaf2);
  const side = rng() > 0.5 ? 1 : -1;
  tuft.position.set(side * (6 + rng() * 10), 0.35, -14 + rng() * 20);
  world.add(tuft);
}
// Clouds: soft white blobs drifting slowly.
const clouds = [];
for (let i = 0; i < 3; i++) {
  const g = new THREE.Group();
  for (let j = 0; j < 3; j++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(1.6 + rng(), 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }));
    s.position.set(j * 2.0 - 2, rng() * 0.5, 0); s.scale.y = 0.55; g.add(s);
  }
  g.position.set(-14 + i * 13, 15 + rng() * 3, -14 - i * 4);
  g.userData.vx = 0.25 + rng() * 0.2;
  g.userData.x0 = g.position.x;
  scene.add(g); clouds.push(g);
}

// ---------------------------------------------------------------- bridge deck (segmented so it can bend)
const DECK_Y = 2.2, NSEG = 28, SEG_W = 3.4;
const beamGeo = new THREE.BoxGeometry(1, 0.55, SEG_W);
const asphaltGeo = new THREE.BoxGeometry(1, 0.1, 3.0);
const railGeo = new THREE.BoxGeometry(1, 0.5, 0.12);
const beamSegs = [], asphaltSegs = [], railSegsL = [], railSegsR = [], dashSegs = [];
const beamBase = new THREE.Color(0xd9d4c8), beamStress = new THREE.Color(0xe2603f);
for (let i = 0; i < NSEG; i++) {
  const m = new THREE.MeshStandardMaterial({ color: 0xd9d4c8, roughness: 0.85 });
  const b = shadowed(new THREE.Mesh(beamGeo, m)); world.add(b); beamSegs.push(b);
  const a = shadowed(new THREE.Mesh(asphaltGeo, MAT.asphalt)); world.add(a); asphaltSegs.push(a);
  const rl = shadowed(new THREE.Mesh(railGeo, MAT.rail)); world.add(rl); railSegsL.push(rl);
  const rr = shadowed(new THREE.Mesh(railGeo, MAT.rail)); world.add(rr); railSegsR.push(rr);
  // White centre-line dash on every other segment, so the deck reads as a road.
  const d = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.18), MAT.lineWhite);
  world.add(d); dashSegs.push(d);
}
// Abutments (end supports) + bearings — they slide outward as the span grows.
function makeAbutment() {
  // Stack tops out exactly at the beam underside (DECK_Y - 0.28 - 0.275
  // = 1.645), so no part pokes above the deck: the earlier bearing box
  // stuck out as a black slab past the beam end.
  const g = new THREE.Group();
  const body = box(1.4, 1.65, 4.2, MAT.concreteDark); body.position.y = 0.825; g.add(body);
  const cap = box(1.8, 0.18, 4.4, MAT.concrete); cap.position.y = 1.56; g.add(cap);
  world.add(g); return g;
}
const abutL = makeAbutment(), abutR = makeAbutment();

// ---------------------------------------------------------------- pier + riprap
const pier = new THREE.Group(); world.add(pier);
const pierCol = box(1.9, 3.6, 3.8, MAT.concrete); pierCol.position.y = 0.6; pier.add(pierCol);
const pierCap = box(2.5, 0.35, 4.2, MAT.concreteDark); pierCap.position.y = 2.25; pier.add(pierCap);
const stain = box(2.0, 0.55, 3.9, MAT.pierStain); stain.position.y = 0.15; pier.add(stain);
const rocks = [];
const rockGeo = new THREE.DodecahedronGeometry(1, 0);
for (let i = 0; i < 22; i++) {
  const r = shadowed(new THREE.Mesh(rockGeo, rng() > 0.5 ? MAT.rock : MAT.rock2));
  const a = rng() * Math.PI * 2, d = 1.6 + rng() * 1.7;
  r.position.set(Math.cos(a) * d * 0.9, -0.15 + rng() * 0.35, Math.sin(a) * d * 1.5);
  r.scale.setScalar(0.35 + rng() * 0.45);
  r.userData.base = r.scale.x;
  r.rotation.set(rng() * 3, rng() * 3, rng() * 3);
  world.add(r); rocks.push(r);
}

// ---------------------------------------------------------------- truck (low-poly, detailed)
const truck = new THREE.Group(); world.add(truck);
{
  const chassis = box(3.4, 0.3, 1.9, new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.7 }));
  chassis.position.y = 0.75; truck.add(chassis);
  const cargo = box(2.0, 1.5, 1.9, MAT.truckBox); cargo.position.set(-0.6, 1.65, 0); truck.add(cargo);
  const stripe = box(2.02, 0.3, 1.92, new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.6 }));
  stripe.position.set(-0.6, 1.35, 0); truck.add(stripe);
  const cab = box(1.25, 1.35, 1.9, MAT.truckCab); cab.position.set(1.05, 1.58, 0); truck.add(cab);
  const glass = box(0.5, 0.6, 1.7, MAT.truckGlass); glass.position.set(1.45, 1.85, 0); truck.add(glass);
  const bumper = box(0.25, 0.35, 1.9, new THREE.MeshStandardMaterial({ color: 0xdddddd, roughness: 0.4, metalness: 0.5 }));
  bumper.position.set(1.75, 0.7, 0); truck.add(bumper);
  const lightM = new THREE.MeshBasicMaterial({ color: 0xffe9a3 });
  for (const z of [-0.6, 0.6]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.22, 0.3), lightM); l.position.set(1.88, 0.95, z); truck.add(l); }
}
const wheels = [];
{
  const wg = new THREE.CylinderGeometry(0.42, 0.42, 0.3, 18);
  const hg = new THREE.CylinderGeometry(0.2, 0.2, 0.32, 12);
  for (const [x, z] of [[1.35, -0.95], [1.35, 0.95], [-0.15, -0.95], [-0.15, 0.95], [-1.35, -0.95], [-1.35, 0.95]]) {
    const w = new THREE.Group();
    const tyre = shadowed(new THREE.Mesh(wg, MAT.tyre)); w.add(tyre);
    const hub = new THREE.Mesh(hg, MAT.hub); w.add(hub);
    w.rotation.x = Math.PI / 2; // cylinder axis -> Z (across the truck)
    w.position.set(x, 0.42, z); truck.add(w); wheels.push(tyre); // spin the tyre on its own axis
  }
}

// ---------------------------------------------------------------- load arrows
function makeArrow(mat, r = 0.22, len = 1.1) {
  const m = mat.clone(); // each arrow needs its own material for its own opacity
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), m); shaft.position.y = 0; g.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.4, 0.7, 12), m); head.rotation.x = Math.PI; head.position.y = -len / 2 - 0.35; g.add(head);
  g.userData.mat = m;
  return g;
}
const sagArrow = makeArrow(MAT.arrowRed, 0.26, 1.2); world.add(sagArrow);
const loadArrows = [];
for (let i = 0; i < 3; i++) {
  const a = makeArrow(MAT.arrow, 0.2, 0.9);
  a.position.set(0, 3.9 - i * 1.15, 2.05); // on the pier's front face
  world.add(a); loadArrows.push(a);
}
const topArrow = makeArrow(MAT.arrow, 0.24, 1.0);
topArrow.position.set(0, 4.1, 0); world.add(topArrow); // just above the deck at the pier

// ---------------------------------------------------------------- timeline
// Span half-length: 6 (short) -> 13 (long) between t=3.0-3.6.
// Sag: 0 -> peaks 1.15 while the truck is mid-span (t~4.9) -> ~0 by t=6.
// Pier: rises 6.0-7.0. Truck crossings: A 0-3.0, B 3.5-6.0, C 7.0-10.0.
function spanHalf(t) { return lerp(6, 11.5, eio(seg(t, 3.0, 3.6))); }
function sagAt(t) {
  const truckMid = ss(seg(t, 3.6, 4.9)) * (1 - ss(seg(t, 4.9, 6.0)));
  return 1.15 * truckMid;
}
function pierAt(t) { return eio(seg(t, 6.0, 7.0)); }
function truckX(t) {
  if (t < 3.0) return lerp(-10.5, 10.5, ss(seg(t, 0.0, 3.0)));
  if (t < 3.5) return 10.5 + (t - 3.0) * 12; // drives off right
  if (t < 6.0) return lerp(-16.5, 16.5, ss(seg(t, 3.5, 6.0)));
  if (t < 7.0) return 16.5 + (t - 6.0) * 8; // off right again
  return lerp(-16.5, 16.5, ss(seg(t, 7.0, 10.0)));
}
const CAM_KEYS = [
  { t: 0, pos: [2.5, 6.8, 27], tgt: [0, 1.6, 0] },
  { t: 3, pos: [1.0, 7.2, 30], tgt: [0, 1.6, 0] },
  { t: 5, pos: [-3.5, 8.0, 40], tgt: [0, 1.2, 0] },
  { t: 7, pos: [1.5, 7.4, 33], tgt: [0, 1.5, 0] },
  { t: 10, pos: [4.0, 7.0, 31], tgt: [0, 1.5, 0] },
];
function camAt(t) {
  let i = 0;
  while (i < CAM_KEYS.length - 2 && t > CAM_KEYS[i + 1].t) i++;
  const a = CAM_KEYS[i], b = CAM_KEYS[i + 1], u = ss(seg(t, a.t, b.t));
  return {
    pos: [lerp(a.pos[0], b.pos[0], u), lerp(a.pos[1], b.pos[1], u), lerp(a.pos[2], b.pos[2], u)],
    tgt: [lerp(a.tgt[0], b.tgt[0], u), lerp(a.tgt[1], b.tgt[1], u), lerp(a.tgt[2], b.tgt[2], u)],
  };
}

// ---------------------------------------------------------------- 2D marks
const marks = document.getElementById('marks');
marks.width = W; marks.height = H;
const ctx = marks.getContext('2d');
function pill(text, sub, x, y, accent) {
  ctx.font = '700 40px Inter, system-ui, sans-serif';
  const w1 = ctx.measureText(text).width;
  ctx.font = '400 30px Inter, system-ui, sans-serif';
  const w2 = sub ? ctx.measureText(sub).width : 0;
  const w = Math.max(w1, w2) + 56, h = sub ? 116 : 78;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 20); ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath(); ctx.roundRect(x, y, 12, h, 6); ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = '700 40px Inter, system-ui, sans-serif';
  ctx.fillText(text, x + 30, y + 50);
  if (sub) { ctx.fillStyle = INK_SOFT; ctx.font = '400 30px Inter, system-ui, sans-serif'; ctx.fillText(sub, x + 30, y + 94); }
  return w;
}
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  // Title (top, always).
  ctx.textAlign = 'center';
  ctx.font = '700 30px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('H O W   B R I D G E S   W O R K', W / 2, 92);
  ctx.textAlign = 'left';
  // Beat label (top-left, under the title).
  const p1 = eio(seg(t, 0.3, 0.8)) * (1 - seg(t, 2.7, 3.2));
  const p2 = eio(seg(t, 3.4, 3.9)) * (1 - seg(t, 5.7, 6.2));
  const p3 = eio(seg(t, 6.4, 6.9)) * (1 - seg(t, 9.4, 10.0));
  ctx.globalAlpha = Math.max(p1, p2, p3);
  if (p1 > 0.01) pill('SHORT BEAM', 'It holds!', 64, 150, TEAL);
  else if (p2 > 0.01) pill('LONG BEAM', 'The middle sags!', 64, 150, RED);
  else if (p3 > 0.01) pill('PIER', 'The weight finds the ground', 64, 150, ACCENT);
  ctx.globalAlpha = 1;
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const L = spanHalf(t), sag = sagAt(t), pierP = pierAt(t), tx = truckX(t);
  // Beam segments follow the sag curve: y = DECK_Y - sag*(1-(x/L)^2).
  for (let i = 0; i < NSEG; i++) {
    const x = -L + (2 * L * (i + 0.5)) / NSEG;
    const shape = 1 - (x / L) * (x / L);
    const y = DECK_Y - sag * shape;
    const slope = (2 * sag * x) / (L * L); // dy/dx (negative on the right)
    const ang = Math.atan(slope);
    const segLen = (2 * L) / NSEG;
    beamSegs[i].position.set(x, y - 0.28, 0);
    beamSegs[i].rotation.z = ang;
    beamSegs[i].scale.x = segLen / 1.0;
    beamSegs[i].material.color.copy(beamBase).lerp(beamStress, clamp(sag * shape * 0.9, 0, 0.85));
    asphaltSegs[i].position.set(x, y + 0.05, 0);
    asphaltSegs[i].rotation.z = ang;
    asphaltSegs[i].scale.x = segLen / 1.0;
    railSegsL[i].position.set(x, y + 0.32, 1.62);
    railSegsL[i].rotation.z = ang;
    railSegsL[i].scale.x = segLen / 1.0;
    railSegsR[i].position.set(x, y + 0.32, -1.62);
    railSegsR[i].rotation.z = ang;
    railSegsR[i].scale.x = segLen / 1.0;
    dashSegs[i].position.set(x, y + 0.11, 0);
    dashSegs[i].rotation.z = ang;
    dashSegs[i].visible = i % 2 === 0;
  }
  // Abutments sit under the beam ends and slide out with the span.
  abutL.position.x = -L; abutR.position.x = L;
  // Pier rises out of the river (6-7 s); rocks scale in with it.
  pier.position.y = lerp(-3.4, 0, pierP);
  pier.visible = pierP > 0.01;
  for (const r of rocks) {
    r.scale.setScalar(Math.max(0.001, r.userData.base * pierP));
    r.visible = pierP > 0.01;
  }
  // Truck rides the deck curve at its x (clamped to the beam while on it).
  const onBeam = Math.abs(tx) <= L + 2;
  const shapeT = onBeam ? Math.max(0, 1 - Math.pow(clamp(tx / L, -1, 1), 2)) : 0;
  const slopeT = onBeam ? (2 * sag * tx) / (L * L) : 0;
  truck.position.set(tx, (onBeam ? DECK_Y - sag * shapeT : 0.12) + 0.05, 0);
  truck.rotation.z = Math.atan(slopeT);
  truck.visible = tx > -20 && tx < 22;
  for (const w of wheels) w.rotation.y = tx * 1.4;
  // Sag arrow: red, above the truck, only while the beam bends.
  const sagVis = clamp(sag / 1.15, 0, 1);
  sagArrow.userData.mat.opacity = 0.95 * sagVis;
  sagArrow.position.set(tx, DECK_Y + 2.6 - sag * shapeT, 0);
  sagArrow.scale.setScalar(1.3 + 0.12 * Math.sin(t * 6));
  sagArrow.visible = sagVis > 0.03;
  // Load arrows: pulse down the pier front once it stands (7-10 s).
  const loadVis = eio(seg(t, 7.0, 7.6)) * (1 - seg(t, 9.5, 10.0));
  loadArrows.forEach((a, i) => {
    const ph = ((t * 1.4 + i * 0.33) % 1);
    a.userData.mat.opacity = 0.9 * loadVis * (1 - ph * 0.6);
    a.position.y = 4.6 - i * 1.15 - ph * 0.45;
    a.visible = loadVis > 0.02;
  });
  topArrow.userData.mat.opacity = 0.9 * loadVis;
  topArrow.position.y = 4.1 + 0.15 * Math.sin(t * 3);
  topArrow.visible = loadVis > 0.02;
  // River streaks drift; clouds drift. (Pure functions of t, so every
  // shard renders identical frames.)
  for (const s of streaks) {
    s.position.z = ((s.userData.z0 + s.userData.speed * t + 30) % 60) - 30;
  }
  for (const c of clouds) { c.position.x = ((c.userData.x0 + c.userData.vx * t + 26) % 52) - 26; }
  // Camera: smooth dolly along the keys.
  const c = camAt(t);
  camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
  camera.lookAt(c.tgt[0], c.tgt[1], c.tgt[2]);
  camera.updateProjectionMatrix();

  renderer.render(scene, camera);
  drawMarks(t);
}

window.render = render;
window.renderAt = render;
window.DURATION = DUR;
window.TEXTS = () => [];
window.EV = [];

// First frame, then signal ready.
render(0);
window.READY = true;
