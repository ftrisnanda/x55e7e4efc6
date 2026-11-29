// "How Do You Drive a 50-Ton Steel Pile Into the Ground?" — 60 s film
// (Three.js / Lemo format, original code). Construction site: a building
// wobbles on soft ground -> pile-driver rig rolls in -> hammer slams the
// pile down blow by blow -> soil friction grips it -> a forest of piles
// holds the building safe. Units are metres-ish. X = across, Y = up,
// Z = toward camera. Deterministic: render(t) only.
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
const ACCENT = '#ff7a2f', TEAL = '#1f8a70', BLUE = '#2f7fc1', GREEN = '#2e9e4f';
const DUR = 60;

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
const camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 300);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;

const world = new THREE.Group();
scene.add(world);

// ---------------------------------------------------------------- lights
const sun = new THREE.DirectionalLight(0xfff1d6, 2.4);
sun.position.set(10, 18, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -16; sun.shadow.camera.right = 16;
sun.shadow.camera.top = 26; sun.shadow.camera.bottom = -12;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 70;
sun.shadow.bias = -0.0004;
scene.add(sun);
const sky = new THREE.HemisphereLight(0xbfe3ff, 0x8a9a6a, 0.9);
scene.add(sky);
const fill = new THREE.DirectionalLight(0xcfe4ff, 0.7);
fill.position.set(-8, 6, 12);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  grass: new THREE.MeshStandardMaterial({ color: 0x5da24a, roughness: 0.95 }),
  topsoil: new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 1 }),
  sand: new THREE.MeshStandardMaterial({ color: 0xc9a06a, roughness: 1 }),
  clay: new THREE.MeshStandardMaterial({ color: 0xa0663f, roughness: 1 }),
  deep: new THREE.MeshStandardMaterial({ color: 0x5a3d28, roughness: 1 }),
  slot: new THREE.MeshStandardMaterial({ color: 0x4a3220, roughness: 1 }),
  rock: new THREE.MeshStandardMaterial({ color: 0x8a7a68, roughness: 1 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa4ab, roughness: 0.35, metalness: 0.7 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.5, metalness: 0.5 }),
  pile: new THREE.MeshStandardMaterial({ color: 0x7d8a94, roughness: 0.4, metalness: 0.75 }),
  pileTip: new THREE.MeshStandardMaterial({ color: 0x3c4147, roughness: 0.5, metalness: 0.6 }),
  rigYellow: new THREE.MeshStandardMaterial({ color: 0xf2b705, roughness: 0.5, metalness: 0.25 }),
  rigYellowDark: new THREE.MeshStandardMaterial({ color: 0xc78f04, roughness: 0.55, metalness: 0.25 }),
  hammer: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.45, metalness: 0.35 }),
  hammerTop: new THREE.MeshStandardMaterial({ color: 0xffd23e, roughness: 0.45, metalness: 0.3 }),
  track: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.6, metalness: 0.4 }),
  cabGlass: new THREE.MeshStandardMaterial({ color: 0xbfe3f2, roughness: 0.15, metalness: 0.2 }),
  cream: new THREE.MeshStandardMaterial({ color: 0xf2e3c6, roughness: 0.9 }),
  roofRed: new THREE.MeshStandardMaterial({ color: 0xb8542f, roughness: 0.85 }),
  winBlue: new THREE.MeshStandardMaterial({ color: 0x9fd4ff, roughness: 0.2, metalness: 0.1 }),
  door: new THREE.MeshStandardMaterial({ color: 0x7a4a21, roughness: 0.9 }),
  crack: new THREE.MeshStandardMaterial({ color: 0x2e1d10, roughness: 1 }),
  skyline: new THREE.MeshStandardMaterial({ color: 0x8fa8bf, roughness: 0.9 }),
  skyline2: new THREE.MeshStandardMaterial({ color: 0xa8bccb, roughness: 0.9 }),
  cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
  sunDisc: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x7a4a21, roughness: 1 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  cone: new THREE.MeshStandardMaterial({ color: 0xff6b2c, roughness: 0.7 }),
  coneWhite: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }),
  dust: new THREE.MeshBasicMaterial({ color: 0xd9b98a, transparent: true, opacity: 0, depthWrite: false }),
  ring: new THREE.MeshBasicMaterial({ color: 0xffd23e, transparent: true, opacity: 0, depthWrite: false }),
  arrow: new THREE.MeshStandardMaterial({ color: 0xff7a2f, roughness: 0.5 }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- backdrop: sun, clouds, skyline
{
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), MAT.sunDisc);
  sunDisc.position.set(-6.2, 14.6, -3.5); world.add(sunDisc);
  const skylineData = [[-7.4, 4.2], [-5.9, 6.0], [-4.4, 3.4], [4.6, 3.8], [6.0, 5.6], [7.4, 4.0]];
  for (const [x, h] of skylineData) {
    const b = box(1.5, h, 0.8, (Math.abs(x) > 5.5) ? MAT.skyline2 : MAT.skyline);
    b.position.set(x, h / 2, -2.8); world.add(b);
  }
}
const clouds = [];
for (const [x, y, s] of [[-4.5, 15.5, 1.4], [3.5, 16.2, 1.1], [0.5, 13.8, 0.9]]) {
  const g = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.7 - Math.abs(i - 1) * 0.18, 12, 8), MAT.cloud);
    c.position.set((i - 1) * 0.8, (i % 2) * 0.15, 0);
    c.scale.y = 0.55; g.add(c);
  }
  g.position.set(x, y, -3); g.scale.setScalar(s);
  world.add(g); clouds.push({ g, x0: x });
}

