// "How a Dishwasher Actually Cleans" — 60 s film (Three.js / Lemo format, original code).
// Cutaway dishwasher: dirty plates go in -> spray arms blast hot water ->
// detergent breaks grease apart -> heat + pressure + soap do the work ->
// rinse washes it away -> hot dry, sparkling plates. Units are metres-ish.
// X = across, Y = up, Z = toward camera. Deterministic: render(t) only.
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
sun.shadow.camera.top = 26; sun.shadow.camera.bottom = -4;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 70;
sun.shadow.bias = -0.0004;
scene.add(sun);
const sky = new THREE.HemisphereLight(0xbfe3ff, 0x8a9a6a, 0.9);
scene.add(sky);
const fill = new THREE.DirectionalLight(0xcfe4ff, 0.7);
fill.position.set(-8, 6, 12);
scene.add(fill);
const heatLight = new THREE.PointLight(0xff8c3a, 0, 20);
heatLight.position.set(0, 5, 4);
scene.add(heatLight);

// ---------------------------------------------------------------- materials
const MAT = {
  wall: new THREE.MeshStandardMaterial({ color: 0xf6ead6, roughness: 0.95 }),
  tile: new THREE.MeshStandardMaterial({ color: 0xd9e8e2, roughness: 0.9 }),
  counter: new THREE.MeshStandardMaterial({ color: 0xb98a56, roughness: 0.8 }),
  body: new THREE.MeshStandardMaterial({ color: 0x1f8a70, roughness: 0.5, metalness: 0.25 }),
  bodyDark: new THREE.MeshStandardMaterial({ color: 0x14604e, roughness: 0.55, metalness: 0.25 }),
  inner: new THREE.MeshStandardMaterial({ color: 0xbccbd6, roughness: 0.6, metalness: 0.35 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x9aa4ab, roughness: 0.35, metalness: 0.7 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.5, metalness: 0.5 }),
  plate: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 }),
  plateRim: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.4 }),
  bowl: new THREE.MeshStandardMaterial({ color: 0xffd23e, roughness: 0.5 }),
  mug: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.6 }),
  grease: new THREE.MeshStandardMaterial({ color: 0x7a4a21, roughness: 1 }),
  grease2: new THREE.MeshStandardMaterial({ color: 0x9c6b2f, roughness: 1 }),
  arm: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.4, metalness: 0.3 }),
  jet: new THREE.MeshBasicMaterial({ color: 0x4db2ff, transparent: true, opacity: 0, depthWrite: false }),
  drop: new THREE.MeshBasicMaterial({ color: 0x7cc4ff, transparent: true, opacity: 0 }),
  bubble: new THREE.MeshStandardMaterial({ color: 0x7fe0b2, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0 }),
  pod: new THREE.MeshStandardMaterial({ color: 0x2e9e4f, roughness: 0.4 }),
  podWrap: new THREE.MeshStandardMaterial({ color: 0xbfeef0, roughness: 0.2, transparent: true, opacity: 0.7 }),
  dirt: new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 1 }),
  drain: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.5, metalness: 0.5 }),
  pool: new THREE.MeshBasicMaterial({ color: 0x4db2ff, transparent: true, opacity: 0, depthWrite: false }),
  steam: new THREE.MeshBasicMaterial({ color: 0xdde7ee, transparent: true, opacity: 0, depthWrite: false }),
  spark: new THREE.MeshBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 0 }),
  heat: new THREE.MeshBasicMaterial({ color: 0xff8c3a, transparent: true, opacity: 0, depthWrite: false }),
  glass: new THREE.MeshStandardMaterial({ color: 0xbfe3f2, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.14 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  pot: new THREE.MeshStandardMaterial({ color: 0xc25a3a, roughness: 0.9 }),
  button: new THREE.MeshStandardMaterial({ color: 0xf8f4e8, roughness: 0.6 }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- kitchen dressing (static)
// Back wall + tile band + countertop.
{
  const back = new THREE.Mesh(new THREE.PlaneGeometry(24, 18), MAT.wall);
  back.position.set(0, 8, -2.4); back.receiveShadow = true; world.add(back);
  for (let i = 0; i < 4; i++) {
    const tile = box(24, 0.12, 0.06, MAT.tile);
    tile.position.set(0, 11.2 + i * 1.1, -2.35); world.add(tile);
  }
  const counter = box(24, 0.8, 7, MAT.counter);
  counter.position.set(0, -0.4, 0.6); world.add(counter);
  // Potted plant (right) + mug (left) on the counter.
  const plant = new THREE.Group();
  const pot = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.32, 0.6, 10), MAT.pot));
  pot.position.y = 0.3; plant.add(pot);
  for (let i = 0; i < 5; i++) {
    const leaf = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.26, 1.3, 6), MAT.leaf));
    leaf.position.set((rng() - 0.5) * 0.5, 1.1, (rng() - 0.5) * 0.5);
    leaf.rotation.z = (rng() - 0.5) * 0.7; plant.add(leaf);
  }
  plant.position.set(6.2, 0, 0.8); world.add(plant);
  const mug = new THREE.Group();
  const cup = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.36, 0.8, 14), MAT.mug));
  cup.position.y = 0.4; mug.add(cup);
  const handle = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.08, 8, 16), MAT.mug));
  handle.position.set(0.45, 0.4, 0); mug.add(handle);
  mug.position.set(-6.2, 0, 0.8); world.add(mug);
}

