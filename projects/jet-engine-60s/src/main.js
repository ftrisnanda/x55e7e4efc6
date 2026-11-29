// "How a Jet Engine Makes Thrust" — 60 s film (Three.js / Lemo format, original code).
// Cutaway jet engine under a wing: fan pulls air in -> compressor squeezes it ->
// fuel burns -> hot air blasts out the back -> thrust pushes the plane forward.
// X = along the engine (air flows left to right), Y = up, Z = toward camera.
// Deterministic: render(t) only.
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
const FOV = 50;

// Engine stations (x along the engine).
const FAN_X = -4.2, COMP_X = [-3.2, -2.4, -1.6, -0.8], COMB_X = 0.6, TURB_X = [2.1, 2.8], NOZ_X = 4.3;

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

// ---------------------------------------------------------------- materials
const MAT = {
  nacelle: new THREE.MeshStandardMaterial({ color: 0xeef4f6, roughness: 0.35, metalness: 0.25, transparent: true, opacity: 0.22 }),
  nacelleSolid: new THREE.MeshStandardMaterial({ color: 0xf4f8f9, roughness: 0.4, metalness: 0.2 }),
  teal: new THREE.MeshStandardMaterial({ color: 0x1f8a70, roughness: 0.45, metalness: 0.3 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.45, metalness: 0.6 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.5, metalness: 0.6 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.35, metalness: 0.8 }),
  blade: new THREE.MeshStandardMaterial({ color: 0xb9c4cc, roughness: 0.3, metalness: 0.75 }),
  bladeTeal: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.35, metalness: 0.6 }),
  comb: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.5, metalness: 0.3, emissive: 0x000000 }),
  flame: new THREE.MeshBasicMaterial({ color: 0xff9a2f, transparent: true, opacity: 0.9 }),
  flameCore: new THREE.MeshBasicMaterial({ color: 0xffd23e, transparent: true, opacity: 0.95 }),
  plane: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45 }),
  planeBlue: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.5 }),
  cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }),
  sunMat: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
  sunHalo: new THREE.MeshBasicMaterial({ color: 0xffe9a3, transparent: true, opacity: 0.3, depthWrite: false }),
  green: new THREE.MeshStandardMaterial({ color: 0x2e9e4f, roughness: 0.5 }),
  fuel: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- sky dressing: sun + clouds
{
  const s = new THREE.Mesh(new THREE.CircleGeometry(1.1, 32), MAT.sunMat);
  s.position.set(9.5, 11.5, -6); world.add(s);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(2.0, 32), MAT.sunHalo);
  halo.position.set(9.5, 11.5, -6.1); world.add(halo);
}
const clouds = [];
function makeCloud(x, y, z, s, seed) {
  const g = new THREE.Group();
  const r = mulberry32(seed);
  for (let i = 0; i < 5; i++) {
    const puff = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.7 + r() * 0.7, 12, 10), MAT.cloud));
    puff.position.set((r() - 0.5) * 2.4, (r() - 0.5) * 0.5, (r() - 0.5) * 0.6);
    puff.scale.y = 0.6; g.add(puff);
  }
  g.position.set(x, y, z); g.scale.setScalar(s);
  g.userData.baseX = x; g.userData.baseY = y;
  world.add(g); clouds.push(g);
  return g;
}
makeCloud(-8, 8.5, -5, 1.4, 11);
makeCloud(2, 10.5, -6, 1.8, 22);
makeCloud(9, 7.5, -4, 1.2, 33);
makeCloud(-4, -7.5, -5, 1.6, 44);
makeCloud(7, -8.5, -6, 1.5, 55);
makeCloud(-10, 4.5, -6, 1.1, 66);
makeCloud(11, 3.5, -5, 1.3, 77);
makeCloud(0, -10.5, -4, 1.7, 88);