// ---------------------------------------------------------------- ground + soil cross-section (gap at x -0.75..0.75 for the pile)
const SOIL_LAYERS = [
  { y0: -1, y1: 0, mat: MAT.topsoil },
  { y0: -3.5, y1: -1, mat: MAT.sand },
  { y0: -6, y1: -3.5, mat: MAT.clay },
  { y0: -8, y1: -6, mat: MAT.deep },
];
for (const L of SOIL_LAYERS) {
  const h = L.y1 - L.y0, cy = (L.y0 + L.y1) / 2;
  for (const sx of [-1, 1]) {
    const b = box(7.25, h, 1.4, L.mat);
    b.position.set(sx * 4.375, cy, -0.3);
    world.add(b);
  }
}
// Dark slot behind the pile gap so it never shows the sky through.
{
  const slot = box(1.3, 8, 0.5, MAT.slot);
  slot.position.set(0, -4, 0.0);
  world.add(slot);
}
// Grass strips on top.
for (const sx of [-1, 1]) {
  const g = box(7.25, 0.18, 1.6, MAT.grass);
  g.position.set(sx * 4.375, 0.09, -0.2);
  world.add(g);
}
// Pebbles on the soil face for texture.
for (let i = 0; i < 14; i++) {
  const r = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.12 + rng() * 0.14, 8, 6), MAT.rock));
  const side = rng() > 0.5 ? 1 : -1;
  r.position.set(side * (1.2 + rng() * 6.2), -0.6 - rng() * 6.8, 0.42);
  r.scale.z = 0.4;
  world.add(r);
}
// Grass tufts.
for (const [x, z] of [[-6.5, 0.3], [-3.4, 0.4], [3.2, 0.4], [6.6, 0.3]]) {
  const tuft = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 6), MAT.grass));
  tuft.position.set(x, 0.5, z); world.add(tuft);
}
// Trees at the edges.
for (const sx of [-1, 1]) {
  const tree = new THREE.Group();
  const trunk = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.4, 8), MAT.trunk));
  trunk.position.y = 0.7; tree.add(trunk);
  for (const [dx, dy, r] of [[0, 2.0, 0.9], [-0.45, 1.5, 0.6], [0.45, 1.55, 0.62]]) {
    const leaf = shadowed(new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), MAT.leaf));
    leaf.position.set(dx, dy, 0); tree.add(leaf);
  }
  tree.position.set(sx * 7.0, 0, -0.6);
  world.add(tree);
}
// Traffic cones near the site.
for (const [x, z] of [[-4.6, 0.9], [5.4, 0.9]]) {
  const cone = new THREE.Group();
  const body = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.85, 12), MAT.cone));
  body.position.y = 0.55; cone.add(body);
  const band = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.26, 0.18, 12), MAT.coneWhite));
  band.position.y = 0.55; cone.add(band);
  const base = box(0.7, 0.1, 0.7, MAT.cone);
  base.position.y = 0.05; cone.add(base);
  cone.position.set(x, 0.15, z);
  world.add(cone);
}

