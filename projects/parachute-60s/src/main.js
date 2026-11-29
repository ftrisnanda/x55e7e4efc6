// "How a Parachute Actually Works" — 60 s film (Three.js / Lemo format, original code).
// One continuous skydive over a coastal city: the jump, terminal velocity,
// the pilot chute, the wing opening, steering + reserve, the flare landing.
// The diver stays near the frame centre; the world (clouds, ground) rushes
// past to sell the fall. Deterministic: render(t) only.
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
const ACCENT = '#ff7a2f', TEAL = '#1f8a70', BLUE = '#2f7fc1', GREEN = '#2e9e4f', GOLD = '#e8a91c';
const DUR = 60;
const FOV = 50;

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
scene.environmentIntensity = 0.4;

const world = new THREE.Group();
scene.add(world);

// ---------------------------------------------------------------- lights
const sun = new THREE.DirectionalLight(0xfff1d6, 2.4);
sun.position.set(10, 18, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -20; sun.shadow.camera.right = 20;
sun.shadow.camera.top = 20; sun.shadow.camera.bottom = -20;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 80;
sun.shadow.bias = -0.0004;
scene.add(sun);
const sky = new THREE.HemisphereLight(0xbfe3ff, 0x8a9a6a, 0.9);
scene.add(sky);
const fill = new THREE.DirectionalLight(0xcfe4ff, 0.6);
fill.position.set(-8, 6, 12);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  suit: new THREE.MeshStandardMaterial({ color: 0xff7a2f, roughness: 0.65, flatShading: true }),
  suitDark: new THREE.MeshStandardMaterial({ color: 0x2f4a7a, roughness: 0.65, flatShading: true }),
  skin: new THREE.MeshStandardMaterial({ color: 0xf2c89b, roughness: 0.7 }),
  helmet: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35, flatShading: true }),
  pack: new THREE.MeshStandardMaterial({ color: 0xf4f6f7, roughness: 0.6, flatShading: true }),
  canopyWhite: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.55, flatShading: true, side: THREE.DoubleSide }),
  canopyBlue: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.55, flatShading: true, side: THREE.DoubleSide }),
  line: new THREE.MeshBasicMaterial({ color: 0x33363b }),
  toggle: new THREE.MeshStandardMaterial({ color: 0x22242a, roughness: 0.5 }),
  cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }),
  grass: new THREE.MeshStandardMaterial({ color: 0x58a84a, roughness: 0.9, flatShading: true }),
  sea: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.4, flatShading: true }),
  sand: new THREE.MeshStandardMaterial({ color: 0xe8d29a, roughness: 0.9, flatShading: true }),
  hill: new THREE.MeshStandardMaterial({ color: 0x3d8a3f, roughness: 0.9, flatShading: true }),
  building: new THREE.MeshStandardMaterial({ color: 0xeef2f4, roughness: 0.7, flatShading: true }),
  buildingB: new THREE.MeshStandardMaterial({ color: 0xf2b544, roughness: 0.7, flatShading: true }),
  plane: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.45, flatShading: true }),
  planeBlue: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.5, flatShading: true }),
  streak: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }),
  flareGlow: new THREE.MeshBasicMaterial({ color: 0xffd23e, transparent: true, opacity: 0, depthWrite: false }),
  upArrow: new THREE.MeshBasicMaterial({ color: 0x2e9e4f }),
  downArrow: new THREE.MeshBasicMaterial({ color: 0xe5482f }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- timeline helpers
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
// Fall speed (world units/s) per beat: fast in freefall, slow under canopy.
const FALL_KEYS = [[0, 4], [8, 6.5], [20, 6.5], [30, 2.5], [40, 1.2], [60, 0.5]];
// Cumulative fall distance, precomputed by sampling (deterministic).
const CUM = [0];
for (let i = 1; i <= 600; i++) CUM.push(CUM[i - 1] + keysAt(FALL_KEYS, (i - 0.5) * 0.1) * 0.1);
function fallDist(t) {
  const x = clamp(t, 0, 60) * 10;
  const i = Math.min(599, Math.floor(x));
  return CUM[i] + (CUM[i + 1] - CUM[i]) * (x - i);
}
const GROUND_Y_KEYS = [[0, -20], [10, -18], [20, -17], [30, -15], [40, -12], [50, -7], [60, -7]];
const SPEED_KEYS = [[0, 0], [10, 200], [30, 200], [36, 20], [60, 20]];
const CAMZ_KEYS = [[0, 16], [28, 16], [34, 19], [50, 19], [60, 20]];
const CAMY_KEYS = [[0, 2], [50, 2], [60, 1]];

// ---------------------------------------------------------------- clouds (rush upward as the diver falls)
const clouds = [];
function makeCloud(x, y, z, s, seed) {
  const g = new THREE.Group();
  const r = mulberry32(seed);
  for (let i = 0; i < 5; i++) {
    const puff = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.7 + r() * 0.7, 12, 10), MAT.cloud));
    puff.position.set((r() - 0.5) * 2.6, (r() - 0.5) * 0.5, (r() - 0.5) * 0.6);
    puff.scale.y = 0.55; g.add(puff);
  }
  g.position.set(x, y, z); g.scale.setScalar(s);
  g.userData = { x, y, z };
  world.add(g); clouds.push(g);
  return g;
}
makeCloud(-8, -6, -6, 1.5, 11); makeCloud(6, -2, -8, 1.8, 22); makeCloud(-4, 4, -4, 1.2, 33);
makeCloud(9, 8, -7, 1.4, 44); makeCloud(-10, 10, -5, 1.1, 55); makeCloud(3, -12, -6, 1.6, 66);
makeCloud(-7, -16, -7, 1.3, 77); makeCloud(10, -10, -4, 1.0, 88);