// ---------------------------------------------------------------- dishwasher body (cutaway, front open)
const DW = { x0: -4.2, x1: 4.2, y0: 0.3, y1: 10.6, zBack: -1.5, zFront: 1.5 };
{
  const back = box(8.7, 10.6, 0.3, MAT.inner);
  back.position.set(0, 5.45, DW.zBack); world.add(back);
  for (const sx of [-1, 1]) {
    const side = box(0.3, 10.6, 3.3, MAT.body);
    side.position.set(sx * 4.2, 5.45, 0); world.add(side);
    const sideIn = box(0.08, 10.2, 3.0, MAT.inner);
    sideIn.position.set(sx * 4.0, 5.45, 0); world.add(sideIn);
  }
  const top = box(8.7, 0.35, 3.3, MAT.body);
  top.position.set(0, 10.75, 0); world.add(top);
  const floor = box(8.4, 0.3, 3.0, MAT.inner);
  floor.position.set(0, 0.45, 0); world.add(floor);
  const kick = box(8.7, 0.5, 0.4, MAT.bodyDark);
  kick.position.set(0, 0.05, 1.45); world.add(kick);
  // Control strip at the top front + green run light.
  const strip = box(8.4, 0.7, 0.25, MAT.bodyDark);
  strip.position.set(0, 10.15, 1.45); world.add(strip);
  for (let i = 0; i < 3; i++) {
    const b = box(0.5, 0.3, 0.08, MAT.button);
    b.position.set(-2.4 + i * 0.9, 10.15, 1.6); world.add(b);
  }
}
const runLight = new THREE.Mesh(new THREE.CircleGeometry(0.22, 16),
  new THREE.MeshBasicMaterial({ color: 0x2e9e4f, transparent: true, opacity: 0.25 }));
runLight.position.set(2.6, 10.15, 1.6); world.add(runLight);
// Dispenser (soap pod holder) on the inside of the top.
const dispenser = new THREE.Group();
dispenser.position.set(2.6, 10.25, 0.6);
{
  const flap = box(1.1, 0.7, 0.12, MAT.steel);
  dispenser.add(flap);
}
world.add(dispenser);
// Drain at the bottom centre.
{
  const drain = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 0.12, 20), MAT.drain));
  drain.position.set(0, 0.65, 0); world.add(drain);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.5, 20),
    new THREE.MeshBasicMaterial({ color: 0x14161a }));
  hole.rotation.x = -Math.PI / 2; hole.position.set(0, 0.72, 0); world.add(hole);
}
const pool = new THREE.Mesh(new THREE.CircleGeometry(3.6, 28), MAT.pool);
pool.rotation.x = -Math.PI / 2; pool.position.set(0, 0.68, 0); world.add(pool);
const swirl = new THREE.Group();
swirl.position.set(0, 0.75, 0);
for (let i = 0; i < 3; i++) {
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.55 + i * 0.35, 0.07, 8, 16, Math.PI * 1.2),
    new THREE.MeshBasicMaterial({ color: 0x9fd4ff, transparent: true, opacity: 0 }));
  arc.rotation.x = -Math.PI / 2; arc.rotation.z = i * 1.1; swirl.add(arc);
}
world.add(swirl);