// ---------------------------------------------------------------- the pile (own group, grows into place 11-12.5 s)
const PILE_LEN = 9.0;
const BLOWS = [
  { t: 21, d: 0.6 }, { t: 23, d: 0.6 }, { t: 25, d: 0.6 }, { t: 27, d: 0.6 }, { t: 29, d: 0.6 },
  { t: 31, d: 0.5 }, { t: 33, d: 0.5 }, { t: 35, d: 0.5 }, { t: 37, d: 0.5 }, { t: 39, d: 0.5 },
  { t: 41, d: 0.5 }, { t: 43, d: 0.5 },
];
function pileTop(t) {
  let top = 9.0;
  for (const b of BLOWS) top -= b.d * ss(seg(t, b.t, b.t + 0.18));
  return top;
}
const pileGroup = new THREE.Group();
pileGroup.position.z = 0.55; // same plane as the hammer; in front of the slot
world.add(pileGroup);
{
  const shaft = box(1.1, PILE_LEN - 0.8, 0.5, MAT.pile);
  shaft.position.y = (PILE_LEN - 0.8) / 2 + 0.8;
  pileGroup.add(shaft);
  const tip = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.8, 4), MAT.pileTip));
  tip.rotation.y = Math.PI / 4; tip.rotation.x = Math.PI;
  tip.scale.z = 0.5; tip.position.y = 0.4;
  pileGroup.add(tip);
  // Steel bands around the pile.
  for (const y of [2.2, 5.0, 7.6]) {
    const band = box(1.16, 0.18, 0.54, MAT.steelDark);
    band.position.y = y; pileGroup.add(band);
  }
}

// ---------------------------------------------------------------- the rig (slides in 10-12 s, slides away 50-53 s)
const rigGroup = new THREE.Group();
world.add(rigGroup);
{
  // Crawler tracks.
  for (const sx of [-1, 1]) {
    const tr = box(2.6, 1.0, 1.7, MAT.track);
    tr.position.set(sx * 1.9, 0.65, 0.1);
    rigGroup.add(tr);
    for (let i = 0; i < 3; i++) {
      const wheel = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.1, 12), MAT.steelDark));
      wheel.rotation.x = Math.PI / 2;
      wheel.position.set(sx * 1.9 - 0.8 + i * 0.8, 0.65, 1.0);
      rigGroup.add(wheel);
    }
  }
  // Base frame + cab.
  const base = box(6.6, 0.5, 1.6, MAT.rigYellowDark);
  base.position.set(0, 1.4, 0.1); rigGroup.add(base);
  const cab = box(2.3, 2.2, 1.8, MAT.rigYellow);
  cab.position.set(3.4, 2.75, 0.1); rigGroup.add(cab);
  const cabWin = box(1.7, 1.0, 0.1, MAT.cabGlass);
  cabWin.position.set(3.4, 3.0, 1.05); rigGroup.add(cabWin);
  const cabRoof = box(2.5, 0.25, 2.0, MAT.rigYellowDark);
  cabRoof.position.set(3.4, 3.95, 0.1); rigGroup.add(cabRoof);
  // Leaders: two tall rails + cross braces.
  for (const sx of [-1, 1]) {
    const rail = box(0.35, 13.5, 0.35, MAT.steel);
    rail.position.set(sx * 1.35, 1.65 + 6.75, 0.55);
    rigGroup.add(rail);
  }
  for (const y of [3.2, 6.2, 9.2, 12.2]) {
    const brace = box(3.05, 0.28, 0.28, MAT.steelDark);
    brace.position.set(0, y, 0.35); rigGroup.add(brace); // behind the pile face
  }
  // Diagonal brace.
  const diag = box(0.24, 4.4, 0.24, MAT.steelDark);
  diag.position.set(0, 4.7, 0.35); diag.rotation.z = 0.5; rigGroup.add(diag);
  // Top pulley block + sheave.
  const topBlock = box(2.2, 0.9, 0.9, MAT.rigYellowDark);
  topBlock.position.set(0, 14.15, 0.55); rigGroup.add(topBlock);
  const sheave = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.3, 16), MAT.steelDark));
  sheave.rotation.x = Math.PI / 2; sheave.position.set(0, 13.6, 0.55); rigGroup.add(sheave);
}
// Hammer (child of the rig) + its cable.
const hammer = new THREE.Group();
rigGroup.add(hammer);
{
  const block = box(2.0, 1.7, 1.2, MAT.hammer);
  hammer.add(block);
  const cap = box(2.1, 0.35, 1.25, MAT.hammerTop);
  cap.position.y = 0.85; hammer.add(cap);
  const face = box(1.7, 0.25, 1.25, MAT.steelDark);
  face.position.y = -0.95; hammer.add(face);
}
const cable = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 1, 8), MAT.steelDark));
rigGroup.add(cable);