// ---------------------------------------------------------------- speed streaks (freefall only)
const streaks = [];
for (let i = 0; i < 12; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.09, 2.6, 0.09), MAT.streak.clone());
  m.userData = { x: -11 + (i * 1.9) % 22, z: 1 + (i % 4) * 1.4, baseY: -14 + i * 2.3 };
  world.add(m); streaks.push(m);
}

// ---------------------------------------------------------------- the ground: sea + beach + grass + city + hills (rises toward the diver)
const ground = new THREE.Group();
world.add(ground);
{
  const grass = shadowed(new THREE.Mesh(new THREE.PlaneGeometry(90, 70), MAT.grass));
  grass.rotation.x = -Math.PI / 2; grass.position.set(5, 0, -5); ground.add(grass);
  const sea = shadowed(new THREE.Mesh(new THREE.PlaneGeometry(42, 70), MAT.sea));
  sea.rotation.x = -Math.PI / 2; sea.position.set(-22, 0.08, -5); ground.add(sea);
  const beach = shadowed(new THREE.Mesh(new THREE.PlaneGeometry(8, 70), MAT.sand));
  beach.rotation.x = -Math.PI / 2; beach.position.set(2, 0.12, -5); ground.add(beach);
  // City blocks on the grass.
  for (let i = 0; i < 16; i++) {
    const w = 1.2 + rng() * 1.6, h = 0.8 + rng() * 2.4, d = 1.2 + rng() * 1.6;
    const b = box(w, h, d, rng() < 0.5 ? MAT.building : MAT.buildingB);
    b.position.set(8 + rng() * 16, h / 2, -30 + rng() * 20);
    ground.add(b);
  }
  // Green hills at the back.
  for (const [x, z, r] of [[-2, -38, 4.5], [28, -36, 5.5], [14, -40, 4]]) {
    const hill = shadowed(new THREE.Mesh(new THREE.ConeGeometry(r, r * 0.7, 12), MAT.hill));
    hill.position.set(x, r * 0.35, z); ground.add(hill);
  }
}