// ---------------------------------------------------------------- plane above the engine (fuselage + wing + tail + pylon)
const plane = new THREE.Group();
plane.position.set(0, 5.6, -0.4);
world.add(plane);
{
  const fus = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(1.0, 5.2, 6, 14), MAT.plane));
  fus.rotation.z = Math.PI / 2; plane.add(fus);
  const stripe = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(1.02, 5.0, 6, 14), MAT.planeBlue));
  stripe.rotation.z = Math.PI / 2; stripe.scale.set(1, 1, 0.35); stripe.position.y = -0.15; plane.add(stripe);
  // Windows: small dark dots along the fuselage.
  for (let i = 0; i < 7; i++) {
    const win = new THREE.Mesh(new THREE.CircleGeometry(0.11, 10),
      new THREE.MeshBasicMaterial({ color: 0x2b3a4a }));
    win.position.set(-2.2 + i * 0.7, 0.25, 1.0); plane.add(win);
  }
  // Nose + tail cone.
  const nose = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.95, 1.2, 14), MAT.plane));
  nose.rotation.z = -Math.PI / 2; nose.position.set(3.9, 0, 0); plane.add(nose);
  const tailFin = box(0.18, 2.0, 1.6, MAT.planeBlue);
  tailFin.position.set(-3.4, 1.1, 0); tailFin.rotation.z = 0.35; plane.add(tailFin);
  const tailWing = box(1.6, 0.14, 2.6, MAT.plane);
  tailWing.position.set(-3.3, 0.1, 0); plane.add(tailWing);
  // Main wing sweeping back toward the camera side, engine pylon below it.
  const wing = box(2.6, 0.22, 5.2, MAT.plane);
  wing.position.set(0.2, -0.1, 1.6); wing.rotation.y = 0.25; plane.add(wing);
  const pylon = box(1.4, 2.6, 0.7, MAT.steel);
  pylon.position.set(0, -2.2, 0.6); plane.add(pylon);
}

// ---------------------------------------------------------------- engine group (axis y = 0)
const engine = new THREE.Group();
world.add(engine);

// Transparent nacelle shell + solid top/bottom rails + station rings.
{
  const shell = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(2.15, 2.15, 9.6, 28, 1, true), MAT.nacelle));
  shell.rotation.z = Math.PI / 2; shell.position.set(0.1, 0, 0); engine.add(shell);
  for (const [y, w] of [[2.12, 0.35], [-2.12, 0.35]]) {
    const rail = box(9.6, w, 0.3, MAT.nacelleSolid); rail.position.set(0.1, y, 0); engine.add(rail);
  }
  // Teal stripe along the top of the nacelle.
  const stripe = box(9.6, 0.22, 0.34, MAT.teal); stripe.position.set(0.1, 2.28, 0); engine.add(stripe);
  // Intake lip ring + nozzle ring.
  const lip = shadowed(new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.28, 12, 32), MAT.teal));
  lip.rotation.y = Math.PI / 2; lip.position.set(-4.7, 0, 0); engine.add(lip);
  const nozRing = shadowed(new THREE.Mesh(new THREE.TorusGeometry(1.55, 0.22, 12, 32), MAT.steelDark));
  nozRing.rotation.y = Math.PI / 2; nozRing.position.set(3.7, 0, 0); engine.add(nozRing);
}

// ---- fan (front): hub + 9 blades, spins about the X axis
const fan = new THREE.Group();
fan.position.set(FAN_X, 0, 0);
engine.add(fan);
{
  const hub = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.7, 16), MAT.steelDark));
  hub.rotation.z = Math.PI / 2; fan.add(hub);
  const noseCone = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.9, 16), MAT.teal));
  noseCone.rotation.z = -Math.PI / 2; noseCone.position.x = -0.7; fan.add(noseCone);
  for (let i = 0; i < 9; i++) {
    const b = box(0.14, 1.75, 0.55, MAT.blade);
    const holder = new THREE.Group();
    holder.rotation.x = (i / 9) * Math.PI * 2;
    b.position.y = 1.15; b.rotation.y = 0.5;
    holder.add(b); fan.add(holder);
  }
  const fanRing = shadowed(new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.09, 8, 32), MAT.steel));
  fanRing.rotation.y = Math.PI / 2; fan.add(fanRing);
}

// ---- compressor: 4 stages, discs + blades, radii shrink toward the combustor
const compStages = [];
COMP_X.forEach((x, si) => {
  const g = new THREE.Group();
  g.position.set(x, 0, 0);
  const r = 1.65 - si * 0.18;
  const disc = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.22, 20), MAT.brass));
  disc.rotation.z = Math.PI / 2; g.add(disc);
  for (let i = 0; i < 8; i++) {
    const b = box(0.12, r * 0.85, 0.4, MAT.bladeTeal);
    const holder = new THREE.Group();
    holder.rotation.x = (i / 8) * Math.PI * 2;
    b.position.y = r * 0.62; b.rotation.y = 0.45;
    holder.add(b); g.add(holder);
  }
  // Static stator ring between stages.
  const stator = shadowed(new THREE.Mesh(new THREE.TorusGeometry(r + 0.12, 0.07, 8, 28), MAT.steel));
  stator.rotation.y = Math.PI / 2; stator.position.x = 0.35; g.add(stator);
  engine.add(g); compStages.push(g);
});