// ---------------------------------------------------------------- racks + plates
const greaseSpots = [];   // {mesh, melt0, melt1}
const sparkles = [];
function makePlate(r, x, y, z, tilt) {
  const g = new THREE.Group();
  const disc = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.12, 24), MAT.plate));
  disc.rotation.x = Math.PI / 2; g.add(disc);
  const rim = shadowed(new THREE.Mesh(new THREE.TorusGeometry(r * 0.85, 0.05, 8, 24), MAT.plateRim));
  const innerRing = shadowed(new THREE.Mesh(new THREE.TorusGeometry(r * 0.45, 0.035, 8, 24), MAT.plateRim));
  innerRing.position.z = 0.08; g.add(innerRing);
  rim.position.z = 0.08; g.add(rim);
  // Grease spots on the plate face (melt away during beats 3-4).
  for (let i = 0; i < 3; i++) {
    const s = new THREE.Mesh(new THREE.CircleGeometry(0.16 + rng() * 0.14, 10),
      i % 2 ? MAT.grease : MAT.grease2);
    const a = rng() * Math.PI * 2, rr = rng() * r * 0.55;
    s.position.set(Math.cos(a) * rr, Math.sin(a) * rr, 0.09);
    g.add(s);
    greaseSpots.push({ mesh: s, melt0: 22 + rng() * 4, melt1: 30 + rng() * 5 });
  }
  // Sparkle star (only at the end).
  const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.22), MAT.spark.clone());
  sp.position.set((rng() - 0.5) * r, (rng() - 0.5) * r, 0.35);
  g.add(sp); sparkles.push(sp);
  g.position.set(x, y, z);
  g.rotation.x = tilt;
  g.rotation.y = (rng() - 0.5) * 0.15;
  world.add(g);
  return g;
}
function makeRack(y) {
  const g = new THREE.Group();
  const tray = box(7.6, 0.12, 2.4, MAT.steel);
  tray.position.y = 0; g.add(tray);
  for (let i = 0; i < 6; i++) {
    const wire = box(0.07, 0.5, 0.07, MAT.steel);
    wire.position.set(-3.2 + i * 1.28, 0.3, 0.9); g.add(wire);
    const wire2 = box(0.07, 0.5, 0.07, MAT.steel);
    wire2.position.set(-3.2 + i * 1.28, 0.3, -0.9); g.add(wire2);
  }
  g.position.set(0, y, 0);
  world.add(g);
  return g;
}
makeRack(1.9); makeRack(5.6);
for (let i = 0; i < 5; i++) makePlate(0.95, -3.1 + i * 1.55, 3.1, 0, 0.12);
for (let i = 0; i < 5; i++) makePlate(0.78, -3.1 + i * 1.55, 6.7, 0, 0.12);
// Bowls + mugs on the upper rack ends.
for (const [x, mat] of [[-3.6, MAT.bowl], [3.6, MAT.bowl]]) {
  const bowl = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat));
  bowl.rotation.x = Math.PI; bowl.position.set(x, 6.2, 0.3); world.add(bowl);
}
for (const x of [-3.6, 3.6]) {
  const mug = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.34, 0.7, 14), MAT.mug));
  mug.position.set(x, 6.0, -0.6); world.add(mug);
}