// ---------------------------------------------------------------- the little plane (beat 1: flies away)
const plane = new THREE.Group();
world.add(plane);
{
  const fus = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.55, 2.6, 6, 12), MAT.plane));
  fus.rotation.z = Math.PI / 2; plane.add(fus);
  const stripe = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.57, 2.4, 6, 12), MAT.planeBlue));
  stripe.rotation.z = Math.PI / 2; stripe.scale.set(1, 1, 0.32); stripe.position.y = -0.08; plane.add(stripe);
  const wing = box(1.4, 0.12, 4.6, MAT.plane); wing.position.set(0, -0.1, 0); plane.add(wing);
  const tailWing = box(0.9, 0.1, 2.2, MAT.plane); tailWing.position.set(-1.7, 0.15, 0); plane.add(tailWing);
  const tailFin = box(0.12, 1.1, 0.9, MAT.planeBlue); tailFin.position.set(-1.7, 0.6, 0); plane.add(tailFin);
  const prop = new THREE.Mesh(new THREE.CircleGeometry(0.7, 16),
    new THREE.MeshBasicMaterial({ color: 0x888888, transparent: true, opacity: 0.5, side: THREE.DoubleSide }));
  prop.position.set(1.85, 0, 0); prop.rotation.y = Math.PI / 2; plane.add(prop);
  plane.userData.prop = prop;
}

// ---------------------------------------------------------------- the rig: diver + canopy + lines (moves as one)
const rig = new THREE.Group();
world.add(rig);

// ---- diver (local: +Y up, +Z chest-forward)
const diver = new THREE.Group();
rig.add(diver);
let armL, armR, legL, legR, packFlap;
{
  const torso = box(0.72, 1.0, 0.42, MAT.suit); torso.position.set(0, 0, 0); diver.add(torso);
  const strap = box(0.76, 0.16, 0.46, MAT.suitDark); strap.position.set(0, 0.28, 0); diver.add(strap);
  const head = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), MAT.skin));
  head.position.set(0, 0.78, 0); diver.add(head);
  const helmet = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.33, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), MAT.helmet));
  helmet.position.set(0, 0.8, 0); diver.add(helmet);
  // Arms (pivot at shoulder).
  function arm(side) {
    const g = new THREE.Group();
    g.position.set(0.44 * side, 0.38, 0);
    const a = box(0.2, 0.78, 0.2, MAT.suit); a.position.y = -0.34; g.add(a);
    const hand = box(0.2, 0.16, 0.2, MAT.skin); hand.position.y = -0.78; g.add(hand);
    const tog = box(0.16, 0.3, 0.1, MAT.toggle); tog.position.set(0, -0.72, 0.12); tog.visible = false; g.add(tog);
    g.userData.toggle = tog;
    diver.add(g); return g;
  }
  armL = arm(-1); armR = arm(1);
  // Legs (pivot at hip).
  function leg(side) {
    const g = new THREE.Group();
    g.position.set(0.19 * side, -0.5, 0);
    const l = box(0.24, 0.85, 0.24, MAT.suitDark); l.position.y = -0.4; g.add(l);
    const shoe = box(0.26, 0.16, 0.4, MAT.toggle); shoe.position.set(0, -0.86, 0.06); g.add(shoe);
    diver.add(g); return g;
  }
  legL = leg(-1); legR = leg(1);
  // Main pack on the back + opening flap.
  const pack = box(0.62, 0.72, 0.26, MAT.pack); pack.position.set(0, 0.15, -0.33); diver.add(pack);
  packFlap = new THREE.Group(); packFlap.position.set(0, 0.5, -0.33);
  const flap = box(0.62, 0.34, 0.06, MAT.pack); flap.position.y = -0.17; packFlap.add(flap);
  diver.add(packFlap);
  // Reserve pack on the chest.
  const reserve = box(0.52, 0.42, 0.2, MAT.pack); reserve.position.set(0, -0.08, 0.3); diver.add(reserve);
}

