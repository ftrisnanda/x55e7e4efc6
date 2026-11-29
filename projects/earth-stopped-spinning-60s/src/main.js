// "What If the Earth Suddenly Stopped Spinning?" — 60 s film (Three.js / Lemo format, original code).
// One continuous low-poly Earth in deep space: it spins, it stops, the air and
// oceans keep flying east, supersonic winds flatten a city, a giant wave sweeps
// inland, the planet rounds out, the day breaks into 6 months — then it spins again.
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
const ACCENT = '#ff7a2f', TEAL = '#1f8a70', BLUE = '#2f7fc1', GREEN = '#2e9e4f', GOLD = '#e8a91c';
const DUR = 60;
const FOV = 50;
const R = 6.2; // globe radius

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
const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 300);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;

const world = new THREE.Group();
scene.add(world);

// ---------------------------------------------------------------- lights
const sun = new THREE.DirectionalLight(0xfff1d6, 2.6);
sun.position.set(12, 10, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -16; sun.shadow.camera.right = 16;
sun.shadow.camera.top = 16; sun.shadow.camera.bottom = -16;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 80;
sun.shadow.bias = -0.0004;
scene.add(sun);
const sky = new THREE.HemisphereLight(0x8fb8ff, 0x1a2a55, 0.7);
scene.add(sky);
const fill = new THREE.DirectionalLight(0xcfe4ff, 0.5);
fill.position.set(-10, 4, 12);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  ocean: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.55, metalness: 0.05, flatShading: true }),
  land: new THREE.MeshStandardMaterial({ color: 0x3d9e4d, roughness: 0.8, flatShading: true }),
  landDry: new THREE.MeshStandardMaterial({ color: 0xc9a86a, roughness: 0.85, flatShading: true }),
  ice: new THREE.MeshStandardMaterial({ color: 0xf2f7fb, roughness: 0.5, flatShading: true }),
  cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }),
  atmo: new THREE.MeshBasicMaterial({ color: 0x7fb4ff, transparent: true, opacity: 0.14, side: THREE.BackSide, depthWrite: false }),
  sunMat: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
  sunHalo: new THREE.MeshBasicMaterial({ color: 0xffe9a3, transparent: true, opacity: 0.28, depthWrite: false }),
  arrowY: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
  streak: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }),
  wave: new THREE.MeshStandardMaterial({ color: 0x1e6fb0, roughness: 0.35, flatShading: true }),
  foam: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, flatShading: true }),
  night: new THREE.MeshBasicMaterial({ color: 0x060b24, transparent: true, opacity: 0, depthWrite: false }),
  building: new THREE.MeshStandardMaterial({ color: 0xdfe6ea, roughness: 0.6, flatShading: true }),
  buildingB: new THREE.MeshStandardMaterial({ color: 0xf2b544, roughness: 0.6, flatShading: true }),
  tree: new THREE.MeshStandardMaterial({ color: 0x2e8a4a, roughness: 0.8, flatShading: true }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.9, flatShading: true }),
  ground: new THREE.MeshStandardMaterial({ color: 0x4a7a3f, roughness: 0.85, flatShading: true }),
  skin: new THREE.MeshStandardMaterial({ color: 0xf2c89b, roughness: 0.7 }),
  shirt: new THREE.MeshStandardMaterial({ color: 0xff7a2f, roughness: 0.7 }),
  pants: new THREE.MeshStandardMaterial({ color: 0x2f4a7a, roughness: 0.7 }),
  hair: new THREE.MeshStandardMaterial({ color: 0x3a2a1a, roughness: 0.8 }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- stars + sun glow (background dressing)
const starGeo = new THREE.BufferGeometry();
{
  const pts = [];
  for (let i = 0; i < 220; i++) {
    const a = rng() * Math.PI * 2, e = (rng() - 0.5) * Math.PI;
    const r = 60 + rng() * 40;
    pts.push(r * Math.cos(e) * Math.cos(a), r * Math.sin(e), r * Math.cos(e) * Math.sin(a) - 20);
  }
  starGeo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
}
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 0.55, sizeAttenuation: true }));
world.add(stars);