function hammerCenterY(t) {
  // Resting on the pile top, or mid-lift/drop around a blow.
  for (const b of BLOWS) {
    if (t >= b.t - 1.3 && t <= b.t) {
      let restBefore = 9.0;
      for (const b2 of BLOWS) if (b2.t < b.t) restBefore -= b2.d;
      const restAfter = restBefore - b.d;
      if (t < b.t - 0.3) return lerp(restBefore + 0.9, 12.3, ss(seg(t, b.t - 1.3, b.t - 0.3)));
      return lerp(12.3, restAfter + 0.9, ss(seg(t, b.t - 0.3, b.t)));
    }
  }
  return pileTop(t) + 0.9;
}

// ---------------------------------------------------------------- beat-1 demo building (wobbles + sinks, gone by 10.2 s)
const demoBuilding = new THREE.Group();
world.add(demoBuilding);
{
  const body = box(5.0, 6.0, 2.0, MAT.cream);
  body.position.y = 3.0; demoBuilding.add(body);
  const roof = shadowed(new THREE.Mesh(new THREE.ConeGeometry(3.6, 1.7, 4), MAT.roofRed));
  roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, 0.42);
  roof.position.y = 6.85; demoBuilding.add(roof);
  for (const [x, y] of [[-1.5, 4.6], [0, 4.6], [1.5, 4.6], [-1.5, 2.6], [0, 2.6], [1.5, 2.6]]) {
    const w = box(0.9, 1.1, 0.1, MAT.winBlue);
    w.position.set(x, y, 1.05); demoBuilding.add(w);
  }
  const door = box(1.1, 1.8, 0.12, MAT.door);
  door.position.set(0, 0.9, 1.05); demoBuilding.add(door);
}
const cracks = [];
for (const [x, rz] of [[-3.4, 0.5], [3.4, -0.4]]) {
  const c = box(1.7, 0.07, 0.35, MAT.crack);
  c.position.set(x, 0.22, 0.6); c.rotation.z = rz;
  world.add(c); cracks.push(c);
}

// ---------------------------------------------------------------- dust puffs + impact ring (one per blow)
const dustPuffs = [];
for (let i = 0; i < 12; i++) {
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.45 + (i % 3) * 0.15, 10, 8), MAT.dust.clone());
  p.userData = { blow: BLOWS[i % BLOWS.length], ground: i % 2 === 0, off: (rng() - 0.5) * 1.4 };
  world.add(p); dustPuffs.push(p);
}
const impactRing = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.09, 8, 24), MAT.ring.clone());
impactRing.rotation.x = Math.PI / 2;
world.add(impactRing);