// ---- combustor: glowing chamber + inner flame cones
const comb = new THREE.Group();
comb.position.set(COMB_X, 0, 0);
engine.add(comb);
const combFlames = [];
{
  const chamber = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, 1.9, 20), MAT.comb));
  chamber.rotation.z = Math.PI / 2; comb.add(chamber);
  for (const [dx, s] of [[-0.5, 1], [0, 1.25], [0.5, 0.9]]) {
    const fl = new THREE.Mesh(new THREE.ConeGeometry(0.55 * s, 1.3 * s, 12), MAT.flame);
    fl.rotation.z = -Math.PI / 2; fl.position.set(dx, 0, 0); comb.add(fl); combFlames.push(fl);
  }
  const glow = new THREE.Mesh(new THREE.SphereGeometry(1.45, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xff7a2f, transparent: true, opacity: 0.18, depthWrite: false }));
  comb.add(glow); comb.userData.glow = glow;
  // Fuel nozzles on top of the chamber.
  for (const dx of [-0.6, 0, 0.6]) {
    const nz = box(0.22, 0.5, 0.22, MAT.steelDark); nz.position.set(dx, 1.4, 0); comb.add(nz);
  }
}
// Fuel spray dots (appear 20-30 s).
const fuelDots = [];
for (let i = 0; i < 10; i++) {
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), MAT.fuel);
  comb.add(d); fuelDots.push(d);
}

// ---- turbine: 2 stages spinning opposite the compressor
const turbStages = [];
TURB_X.forEach((x, si) => {
  const g = new THREE.Group();
  g.position.set(x, 0, 0);
  const r = 1.35 + si * 0.1;
  const disc = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.2, 20), MAT.steel));
  disc.rotation.z = Math.PI / 2; g.add(disc);
  for (let i = 0; i < 8; i++) {
    const b = box(0.12, r * 0.85, 0.4, MAT.blade);
    const holder = new THREE.Group();
    holder.rotation.x = (i / 8) * Math.PI * 2 + 0.4;
    b.position.y = r * 0.62; b.rotation.y = -0.45;
    holder.add(b); g.add(holder);
  }
  engine.add(g); turbStages.push(g);
});

// ---- nozzle: tapering cone + exhaust flame
{
  const noz = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.95, 1.5, 1.6, 20, 1, true), MAT.steelDark));
  noz.rotation.z = Math.PI / 2; noz.position.set(NOZ_X, 0, 0); engine.add(noz);
}
const exhaust = new THREE.Group();
exhaust.position.set(5.1, 0, 0);
engine.add(exhaust);
const exhaustFlame = new THREE.Mesh(new THREE.ConeGeometry(0.85, 2.6, 16), MAT.flame);
exhaustFlame.rotation.z = -Math.PI / 2; exhaustFlame.position.x = 1.1; exhaust.add(exhaustFlame);
const exhaustCore = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.8, 14), MAT.flameCore);
exhaustCore.rotation.z = -Math.PI / 2; exhaustCore.position.x = 0.8; exhaust.add(exhaustCore);
const exhaustGlow = new THREE.Mesh(new THREE.SphereGeometry(1.1, 14, 10),
  new THREE.MeshBasicMaterial({ color: 0xff7a2f, transparent: true, opacity: 0.25, depthWrite: false }));
exhaustGlow.position.x = 0.4; exhaust.add(exhaustGlow);

// ---- squeeze rings around the compressor (pulse inward during beat 2)
const squeezeRings = [];
for (const x of [-2.8, -2.0, -1.2]) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(2.0, 0.09, 8, 32),
    new THREE.MeshBasicMaterial({ color: 0x2f7fc1, transparent: true, opacity: 0 }));
  ring.rotation.y = Math.PI / 2; ring.position.set(x, 0, 0); engine.add(ring); squeezeRings.push(ring);
}