// ---- pilot chute (small white dome, deploys 20-30 s)
const pilot = new THREE.Group();
rig.add(pilot);
{
  const dome = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), MAT.canopyWhite));
  pilot.add(dome);
  const bridle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.0, 6), MAT.line);
  bridle.position.y = -0.7; pilot.add(bridle);
  pilot.position.set(0.3, 2.0, -0.3);
  pilot.scale.setScalar(0.01);
}

// ---- canopy bundle (pulled out of the pack 26-30 s)
const bundle = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.5, 0.4), MAT.canopyWhite));
bundle.position.set(0, 0.4, -0.4);
rig.add(bundle);

// ---- the ram-air wing (inflates 30-36 s)
const wing = new THREE.Group();
rig.add(wing);
{
  const center = box(2.6, 0.3, 1.6, MAT.canopyWhite); wing.add(center);
  const left = box(2.2, 0.28, 1.5, MAT.canopyBlue); left.position.set(-2.35, -0.35, 0); left.rotation.z = 0.32; wing.add(left);
  const right = box(2.2, 0.28, 1.5, MAT.canopyBlue); right.position.set(2.35, -0.35, 0); right.rotation.z = -0.32; wing.add(right);
  // Suspension lines down to the harness.
  for (const [x, z, tilt] of [[-0.9, 0.5, 0.2], [0.9, 0.5, -0.2], [-0.9, -0.5, 0.2], [0.9, -0.5, -0.2], [-2.0, 0, 0.55], [2.0, 0, -0.55]]) {
    const ln = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2.7, 6), MAT.line);
    ln.position.set(x, -1.5, z); ln.rotation.z = tilt; wing.add(ln);
  }
  wing.position.set(0, 3.2, -0.3);
  wing.scale.setScalar(0.01);
}

// ---- flare glow (beat 6)
const flare = new THREE.Mesh(new THREE.CircleGeometry(2.6, 32), MAT.flareGlow);
flare.position.set(0, 0.5, -1.2);
rig.add(flare);