// ---------------------------------------------------------------- grip arrows (beat 5, 43-50 s)
const gripArrows = [];
for (const sy of [-1.5, -3.0, -4.5]) {
  for (const sx of [-1, 1]) {
    const g = new THREE.Group();
    const shaft = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 8), MAT.arrow));
    shaft.rotation.z = Math.PI / 2; g.add(shaft);
    const head = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.55, 10), MAT.arrow));
    head.rotation.z = sx * Math.PI / 2; head.position.x = -sx * 0.55; g.add(head); // point IN at the pile
    g.position.set(sx * 1.9, sy, 0.55);
    world.add(g); gripArrows.push(g);
  }
}

// ---------------------------------------------------------------- beat-6 final building on a forest of piles
const finalGroup = new THREE.Group();
finalGroup.position.set(0, 2.5, 0.3);
world.add(finalGroup);
{
  for (const x of [-5.2, -2.6, 2.6, 5.2]) {
    const p = box(1.1, 9.0, 0.5, MAT.pile);
    p.position.set(x, -4.5, 0); finalGroup.add(p);
    const band = box(1.16, 0.18, 0.54, MAT.steelDark);
    band.position.set(x, -1.2, 0); finalGroup.add(band);
  }
  const body = box(11.5, 7.0, 2.2, MAT.cream);
  body.position.y = 3.5; finalGroup.add(body);
  const roof = box(12.0, 0.5, 2.6, MAT.roofRed);
  roof.position.y = 7.25; finalGroup.add(roof);
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 4; c++) {
      const w = box(1.3, 1.4, 0.1, MAT.winBlue);
      w.position.set(-4.2 + c * 2.8, 4.3 + r * 1.7, 1.15);
      finalGroup.add(w);
    }
  }
  const door = box(1.4, 2.2, 0.12, MAT.door);
  door.position.set(0, 1.1, 1.15); finalGroup.add(door);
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
const LABELS = [
  { t0: 0.3, t1: 10.2, text: 'A BUILDING NEEDS A FOOTING', sub: 'Soft ground cannot hold it!', accent: '#e5482f' },
  { t0: 10.4, t1: 20.2, text: 'THE PILE DRIVER ARRIVES', sub: 'A tall steel pile stands ready!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'THE HAMMER SLAMS DOWN', sub: 'Lift, drop, lift, drop!', accent: ACCENT },
  { t0: 30.4, t1: 40.2, text: 'EVERY BLOW DRIVES IT DEEPER', sub: 'Down through the soft soil!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'THE SOIL GRIPS IT TIGHT', sub: 'Friction holds the pile!', accent: '#e8590c' },
  { t0: 50.4, t1: 60, text: 'A FOREST OF PILES', sub: 'The building rests safe!', accent: GREEN },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('H O W  D O  Y O U  D R I V E  A  P I L E ?', W / 2, 92);
  ctx.textAlign = 'left';
  for (const L of LABELS) {
    const a = eio(seg(t, L.t0, L.t0 + 0.5)) * (1 - seg(t, L.t1 - 0.7, L.t1));
    if (a > 0.01) {
      ctx.globalAlpha = a;
      pill(L.text, L.sub, 64, 150, L.accent);
      ctx.globalAlpha = 1;
      break;
    }
  }
  // Green check at the safe finish (56-60 s), bottom right.
  const chk = eio(seg(t, 56, 56.8));
  if (chk > 0.01) {
    ctx.globalAlpha = chk;
    ctx.fillStyle = GREEN;
    ctx.beginPath(); ctx.arc(880, 1560, 64, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(851, 1562); ctx.lineTo(874, 1585); ctx.lineTo(912, 1536); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const top = pileTop(t);

  // Rig slides in (10-12 s) and away (50-53 s).
  const rigX = t < 10 ? 16 : t < 50 ? lerp(16, 0, ss(seg(t, 10, 12))) : lerp(0, 16, ss(seg(t, 50, 53)));
  rigGroup.position.x = rigX;
  rigGroup.visible = rigX < 15.5;

  // Pile grows into place (11-12.5 s), then sinks with the blows.
  const grow = ss(seg(t, 11, 12.5));
  pileGroup.scale.y = Math.max(0.001, grow);
  // Group origin is the pile tip; tip y = top - PILE_LEN, so the pile
  // grows upward from the ground, then sinks with the blows.
  pileGroup.position.y = top - PILE_LEN;
  pileGroup.visible = grow > 0.001;

  // Hammer + cable.
  const hy = hammerCenterY(t);
  hammer.position.set(0, hy, 0.55);
  const cableTop = 13.6, cableBot = hy + 0.85;
  const cableLen = Math.max(0.1, cableTop - cableBot);
  cable.scale.y = cableLen;
  cable.position.set(0, (cableTop + cableBot) / 2, 0.55);
  cable.visible = rigGroup.visible;

  // Beat-1 building: wobbles, sinks, then disappears as the rig arrives.
  const wob = ss(seg(t, 2, 4));
  demoBuilding.rotation.z = 0.05 * Math.sin(t * 1.4) * wob * (1 - ss(seg(t, 9, 10)));
  demoBuilding.position.y = -0.45 * ss(seg(t, 3, 8));
  demoBuilding.scale.setScalar(Math.max(0.001, 1 - ss(seg(t, 9.2, 10.2))));
  demoBuilding.visible = t < 10.3;
  cracks.forEach((c, i) => {
    const a = ss(seg(t, 3 + i * 0.5, 5 + i * 0.5)) * (1 - ss(seg(t, 9.2, 10.2)));
    c.scale.x = Math.max(0.001, a);
    c.visible = a > 0.01;
  });

  // Dust puffs + impact ring on each blow.
  dustPuffs.forEach(p => {
    const u = p.userData;
    const dt = t - u.blow.t;
    if (dt >= 0 && dt < 0.9) {
      p.material.opacity = 0.65 * (1 - dt / 0.9);
      const s = 0.6 + dt * 2.2;
      p.scale.setScalar(s);
      const py = u.ground ? 0.5 + dt * 0.8 : top + 0.4 + dt * 1.0;
      p.position.set(u.off, py, 0.9);
      p.visible = true;
    } else { p.visible = false; p.material.opacity = 0; }
  });
  let lastBlow = -10;
  for (const b of BLOWS) if (t >= b.t && t - b.t < 0.6) lastBlow = b.t;
  if (lastBlow > -10) {
    const dt = t - lastBlow;
    impactRing.material.opacity = 0.8 * (1 - dt / 0.6);
    impactRing.scale.setScalar(1 + dt * 3.5);
    impactRing.position.set(0, top + 0.1, 0.55);
    impactRing.visible = true;
  } else { impactRing.visible = false; }

  // Grip arrows press in during beat 5.
  const grip = ss(seg(t, 43, 44)) * (1 - ss(seg(t, 50, 51)));
  gripArrows.forEach((g, i) => {
    g.visible = grip > 0.03;
    const pulse = 0.75 + 0.25 * Math.sin(t * 3 + i * 1.3);
    const dir = Math.sign(g.position.x);
    g.position.x = dir * (1.9 - 0.25 * pulse * grip);
    g.scale.setScalar(Math.max(0.01, grip * pulse));
  });

  // Beat-6 final building grows onto the forest of piles.
  const fin = ss(seg(t, 50, 52));
  finalGroup.scale.setScalar(Math.max(0.001, fin));
  finalGroup.visible = fin > 0.001;

  // Clouds drift slowly.
  clouds.forEach((c, i) => {
    c.g.position.x = c.x0 + Math.sin(t * 0.05 + i * 2) * 0.8;
  });

  // Camera: fixed on the site, rig + pile + soil fully in frame.
  camera.position.set(0, 3.5, 31);
  camera.lookAt(0, 3.0, 0);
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