// ---------------------------------------------------------------- the globe
const globe = new THREE.Group();
world.add(globe);
{
  const ocean = shadowed(new THREE.Mesh(new THREE.SphereGeometry(R, 48, 32), MAT.ocean));
  globe.add(ocean);
  // Atmosphere shell.
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(R * 1.06, 48, 32), MAT.atmo);
  globe.add(atmo);
  // Continents: flattened blobs hugging the surface, mostly on the front.
  const conts = [];
  for (let i = 0; i < 11; i++) {
    const az = (rng() - 0.5) * 2.4 - 0.3;          // azimuth, front-biased
    const el = (rng() - 0.5) * 1.9;                // latitude
    const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const sx = 1.1 + rng() * 1.3, sz = 0.9 + rng() * 1.1;
    const c = shadowed(new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), rng() < 0.3 ? MAT.landDry : MAT.land));
    c.scale.set(sx, 0.3, sz);
    c.position.copy(dir).multiplyScalar(R - 0.25);
    c.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
    globe.add(c); conts.push(c);
  }
  // Polar ice caps.
  for (const y of [R - 0.35, -(R - 0.35)]) {
    const cap = shadowed(new THREE.Mesh(new THREE.SphereGeometry(1.9, 20, 12), MAT.ice));
    cap.scale.set(1, 0.28, 1); cap.position.set(0, y, 0);
    globe.add(cap);
  }
}
// Clouds: white puffs orbiting just above the surface.
const clouds = [];
function makeCloud(az, el, s, seed) {
  const g = new THREE.Group();
  const r = mulberry32(seed);
  for (let i = 0; i < 4; i++) {
    const puff = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.55 + r() * 0.5, 10, 8), MAT.cloud));
    puff.position.set((r() - 0.5) * 1.8, (r() - 0.5) * 0.4, (r() - 0.5) * 0.5);
    puff.scale.y = 0.55; g.add(puff);
  }
  const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  g.position.copy(dir).multiplyScalar(R + 0.4);
  g.scale.setScalar(s);
  g.userData = { az, el, r: R + 0.4 };
  globe.add(g); clouds.push(g);
  return g;
}
makeCloud(-1.5, 0.9, 1.0, 11); makeCloud(0.4, 0.9, 0.9, 22); makeCloud(1.1, -0.3, 1.2, 33);
makeCloud(-1.6, -0.6, 1.0, 44); makeCloud(1.7, -0.9, 0.8, 55); makeCloud(1.8, 0.6, 1.0, 66);

// ---- the little person standing on the globe (child of globe, rotates with it)
const figure = new THREE.Group();
figure.scale.setScalar(1.18);
globe.add(figure);
{
  const az = -0.6, el = 0.45; // world-facing around t=5 (spin 0.12 rad/s)
  const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
  figure.position.copy(dir).multiplyScalar(R + 0.05);
  figure.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const legL = box(0.22, 0.55, 0.22, MAT.pants); legL.position.set(-0.14, 0.28, 0); figure.add(legL);
  const legR = box(0.22, 0.55, 0.22, MAT.pants); legR.position.set(0.14, 0.28, 0); figure.add(legR);
  const body = box(0.62, 0.7, 0.36, MAT.shirt); body.position.set(0, 0.9, 0); figure.add(body);
  const armL = box(0.18, 0.6, 0.18, MAT.shirt); armL.position.set(-0.42, 0.95, 0); armL.rotation.z = 0.25; figure.add(armL);
  const armR = box(0.18, 0.6, 0.18, MAT.shirt); armR.position.set(0.42, 0.95, 0); armR.rotation.z = -0.25; figure.add(armR);
  const head = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.3, 14, 12), MAT.skin));
  head.position.set(0, 1.55, 0); figure.add(head);
  const hair = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.31, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), MAT.hair));
  hair.position.set(0, 1.58, 0); figure.add(hair);
}

// ---- polar water caps that grow in beat 5 (water sliding to the poles)
const poleCaps = [];
for (const y of [R - 0.3, -(R - 0.3)]) {
  const cap = new THREE.Mesh(new THREE.SphereGeometry(1.8, 20, 12), MAT.wave);
  cap.scale.set(0.5, 0.26, 0.5); cap.position.set(0, y, 0);
  globe.add(cap); poleCaps.push(cap);
}
// ---- equator bulge band that shrinks in beat 5
const bulge = new THREE.Mesh(new THREE.TorusGeometry(R + 0.05, 0.2, 10, 48),
  new THREE.MeshBasicMaterial({ color: 0x7fc4ee, transparent: true, opacity: 0.3 }));
bulge.rotation.x = Math.PI / 2;
globe.add(bulge);
// ---- water drops sliding from equator to poles (beat 5)
const drops = [];
for (let i = 0; i < 6; i++) {
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), MAT.wave);
  globe.add(d);
  drops.push({ mesh: d, az: -1.0 + i * 0.42, north: i % 2 === 0 });
}