// ---- drag / gravity arrows (beat 2 only)
function makeArrow(mat, up) {
  const g = new THREE.Group();
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.8, 10), mat);
  head.position.y = up ? 1.3 : -1.3; if (!up) head.rotation.x = Math.PI; g.add(head);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 1.8, 8), mat);
  g.add(shaft);
  g.visible = false;
  world.add(g); return g;
}
const dragArrow = makeArrow(MAT.upArrow, true);
dragArrow.position.set(-2.4, 0.5, 0.5);
const gravArrow = makeArrow(MAT.downArrow, false);
gravArrow.position.set(2.4, 0.5, 0.5);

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
function smallPill(text, x, y, accent) {
  ctx.font = '700 32px Inter, system-ui, sans-serif';
  const w = ctx.measureText(text).width + 44;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.roundRect(x, y, w, 58, 16); ctx.fill();
  ctx.fillStyle = accent;
  ctx.beginPath(); ctx.roundRect(x, y, 10, 58, 5); ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillText(text, x + 24, y + 40);
  return w;
}
const LABELS = [
  { t0: 0.3, t1: 10.2, text: 'THE JUMP', sub: 'Faster and faster!', accent: ACCENT },
  { t0: 10.4, t1: 20.2, text: 'TERMINAL VELOCITY', sub: 'Air holds you back!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'THE PILOT CHUTE', sub: 'A small chute pulls the big one out!', accent: TEAL },
  { t0: 30.4, t1: 40.2, text: 'A WING, NOT A BAG', sub: 'It flies!', accent: BLUE },
  { t0: 40.4, t1: 50.2, text: 'STEER WITH TOGGLES', sub: 'Left, right, and a spare!', accent: GREEN },
  { t0: 50.4, t1: 60, text: 'FLARE AND LAND', sub: 'Touch down on your feet!', accent: GREEN },
];
function drawSpeed(t) {
  const v = Math.round(keysAt(SPEED_KEYS, t));
  ctx.save();
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.roundRect(64, 1520, 340, 130, 20); ctx.fill();
  ctx.fillStyle = INK_SOFT; ctx.textAlign = 'left';
  ctx.font = '400 28px Inter, system-ui, sans-serif';
  ctx.fillText('SPEED', 92, 1564);
  ctx.fillStyle = INK;
  ctx.font = '700 56px Inter, system-ui, sans-serif';
  ctx.fillText(`${v} KM/H`, 92, 1628);
  ctx.restore();
}
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.8)';
  ctx.fillText('HOW DOES A PARACHUTE ACTUALLY WORK?', W / 2, 92);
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
  // Beat 2: drag / gravity labels beside the arrows.
  const dg = eio(seg(t, 10.4, 11.2)) * (1 - seg(t, 19.3, 20.2));
  if (dg > 0.01) {
    ctx.globalAlpha = dg;
    smallPill('DRAG ↑', 250, 560, GREEN);
    smallPill('GRAVITY ↓', 660, 560, '#e5482f');
    ctx.globalAlpha = 1;
  }
  // Beat 5: reserve tag pointing at the chest pack.
  const res = eio(seg(t, 40.4, 41.2)) * (1 - seg(t, 49.3, 50.2));
  if (res > 0.01) {
    ctx.globalAlpha = res;
    ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(695, 815); ctx.lineTo(580, 670); ctx.stroke();
    smallPill('RESERVE', 700, 790, TEAL);
    ctx.globalAlpha = 1;
  }
  drawSpeed(t);
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const off = fallDist(t);
  const flat = ss(seg(t, 10, 12)) * (1 - ss(seg(t, 30, 33)));   // belly-to-earth
  const inflate = ss(seg(t, 30, 36));                            // wing opens
  const bank = 0.3 * Math.sin((t - 40) / 10 * Math.PI * 2) * ss(seg(t, 40, 41)) * (1 - ss(seg(t, 49, 50)));
  const flareAmt = ss(seg(t, 50, 52));

  // Rig position: steps out of the plane, then lands 50-57 s.
  const rigX = keysAt([[0, -2.5], [3, 0], [40, 0], [50, 1.5], [60, 1.5]], t);
  const rigY = lerp(keysAt([[0, 2.5], [3, 0], [60, 0]], t), -6.0, ss(seg(t, 50, 57)));
  rig.position.set(rigX, rigY, 0);
  rig.rotation.z = bank;

  // Diver pose.
  diver.rotation.x = 1.5 * flat;
  diver.rotation.z = 0.2 * Math.sin(t * 1.5) * (1 - flat) * (1 - ss(seg(t, 3, 5)));
  const armOut = ss(seg(t, 10, 12)) * (1 - ss(seg(t, 30, 32))); // arms spread in freefall
  const armUp = ss(seg(t, 30, 33));                              // arms up on toggles
  const reach = ss(seg(t, 20.4, 21.5)) * (1 - ss(seg(t, 24, 25))); // right arm to the handle
  armL.rotation.z = lerp(0.25, 1.35, armOut);
  armL.rotation.x = lerp(0, -2.4, armUp);
  armR.rotation.z = lerp(-0.25, -1.35, armOut);
  armR.rotation.x = lerp(0, -2.4, armUp) + lerp(0, -2.0, reach);
  // Legs: spread in freefall, seated under canopy, straight for landing.
  const seated = ss(seg(t, 30, 33)) * (1 - ss(seg(t, 50, 52)));
  legL.rotation.z = 0.25 * armOut;
  legR.rotation.z = -0.25 * armOut;
  legL.rotation.x = lerp(0, -1.1, seated);
  legR.rotation.x = lerp(0, -1.1, seated);
  // Toggles appear once the wing is open; both pulled down in the flare.
  const tog = ss(seg(t, 30, 31));
  armL.userData.toggle.visible = tog > 0.5;
  armR.userData.toggle.visible = tog > 0.5;
  armL.rotation.x -= 0.5 * flareAmt;
  armR.rotation.x -= 0.5 * flareAmt;

  // Pack flap opens as the pilot chute yanks (24-26 s).
  packFlap.rotation.x = -1.8 * ss(seg(t, 24, 26));

  // Pilot chute: pops out, rises, then trails above the wing.
  const pilotS = ss(seg(t, 20.2, 21));
  const pilotY = lerp(2.0, 3.0, ss(seg(t, 21, 28)));
  const pilotFade = 1 - ss(seg(t, 31, 32)) * 0.5;
  pilot.scale.setScalar(Math.max(0.01, pilotS * pilotFade));
  pilot.position.set(0.3, pilotY, -0.3);
  pilot.visible = pilotS > 0.02;

  // Bundle: pulled out of the pack 26-30 s, then the wing takes over.
  const bundleOut = ss(seg(t, 26, 29));
  const bundleGone = ss(seg(t, 30, 32));
  bundle.position.set(0, lerp(0.4, 2.2, bundleOut), -0.4);
  bundle.scale.setScalar(Math.max(0.01, 1 - bundleGone));
  bundle.visible = bundleGone < 0.99;

  // Wing: rises and inflates 30-36 s, flares 50-52 s.
  const wingY = lerp(1.2, 3.2, inflate);
  wing.position.set(0, wingY, -0.3);
  wing.scale.setScalar(Math.max(0.01, 0.15 + 0.85 * inflate));
  wing.rotation.x = -0.35 * flareAmt;
  wing.visible = inflate > 0.01;

  // Flare glow.
  MAT.flareGlow.opacity = 0.25 * ss(seg(t, 50, 51.5)) * (1 - ss(seg(t, 56, 58)));
  flare.visible = MAT.flareGlow.opacity > 0.01;

  // Drag / gravity arrows (beat 2).
  const dg = ss(seg(t, 10.4, 11)) * (1 - ss(seg(t, 19, 20.2)));
  dragArrow.visible = dg > 0.02;
  gravArrow.visible = dg > 0.02;
  dragArrow.position.set(-2.4, rigY + 0.5, 0.5);
  gravArrow.position.set(2.4, rigY + 0.5, 0.5);
  dragArrow.children.forEach((c) => { c.material.opacity = dg; c.material.transparent = true; });
  gravArrow.children.forEach((c) => { c.material.opacity = dg; c.material.transparent = true; });

  // Plane flies away and fades in beat 1.
  const planeA = 1 - ss(seg(t, 8, 10));
  plane.visible = planeA > 0.02;
  plane.position.set(lerp(-2, -4, ss(seg(t, 0, 10))), lerp(0.5, 3.5, ss(seg(t, 0, 10))), -6);
  plane.scale.setScalar(0.55);
  plane.rotation.z = 0.12;
  plane.userData.prop.rotation.z = t * 30;
  plane.traverse((o) => { if (o.material) { o.material.transparent = true; o.material.opacity = planeA; } });

  // Clouds + streaks rush upward with the fall.
  clouds.forEach((c) => {
    const span = 24;
    c.position.y = (((c.userData.y + off) % span) + span) % span - 12;
  });
  const streakA = ss(seg(t, 0, 1)) * (1 - ss(seg(t, 28, 31)));
  streaks.forEach((m) => {
    const span = 26;
    m.position.y = (((m.userData.baseY + off * 1.3) % span) + span) % span - 14;
    m.position.x = m.userData.x;
    m.position.z = m.userData.z;
    m.material.opacity = 0.7 * streakA;
    m.visible = streakA > 0.02;
  });

  // Ground rises toward the diver.
  ground.position.set(-4, keysAt(GROUND_Y_KEYS, t), 0);

  // Camera: gentle pull-back for the wing, slight drop for the landing.
  const cz = keysAt(CAMZ_KEYS, t), cy = keysAt(CAMY_KEYS, t);
  camera.position.set(0, cy, cz);
  camera.lookAt(0, -3, 0);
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