// ---- air-flow arrows: 48 particles travelling left -> right through the engine
// Blue going in, orange going out — the colour change tells the story.
const BLUE_C = new THREE.Color(0x2f7fc1), ORANGE_C = new THREE.Color(0xff7a2f), RED_C = new THREE.Color(0xe5482f);
const particles = [];
for (let i = 0; i < 48; i++) {
  const g = new THREE.Group();
  const mat = new THREE.MeshBasicMaterial({ color: 0x2f7fc1 });
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.6, 10), mat);
  head.rotation.z = -Math.PI / 2; head.position.x = 0.45; g.add(head);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 8), mat);
  shaft.rotation.z = Math.PI / 2; shaft.position.x = -0.1; g.add(shaft);
  const lane = (i % 5) - 2;                       // -2..2 vertical lane
  const u = (i * 0.6180339887) % 1;               // golden-ratio spread
  const wob = rng() * Math.PI * 2;
  g.userData = { lane, u, wob, mat };
  world.add(g); particles.push(g);
}
function particleState(t) {
  // Flow speed (fraction of the path per second); exhaust speeds up after the burn.
  const speed = 0.055 + 0.05 * ss(seg(t, 30, 40)) + 0.03 * ss(seg(t, 40, 45));
  const burn = ss(seg(t, 20, 24));               // combustor lit from ~20 s
  for (const p of particles) {
    const u = (p.userData.u + t * speed) % 1;
    const x = -8.5 + u * 17.5;
    // Lanes converge through the compressor (the squeeze) and spread in the exhaust.
    const squeeze = ss(seg(x, -3.4, -0.6)) * (1 - ss(seg(x, -0.6, 0.6)));
    const laneScale = 1 - 0.45 * squeeze;
    const y = p.userData.lane * 0.55 * laneScale + 0.18 * Math.sin(p.userData.wob + t * 1.5 + u * 6) * (1 - squeeze);
    const z = 0.9 + 0.25 * Math.sin(p.userData.wob * 2 + u * 9);
    p.position.set(x, y, z);
    // Colour: blue before the combustor, orange after — once the burn starts.
    const heat = ss(seg(x, 0.8, 2.2)) * (0.25 + 0.75 * burn);
    p.userData.mat.color.copy(BLUE_C).lerp(ORANGE_C, heat);
    if (x > 5.2) p.userData.mat.color.lerp(RED_C, 0.4);
    const s = 0.8 + 0.5 * ss(seg(x, 2.0, 5.0));  // arrows stretch as they speed up
    p.scale.set(s, 1, 1);
    p.visible = true;
  }
}

// ---- big green thrust arrow under the engine (beat 5)
const thrustArrow = new THREE.Group();
thrustArrow.position.set(0, -3.6, 0.5);
world.add(thrustArrow);
{
  const shaft = box(5.2, 0.55, 0.3, MAT.green); shaft.position.x = -0.6; thrustArrow.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.75, 1.6, 12), MAT.green);
  head.rotation.z = -Math.PI / 2; head.position.x = 2.8; head.castShadow = true; thrustArrow.add(head);
  for (const sx of [-2.6, -1.4, -0.2, 1.0]) {
    const notch = box(0.18, 0.8, 0.34, new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 }));
    notch.position.x = sx; thrustArrow.add(notch);
  }
}
// Speed lines streaking past (beat 5).
const speedLines = [];
for (let i = 0; i < 8; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.09, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  world.add(m); speedLines.push(m);
}