// ---------------------------------------------------------------- spray arms (spin only while washing, t>=10)
function makeArm(y, dir) {
  const g = new THREE.Group();
  const bar = box(6.4, 0.18, 0.5, MAT.arm); g.add(bar);
  const hub = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.3, 14), MAT.steelDark));
  g.add(hub);
  for (const sx of [-1, 1]) {
    const tip = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.3, 10), MAT.steelDark));
    tip.position.set(sx * 3.2, 0, 0); g.add(tip);
  }
  g.position.set(0, y, 0);
  g.userData.dir = dir;
  world.add(g);
  return g;
}
const armLow = makeArm(1.35, 1);
const armMid = makeArm(5.05, -1);
const armTop = makeArm(9.5, 1);
// Jets + droplets: children of each arm so they sweep around with it.
const jets = [];
const drops = [];
function addJets(arm, dir) {
  for (const nx of [-2.4, -0.8, 0.8, 2.4]) {
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.6, 2.1, 12), MAT.jet.clone());
    cone.position.set(nx, dir * 1.15, 0);
    if (dir > 0) cone.rotation.z = Math.PI; // apex down at the nozzle, spray widens upward
    arm.add(cone); jets.push(cone);
    for (let i = 0; i < 5; i++) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.11, 8, 6), MAT.drop.clone());
      d.userData = { nx, ph: rng(), sp: 1.6 + rng() * 1.2, wob: rng() * 0.5 };
      arm.add(d); drops.push(d);
    }
  }
}
addJets(armLow, 1); addJets(armMid, 1); addJets(armTop, -1);

// ---------------------------------------------------------------- detergent pod (drops at 20.5, dissolves by 24)
const pod = new THREE.Group();
{
  const core = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.5, 6, 12), MAT.pod));
  pod.add(core);
  const wrap = new THREE.Mesh(new THREE.CapsuleGeometry(0.38, 0.55, 6, 12), MAT.podWrap);
  pod.add(wrap);
}
pod.position.set(2.6, 9.9, 0.7);
world.add(pod);

// ---------------------------------------------------------------- bubbles (rise while soap works, 20-40 s)
const bubbles = [];
for (let i = 0; i < 26; i++) {
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.16 + rng() * 0.18, 10, 8), MAT.bubble.clone());
  b.userData = { x: -3.4 + rng() * 6.8, y0: 1.2 + rng() * 7.5, ph: rng(), sp: 0.35 + rng() * 0.5 };
  world.add(b); bubbles.push(b);
}
// ---------------------------------------------------------------- heat waves (orange, 30-40 s)
const heatWaves = [];
for (let i = 0; i < 4; i++) {
  const w = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 2.6), MAT.heat.clone());
  w.position.set(-2.4 + i * 1.6, 5.2, 1.0);
  world.add(w); heatWaves.push(w);
}
const heatGlow = new THREE.Mesh(new THREE.CircleGeometry(4.2, 28),
  new THREE.MeshBasicMaterial({ color: 0xff8c3a, transparent: true, opacity: 0, depthWrite: false }));