// ---- night half-shell (beat 6): dark hemisphere over the left half
const night = new THREE.Mesh(new THREE.SphereGeometry(R * 1.03, 32, 16, 0, Math.PI), MAT.night);
night.rotation.y = Math.PI / 2; // dark half faces -X (left)
night.position.set(0, 0, 0);
world.add(night);

// ---------------------------------------------------------------- beat 2: eastward arrows (air, oceans, people keep flying)
const eastArrows = [];
for (let i = 0; i < 10; i++) {
  const g = new THREE.Group();
  const mat = MAT.arrowY;
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.85, 10), mat);
  head.rotation.z = -Math.PI / 2; head.position.x = 0.6; g.add(head);
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.9, 8), mat);
  shaft.rotation.z = Math.PI / 2; shaft.position.x = -0.2; g.add(shaft);
  g.userData = { y: -5 + i * 1.15, z: 5.5 + (i % 3) * 1.2, off: i * 1.7, speed: 3.2 + (i % 4) * 0.7 };
  g.visible = false;
  world.add(g); eastArrows.push(g);
}

// ---------------------------------------------------------------- beat 3: wind streaks + little city that flattens
const streaks = [];
for (let i = 0; i < 14; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(3.2 + (i % 3), 0.12, 0.08), MAT.streak.clone());
  m.userData = { y: -8 + i * 1.25, z: 6 + (i % 4) * 1.1, off: i * 2.9, speed: 16 + (i % 5) * 3 };
  world.add(m); streaks.push(m);
}
// City on the globe's front-bottom, child of globe (globe is frozen after t=16).
const city = new THREE.Group();
{
  const dir = new THREE.Vector3(0, -0.35, 0.94).normalize();
  city.position.copy(dir).multiplyScalar(R - 0.3);
  city.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  globe.add(city);
  const patch = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.4, 0.3, 20), MAT.land));
  patch.position.y = 0.1; city.add(patch);
}
const fallers = [];
function addBuilding(x, z, w, h, d, mat) {
  const pivot = new THREE.Group();
  pivot.position.set(x, 0.28, z);
  const b = box(w, h, d, mat); b.position.y = h / 2; pivot.add(b);
  // Tiny windows.
  for (let i = 0; i < 3; i++) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.22),
      new THREE.MeshBasicMaterial({ color: 0xffe9a3 }));
    win.position.set(-w / 4 + (i % 2) * w / 2, h * (0.35 + 0.3 * Math.floor(i / 2)), d / 2 + 0.01);
    pivot.add(win);
  }
  city.add(pivot); fallers.push(pivot);
  return pivot;
}
addBuilding(-1.5, -0.5, 0.75, 1.7, 0.75, MAT.building);
addBuilding(-0.55, 0.75, 0.85, 2.3, 0.85, MAT.buildingB);
addBuilding(0.55, -0.75, 0.7, 1.4, 0.7, MAT.building);
addBuilding(1.5, 0.5, 0.8, 2.0, 0.8, MAT.buildingB);
function addTree(x, z) {
  const pivot = new THREE.Group();
  pivot.position.set(x, 0.28, z);
  const trunk = box(0.18, 0.5, 0.18, MAT.trunk); trunk.position.y = 0.25; pivot.add(trunk);
  const top = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 10), MAT.tree));
  top.position.y = 1.1; pivot.add(top);
  city.add(pivot); fallers.push(pivot);
}
addTree(-1.0, 1.5); addTree(1.1, -1.4); addTree(0.05, 1.6);

// ---------------------------------------------------------------- beat 4: giant wave sweeping across
const wave = new THREE.Group();
world.add(wave);
{
  // Own cloned materials: the wave fades in/out, so it must NOT share
  // MAT.wave/MAT.foam with the pole caps and water drops.
  const waveMat = MAT.wave.clone(); waveMat.transparent = true;
  const foamMat = MAT.foam.clone(); foamMat.transparent = true;
  const arc = shadowed(new THREE.Mesh(new THREE.TorusGeometry(4.2, 1.0, 12, 24, Math.PI * 0.85), waveMat));
  arc.rotation.z = Math.PI * 0.575; arc.rotation.y = 0.15; wave.add(arc);
  const foamArc = new THREE.Mesh(new THREE.TorusGeometry(4.2, 0.32, 8, 24, Math.PI * 0.85), foamMat);
  foamArc.rotation.z = Math.PI * 0.575; foamArc.rotation.y = 0.15; foamArc.position.z = 0.25; wave.add(foamArc);
  // Small foam dots riding the crest (not floating balls).
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * (0.15 + i * 0.22) + Math.PI * 0.575; // same rotation.z as the arc
    const dot = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 8), foamMat);
    dot.position.set(Math.cos(a) * 4.2, Math.sin(a) * 4.2 + 0.4, 0.5);
    wave.add(dot);
  }
  wave.position.set(0, -2.2, 6.2);
  wave.visible = false;
}