// ---------------------------------------------------------------- timeline helpers
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
// Camera pans along the engine with the air, then pulls wide for thrust + recap.
const CAMX_KEYS = [[0, -1.5], [10, -1.2], [20, -0.2], [30, 1.2], [40, 0], [60, 0]];
const CAMZ_KEYS = [[0, 29], [40, 29], [45, 31], [60, 31]];
const CAMY_KEYS = [[0, 1.2], [40, 1.2], [50, 1.6], [60, 1.6]];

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
  { t0: 0.3, t1: 10.2, text: 'THE GIANT FAN', sub: 'It pulls the air in!', accent: TEAL },
  { t0: 10.4, t1: 20.2, text: 'THE SQUEEZE', sub: 'Blades pack the air tight!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'FUEL BURNS', sub: 'The air bursts hotter!', accent: '#e5482f' },
  { t0: 30.4, t1: 40.2, text: 'BLAST OUT THE BACK', sub: 'Hot air rushes out!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'THRUST!', sub: 'Every push back shoves us forward!', accent: GREEN },
  { t0: 50.4, t1: 60, text: 'A FAN, A SQUEEZE, A BURN, A BLAST', sub: 'That is how a jet flies!', accent: GREEN },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('HOW DOES A METAL TUBE PUSH A 400-TON PLANE?', W / 2, 92);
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
  // Green check at the recap (52-60 s), bottom right, clear of the engine.
  const chk = eio(seg(t, 52, 52.8));
  if (chk > 0.01) {
    ctx.globalAlpha = chk;
    ctx.fillStyle = GREEN;
    ctx.beginPath(); ctx.arc(880, 1560, 92, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(838, 1562); ctx.lineTo(872, 1596); ctx.lineTo(926, 1528); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const burn = ss(seg(t, 20, 22));                 // combustor lights at ~20 s
  const blast = ss(seg(t, 30, 33));                // full exhaust from ~30 s
  const thrust = ss(seg(t, 40.2, 41.5)) * (1 - ss(seg(t, 49, 50.2)));
  const streak = ss(seg(t, 40.2, 42)) * (1 - ss(seg(t, 48, 50)));

  // Fan spins fast the whole film, faster once the burn is on.
  fan.rotation.x = t * (7 + 3 * burn);
  compStages.forEach((g, i) => { g.rotation.x = t * (9 + i * 0.8) + i * 0.7; });
  turbStages.forEach((g, i) => { g.rotation.x = -t * (8 + i) - i; });

  // Combustor glow + flames grow with the burn; exhaust flame grows with the blast.
  MAT.comb.emissive.setRGB(0.55 * burn, 0.18 * burn, 0);
  combFlames.forEach((f, i) => {
    const p = 1 + 0.15 * Math.sin(t * 9 + i * 2.1);
    f.scale.setScalar(Math.max(0.15, burn) * p);
    f.visible = burn > 0.03;
  });
  comb.userData.glow.material.opacity = 0.22 * burn;
  comb.userData.glow.visible = burn > 0.03;
  // Fuel spray dots rain down into the chamber during beat 3.
  const spray = ss(seg(t, 20, 20.8)) * (1 - ss(seg(t, 29, 30)));
  fuelDots.forEach((d, i) => {
    const u = ((t * 1.4 + i * 0.13) % 1);
    d.position.set(-0.9 + i * 0.18, 1.25 - u * 1.6, (i % 2 === 0 ? 0.3 : -0.3));
    d.visible = spray > 0.05;
    d.material.opacity = spray;
  });
  // Exhaust flame: small before the burn, full cone after.
  const exScale = 0.25 + 0.75 * blast;
  exhaustFlame.scale.set(1, 1, exScale);
  exhaustFlame.visible = true;
  exhaustCore.scale.set(1, 1, exScale);
  exhaustCore.visible = blast > 0.1;
  exhaustGlow.material.opacity = 0.08 + 0.3 * blast;
  exhaustGlow.scale.setScalar(0.6 + 0.8 * blast);
  // Exhaust flicker.
  exhaustFlame.scale.y = exScale * (1 + 0.08 * Math.sin(t * 11));
  exhaustFlame.scale.z = exScale * (1 + 0.08 * Math.cos(t * 9));

  // Squeeze rings pulse inward during beat 2.
  const sq = ss(seg(t, 10.2, 11.5)) * (1 - ss(seg(t, 19, 20.2)));
  squeezeRings.forEach((r, i) => {
    const pulse = 1 - 0.22 * (0.5 + 0.5 * Math.sin(t * 5 + i * 2));
    r.scale.setScalar(pulse);
    r.material.opacity = 0.85 * sq;
    r.visible = sq > 0.03;
  });

  // Air flow.
  particleState(t);

  // Thrust arrow: pops in at 40 s, pulses while thrust is on.
  thrustArrow.visible = thrust > 0.02;
  thrustArrow.scale.setScalar(0.9 + 0.1 * thrust * (1 + 0.06 * Math.sin(t * 6)));
  thrustArrow.material = undefined;
  thrustArrow.position.x = 0.3 * Math.sin(t * 2) * thrust;

  // Speed lines streak left during beat 5.
  speedLines.forEach((m, i) => {
    m.material.opacity = 0.7 * streak;
    m.position.set(((i * 2.3 - t * 14) % 16 + 16) % 16 - 8, -7 + i * 1.1, 1.2);
    m.visible = streak > 0.05;
  });

  // Clouds drift left, faster while thrust is on (the plane is moving).
  const cloudSpeed = 0.25 + 2.2 * ss(seg(t, 40, 44));
  clouds.forEach((c, i) => {
    const span = 26;
    c.position.x = (((c.userData.baseX - t * cloudSpeed * (0.7 + i * 0.06)) % span) + span) % span - 13;
    c.position.y = c.userData.baseY + 0.15 * Math.sin(t * 0.4 + i);
  });
  // Plane bobs gently; nudges forward a touch in the thrust beat.
  plane.position.x = 0.4 * ss(seg(t, 40, 46)) - 0.2 * ss(seg(t, 50, 55));
  plane.position.y = 5.6 + 0.12 * Math.sin(t * 1.2);
  plane.rotation.z = 0.01 * Math.sin(t * 0.9);

  // Camera: pan along the engine, pull wide for thrust + recap.
  const cx = keysAt(CAMX_KEYS, t), cz = keysAt(CAMZ_KEYS, t), cy = keysAt(CAMY_KEYS, t);
  camera.position.set(cx, cy, cz);
  camera.lookAt(cx, cy - 0.4, 0);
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