heatGlow.position.set(0, 5, -1.2); world.add(heatGlow);
// ---------------------------------------------------------------- rinse dirt (falls to the drain, 42-48 s)
const dirtBits = [];
for (let i = 0; i < 14; i++) {
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), MAT.dirt);
  d.userData = { x: -3 + rng() * 6, y0: 2.5 + rng() * 4.5, ph: rng() };
  world.add(d); dirtBits.push(d);
}
// ---------------------------------------------------------------- steam (50-60 s)
const steamPuffs = [];
for (let i = 0; i < 12; i++) {
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.7 + rng() * 0.5, 10, 8), MAT.steam.clone());
  s.userData = { x: -3.5 + rng() * 7, ph: rng(), sp: 0.7 + rng() * 0.6 };
  world.add(s); steamPuffs.push(s);
}
// ---------------------------------------------------------------- glass front panel (slides in at 10 s, out at 50 s)
const glassPanel = new THREE.Group();
{
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(8.4, 10.3), MAT.glass);
  glassPanel.add(pane);
  const handle = box(3.0, 0.22, 0.12, MAT.steelDark);
  handle.position.set(0, 4.5, 0.1); glassPanel.add(handle);
}
glassPanel.position.set(0, 5.45, 1.55);
world.add(glassPanel);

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
  { t0: 0.3, t1: 10.2, text: 'DIRTY PLATES GO IN', sub: 'No brush, no sponge!', accent: '#e5482f' },
  { t0: 10.4, t1: 20.2, text: 'SPRAY ARMS BLAST', sub: 'Hot water jets everywhere!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'SOAP BREAKS GREASE', sub: 'It melts into the water!', accent: GREEN },
  { t0: 30.4, t1: 40.2, text: 'HEAT + PRESSURE + SOAP', sub: 'They do the work!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'THE RINSE', sub: 'Clean water washes it away!', accent: BLUE },
  { t0: 50.4, t1: 60, text: 'CLEAN AND SPARKLING', sub: 'Hot air dries them!', accent: GREEN },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('H O W  A  D I S H W A S H E R  C L E A N S', W / 2, 92);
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
  // Sponge with a red cross (beat 1 only): "no sponge".
  const sp = eio(seg(t, 0.6, 1.1)) * (1 - seg(t, 9.3, 10));
  if (sp > 0.01) {
    ctx.globalAlpha = sp;
    const x = 830, y = 168;
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath(); ctx.roundRect(x, y, 130, 92, 14); ctx.fill();
    ctx.fillStyle = '#f0a500';
    for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(x + 24 + (i % 3) * 42, y + 24 + Math.floor(i / 3) * 42, 7, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = '#e5482f'; ctx.lineWidth = 12; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x - 8, y - 8); ctx.lineTo(x + 138, y + 100); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 138, y - 8); ctx.lineTo(x - 8, y + 100); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Green check at the clean finish (52-60 s), bottom right.
  const chk = eio(seg(t, 52, 52.8));
  if (chk > 0.01) {
    ctx.globalAlpha = chk;
    ctx.fillStyle = GREEN;
    ctx.beginPath(); ctx.arc(860, 1240, 64, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 13; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(831, 1242); ctx.lineTo(854, 1265); ctx.lineTo(892, 1216); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- timeline helpers
function jetAt(t) {
  // Washing water runs 10-50 s: strong in beats 2/4, a little softer in 3, rinse in 5.
  const on = ss(seg(t, 10, 11)) * (1 - ss(seg(t, 49, 50)));
  const beat = t < 20 ? 1.0 : t < 30 ? 0.7 : t < 40 ? 1.0 : 0.9;
  return on * beat;
}
function bubbleAt(t) { return ss(seg(t, 20.5, 21.5)) * (1 - ss(seg(t, 38, 40))); }
function heatAt(t) { return ss(seg(t, 30, 31)) * (1 - ss(seg(t, 39, 40))); }

// ---------------------------------------------------------------- render(t)
function render(t) {
  const jet = jetAt(t), bub = bubbleAt(t), heat = heatAt(t);

  // Spray arms spin while washing.
  const spin = clamp(t - 10, 0, 40);
  armLow.rotation.y = spin * 2.0;
  armMid.rotation.y = -spin * 1.7;
  armTop.rotation.y = spin * 1.4;

  // Jets + droplets follow the arm spin (children of the arms).
  jets.forEach(c => { c.material.opacity = 0.6 * jet; });
  drops.forEach(d => {
    const u = d.userData;
    const cyc = ((t * u.sp + u.ph) % 1);
    d.position.set(u.nx + Math.sin(t * 3 + u.ph * 9) * 0.15, 0.25 + cyc * 1.9 * (d.parent === armTop ? -1 : 1), Math.cos(t * 2.4 + u.ph * 7) * 0.3);
    d.material.opacity = 0.9 * jet * (1 - cyc * 0.4);
    d.visible = jet > 0.03;
  });

  // Grease spots melt away 22-35 s.
  greaseSpots.forEach(s => {
    const m = ss(seg(t, s.melt0, s.melt1));
    const sc = Math.max(0.001, 1 - m);
    s.mesh.scale.setScalar(sc);
    s.mesh.visible = m < 0.999;
  });

  // Detergent pod: drops from the dispenser at 20.5, dissolves by 24.
  const drop = ss(seg(t, 20.4, 21.2));
  pod.position.y = lerp(9.9, 4.6, drop);
  pod.position.x = lerp(2.6, 1.2, drop);
  const diss = 1 - ss(seg(t, 22.5, 24.5));
  pod.scale.setScalar(Math.max(0.001, diss));
  pod.visible = diss > 0.01 && t > 20.2 && t < 25;
  pod.rotation.z = drop * 1.2;

  // Bubbles rise and wobble while the soap works.
  bubbles.forEach(b => {
    const u = b.userData;
    const cyc = ((t * u.sp * 0.25 + u.ph) % 1);
    b.position.set(u.x + Math.sin(t * 1.5 + u.ph * 12) * 0.25, u.y0 + cyc * 1.6, Math.sin(u.ph * 20) * 0.8);
    b.material.opacity = 0.75 * bub;
    const s = 0.7 + 0.3 * Math.sin(t * 4 + u.ph * 10);
    b.scale.setScalar(Math.max(0.01, s));
    b.visible = bub > 0.03;
  });

  // Heat waves + glow, 30-40 s.
  heatWaves.forEach((w, i) => {
    w.material.opacity = 0.35 * heat * (0.6 + 0.4 * Math.sin(t * 5 + i * 1.7));
    w.rotation.z = 0.15 * Math.sin(t * 2 + i);
    w.visible = heat > 0.03;
  });
  heatGlow.material.opacity = 0.14 * heat;
  heatGlow.visible = heat > 0.03;
  heatLight.intensity = 14 * heat;

  // Rinse: pool + swirl at the bottom, dirt bits fall to the drain.
  const rinse = ss(seg(t, 40, 41)) * (1 - ss(seg(t, 48.5, 50)));
  pool.material.opacity = 0.5 * rinse;
  pool.visible = rinse > 0.03;
  swirl.children.forEach((a, i) => {
    a.material.opacity = 0.85 * rinse;
    a.rotation.z = t * 2 + i * 1.1;
  });
  swirl.visible = rinse > 0.03;
  dirtBits.forEach(d => {
    const u = d.userData;
    const f = ss(seg(t, 42 + u.ph * 3, 47 + u.ph * 2));
    d.position.set(lerp(u.x, 0, f), lerp(u.y0, 0.85, f), lerp(0.3, 0, f));
    d.visible = t > 40 && t < 49 && f < 0.98;
    d.scale.setScalar(1 - f * 0.5);
  });

  // Steam rises at the end.
  const steam = ss(seg(t, 50, 51.5));
  steamPuffs.forEach(s => {
    const u = s.userData;
    const cyc = ((t * u.sp * 0.22 + u.ph) % 1);
    s.position.set(u.x + Math.sin(t * 1.2 + u.ph * 10) * 0.5, 10.6 + cyc * 4.5, 0.6);
    s.material.opacity = 0.55 * steam * (1 - cyc * 0.6);
    s.scale.setScalar(0.7 + cyc * 0.9);
    s.visible = steam > 0.03;
  });

  // Sparkles on the clean plates.
  sparkles.forEach((s, i) => {
    const p = (0.5 + 0.5 * Math.sin(t * 6 + i * 1.3)) * ss(seg(t, 50, 51));
    s.material.opacity = p;
    s.scale.setScalar(Math.max(0.01, 0.6 + 0.6 * Math.sin(t * 6 + i)));
    s.rotation.y = t * 2 + i;
    s.visible = p > 0.03;
  });

  // Glass front panel: slides down into place at 10-11 s, up and away at 50-52 s.
  const inY = lerp(17, 5.45, ss(seg(t, 10, 11)));
  const outY = lerp(5.45, 17, ss(seg(t, 50, 52)));
  glassPanel.position.y = t < 10 ? 17 : t < 50 ? inY : outY;
  glassPanel.visible = glassPanel.position.y < 16.5;

  // Run light on while washing.
  runLight.material.opacity = t > 10 && t < 50 ? 1 : 0.25;
  runLight.material.color.setHex(t > 10 && t < 50 ? 0x2e9e4f : 0x888888);

  // Camera: fixed on the dishwasher, whole machine in frame.
  camera.position.set(0, 5.4, 27);
  camera.lookAt(0, 5.2, 0);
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