// ---------------------------------------------------------------- timeline helpers
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
const CAMZ_KEYS = [[0, 27], [20, 26], [30, 26.5], [40, 28], [60, 27]];
const CAMY_KEYS = [[0, 0.5], [60, 0.5]];

// Globe spin angle (rad): spins 0-10 s, brakes 10-16 s, frozen 16-56 s, restarts 56-60 s.
// (integral of speed 0.07*(1-ss(u)) over u in [0,1] is 0.5 -> +0.21 rad during braking)
function spinAngle2(t) {
  if (t <= 10) return 0.07 * t;
  if (t <= 16) { const u = (t - 10) / 6; return 0.7 + 0.42 * (u - (3 * u * u - 2 * u * u * u) / 2); }
  if (t <= 56) return 0.91;
  const u = (t - 56) / 4; return 0.91 + 0.1 * 4 * (u * u / 2);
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
  { t0: 0.3, t1: 10.2, text: 'YOU ARE FLYING AT 1,670 KM/H', sub: 'And you never feel a thing!', accent: TEAL },
  { t0: 10.4, t1: 20.2, text: 'THE GROUND STOPS', sub: 'But everything keeps flying!', accent: GOLD },
  { t0: 20.4, t1: 30.2, text: 'WINDS OVER 1,000 MPH', sub: 'Four times the strongest wind ever!', accent: '#e5482f' },
  { t0: 30.4, t1: 40.2, text: 'THEN THE OCEANS ARRIVE', sub: 'Whole seas, still moving!', accent: BLUE },
  { t0: 40.4, t1: 50.2, text: 'THE PLANET CHANGES SHAPE', sub: 'Oceans slide to the poles!', accent: BLUE },
  { t0: 50.4, t1: 60, text: 'KEEP SPINNING, EARTH', sub: 'We need the ride!', accent: GREEN },
];
function drawGauge(t) {
  // Wind-speed gauge, bottom area, beat 3 only (clear of the captions).
  const a = eio(seg(t, 20.4, 21.2)) * (1 - seg(t, 29.3, 30.2));
  if (a <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = a;
  const x = 140, y = 1430, w = 800, h = 34;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.roundRect(x - 24, y - 64, w + 48, 150, 20); ctx.fill();
  ctx.fillStyle = '#dfe6ea';
  ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.fill();
  const fillW = w * clamp((t - 20.4) / 5, 0, 1);
  ctx.fillStyle = '#e5482f';
  ctx.beginPath(); ctx.roundRect(x, y, Math.max(10, fillW), h, 10); ctx.fill();
  // Tick for the 253 MPH record.
  const tx = x + w * 0.253;
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(tx, y - 8); ctx.lineTo(tx, y + h + 8); ctx.stroke();
  ctx.fillStyle = INK; ctx.textAlign = 'left';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  ctx.fillText('WIND SPEED: 1,000+ MPH', x, y - 22);
  ctx.font = '400 26px Inter, system-ui, sans-serif';
  ctx.fillStyle = INK_SOFT;
  ctx.fillText('Strongest wind ever measured: 253 MPH', x, y + h + 44);
  ctx.restore();
}
function drawClock(t) {
  // 6-months-of-day clock, beat 6 only.
  const a = eio(seg(t, 50.4, 51.2)) * (1 - seg(t, 55.5, 56.5));
  if (a <= 0.01) return;
  ctx.save();
  ctx.globalAlpha = a;
  const cx = 540, cy = 1500, r = 78;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.arc(cx, cy, r + 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#fff8e6';
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
  // Hands: sun side (gold) and moon side (dark blue).
  ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.strokeStyle = GOLD;
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + r * 0.55, cy - r * 0.55); ctx.stroke();
  ctx.strokeStyle = '#1a2a55';
  ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - r * 0.5, cy + r * 0.45); ctx.stroke();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();
  ctx.textAlign = 'center';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  const tw = ctx.measureText('ONE DAY = 6 MONTHS').width;
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.beginPath(); ctx.roundRect(cx - tw / 2 - 20, cy - r - 66, tw + 40, 52, 14); ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillText('ONE DAY = 6 MONTHS', cx, cy - r - 30);
  ctx.restore();
}
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fillText('WHAT IF THE EARTH STOPPED SPINNING?', W / 2, 92);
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
  drawGauge(t);
  drawClock(t);
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const braking = ss(seg(t, 10, 16));
  const wind = ss(seg(t, 20.2, 21.5)) * (1 - ss(seg(t, 29, 30.2)));
  const waveA = ss(seg(t, 30.2, 31.2)) * (1 - ss(seg(t, 39, 40.2)));
  const shaping = ss(seg(t, 40.2, 48));
  const nightA = ss(seg(t, 50.2, 52)) * (1 - ss(seg(t, 56, 58)));

  // Globe spin + shape.
  globe.rotation.y = spinAngle2(t);
  globe.scale.y = lerp(0.93, 1.0, shaping);
  globe.scale.x = lerp(1.02, 1.0, shaping);
  globe.scale.z = lerp(1.02, 1.0, shaping);
  bulge.scale.setScalar(1 - 0.85 * shaping);
  bulge.material.opacity = 0.3 * (1 - shaping);
  bulge.visible = shaping < 0.98;
  poleCaps.forEach((c) => { const s = 0.5 + 0.9 * shaping; c.scale.set(s, 0.26, s); });
  // Water drops slide equator -> poles.
  drops.forEach((d) => {
    const u = ss(seg(t, 40.2, 50));
    const lat = lerp(0.15, 1.25, u) * (d.north ? 1 : -1);
    const dir = new THREE.Vector3(Math.sin(d.az) * Math.cos(lat), Math.sin(lat), Math.cos(d.az) * Math.cos(lat));
    d.mesh.position.copy(dir).multiplyScalar(R + 0.12);
    d.mesh.visible = shaping > 0.02 && shaping < 0.99;
  });
  // Clouds drift with the spin, slower than the globe.
  clouds.forEach((c, i) => {
    const az = c.userData.az + globe.rotation.y * 0.25 + t * 0.008;
    const dir = new THREE.Vector3(Math.sin(az) * Math.cos(c.userData.el), Math.sin(c.userData.el), Math.cos(az) * Math.cos(c.userData.el));
    c.position.copy(dir).multiplyScalar(c.userData.r);
  });
  // The figure braces as the ground stops, then relaxes at the calm restart.
  const brace = ss(seg(t, 10, 12)) * (1 - ss(seg(t, 56, 58)));
  figure.rotation.x = -0.35 * brace;
  figure.rotation.z = 0.12 * brace * Math.sin(t * 3);

  // Night half-shell.
  MAT.night.opacity = 0.55 * nightA;
  night.visible = nightA > 0.01;
  night.rotation.y = Math.PI / 2 + globe.rotation.y * 0.15;

  // Beat 2 eastward arrows: fly right, wrap around.
  eastArrows.forEach((g) => {
    const on = ss(seg(t, 10.2, 11)) * (1 - ss(seg(t, 19, 20.2)));
    g.visible = on > 0.02;
    const x = (((g.userData.off + t * g.userData.speed) % 20) + 20) % 20 - 10;
    g.position.set(x, g.userData.y, g.userData.z);
    g.scale.setScalar(0.85 + 0.15 * Math.sin(t * 4 + g.userData.off));
    g.children.forEach((c) => { c.material.opacity = on; c.material.transparent = true; });
  });

  // Beat 3 wind streaks + city flattening.
  streaks.forEach((m) => {
    m.material.opacity = 0.85 * wind;
    m.visible = wind > 0.02;
    const x = (((m.userData.off + t * m.userData.speed) % 24) + 24) % 24 - 12;
    m.position.set(x, m.userData.y, m.userData.z);
  });
  fallers.forEach((p, i) => {
    const f = ss(seg(t, 22 + i * 0.7, 24.5 + i * 0.7));
    p.rotation.x = -1.45 * f; // falls flat, eastward
  });

  // Beat 4 giant wave sweeps left -> right across the globe.
  wave.visible = waveA > 0.02;
  const wx = lerp(-9, 9, ss(seg(t, 30.2, 39.5)));
  wave.position.set(wx, -2.2 + 0.5 * Math.sin(t * 2), 6.2);
  wave.rotation.z = 0.12 * Math.sin(t * 1.5);
  wave.scale.setScalar(0.85 + 0.2 * waveA);
  wave.children.forEach((c) => { if (c.material.transparent !== true) { c.material.transparent = true; } c.material.opacity = waveA; });

  // Camera: gentle zoom per beat, always framing the whole globe.
  const cz = keysAt(CAMZ_KEYS, t), cy = keysAt(CAMY_KEYS, t);
  camera.position.set(0, cy, cz);
  camera.lookAt(0, cy - 0.2, 0);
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
