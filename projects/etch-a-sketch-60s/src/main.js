// "How an Etch A Sketch Works" — 60 s film (Three.js / Lemo format, original code).
// The red toy on a wooden table: a knob draws a line, the cutaway shows
// grey aluminum powder + stylus + pulleys/cables/rails, then shake to erase.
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
const ACCENT = '#c0392b', TEAL = '#1f8a70', GOLD = '#e8a91c', BLUE = '#2f7fc1';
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
scene.environmentIntensity = 0.45;

const world = new THREE.Group();
scene.add(world);

// ---------------------------------------------------------------- lights
const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
sun.position.set(8, 14, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -12; sun.shadow.camera.right = 12;
sun.shadow.camera.top = 12; sun.shadow.camera.bottom = -12;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 60;
sun.shadow.bias = -0.0004;
scene.add(sun);
const hemi = new THREE.HemisphereLight(0xfff6e8, 0xc8a878, 0.9);
scene.add(hemi);
const fill = new THREE.DirectionalLight(0xffe0c0, 0.5);
fill.position.set(-8, 4, 10);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  redFrame: new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.45, flatShading: true, transparent: true }),
  redBack: new THREE.MeshStandardMaterial({ color: 0x9e2b1f, roughness: 0.6, flatShading: true }),
  powder: new THREE.MeshStandardMaterial({ color: 0x9a9a9a, roughness: 0.95, flatShading: true, transparent: true }),
  glass: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.12 }),
  line: new THREE.MeshStandardMaterial({ color: 0x2b2b33, roughness: 0.6, transparent: true }),
  knob: new THREE.MeshStandardMaterial({ color: 0xf4f1ea, roughness: 0.4, flatShading: true }),
  knobMark: new THREE.MeshBasicMaterial({ color: 0x2b2620 }),
  stylus: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.4, metalness: 0.5 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xc8a24a, roughness: 0.35, metalness: 0.7, flatShading: true, transparent: true }),
  cable: new THREE.MeshBasicMaterial({ color: 0x55585e, transparent: true }),
  rail: new THREE.MeshStandardMaterial({ color: 0x4a4f55, roughness: 0.4, metalness: 0.6, transparent: true }),
  carriage: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.5, flatShading: true, transparent: true }),
  wood: new THREE.MeshStandardMaterial({ color: 0xb98a56, roughness: 0.85, flatShading: true }),
  skin: new THREE.MeshStandardMaterial({ color: 0xf2c89b, roughness: 0.7, transparent: true }),
  dust: new THREE.MeshBasicMaterial({ color: 0x8a8a8a, transparent: true, opacity: 0 }),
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
const CAMZ_KEYS = [[0, 17], [30, 17], [32, 14.5], [36, 14.5], [38, 17], [60, 17]]; // hold, then ease in/out

// ---------------------------------------------------------------- the table
const table = shadowed(new THREE.Mesh(new THREE.PlaneGeometry(40, 24), MAT.wood));
table.rotation.x = -Math.PI / 2;
table.position.set(0, -4.5, -4);
table.receiveShadow = true;
world.add(table);

// ---------------------------------------------------------------- the toy (group: flips + lifts for the shake)
const toy = new THREE.Group();
toy.scale.setScalar(0.92);
world.add(toy);
// Red frame: 4 bars around a 5.7 x 3.2 screen opening; toy spans y -4.5..1.0.
const frameBars = [];
{
  const top = box(7.5, 0.9, 0.8, MAT.redFrame); top.position.set(0, 0.55, 0); toy.add(top); frameBars.push(top);
  const bottom = box(7.5, 1.4, 0.8, MAT.redFrame); bottom.position.set(0, -3.8, 0); toy.add(bottom); frameBars.push(bottom);
  const left = box(0.9, 3.2, 0.8, MAT.redFrame); left.position.set(-3.3, -1.5, 0); toy.add(left); frameBars.push(left);
  const right = box(0.9, 3.2, 0.8, MAT.redFrame); right.position.set(3.3, -1.5, 0); toy.add(right); frameBars.push(right);
  const back = box(7.5, 5.5, 0.25, MAT.redBack); back.position.set(0, -1.75, -0.7); toy.add(back);
}
// Screen group (local coords: centre (0,-1.5) of the toy; screen 5.7 x 3.2).
const screen = new THREE.Group();
screen.position.set(0, -1.5, 0);
toy.add(screen);
const powder = shadowed(new THREE.Mesh(new THREE.PlaneGeometry(5.7, 3.2), MAT.powder));
powder.position.set(0, 0, 0.1);
screen.add(powder);
const glass = new THREE.Mesh(new THREE.PlaneGeometry(5.7, 3.2), MAT.glass);
glass.position.set(0, 0, 0.5);
screen.add(glass);

// ---- the drawing: dark line segments on the screen (house + ground line)
const SEGMENTS = [
  { x1: -1.5, y1: -1.2, x2: -0.5, y2: -1.2, t0: 1, t1: 9 },      // floor, part 1 (beat 1)
  { x1: -0.5, y1: -1.2, x2: 1.5, y2: -1.2, t0: 20.2, t1: 21.8 }, // floor, part 2
  { x1: 1.5, y1: -1.2, x2: 1.5, y2: 0.3, t0: 21.8, t1: 23.4 },   // right wall
  { x1: 1.5, y1: 0.3, x2: 0, y2: 1.3, t0: 23.4, t1: 25.0 },      // roof right
  { x1: 0, y1: 1.3, x2: -1.5, y2: 0.3, t0: 25.0, t1: 26.6 },     // roof left
  { x1: -1.5, y1: 0.3, x2: -1.5, y2: -1.2, t0: 26.6, t1: 28.2 }, // left wall
  { x1: 0.3, y1: -1.2, x2: 0.3, y2: -0.4, t0: 28.2, t1: 29.6 },  // door
  { x1: -2.0, y1: -1.5, x2: 2.0, y2: -1.5, t0: 30, t1: 36 },     // ground line (beat 4)
];
const lineMeshes = [];
for (const s of SEGMENTS) {
  const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
  const m = new THREE.Mesh(new THREE.BoxGeometry(1, 0.09, 0.05), MAT.line);
  m.position.set((s.x1 + s.x2) / 2, (s.y1 + s.y2) / 2, 0.35);
  m.rotation.z = Math.atan2(s.y2 - s.y1, s.x2 - s.x1);
  m.scale.set(0.001, 1, 1);
  m.userData = { len, ...s };
  screen.add(m); lineMeshes.push(m);
}

// ---- the stylus (cone pointing at the screen) + carriage on the rails
const stylus = new THREE.Group();
screen.add(stylus);
{
  const tip = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.55, 10), MAT.stylus));
  tip.rotation.x = Math.PI / 2; tip.position.z = 0.05; stylus.add(tip);
  const body = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.14, 0.5, 10), MAT.stylus));
  body.rotation.x = Math.PI / 2; body.position.z = -0.35; stylus.add(body);
  stylus.position.set(-1.5, -1.2, -0.2);
}
const carriage = box(0.7, 0.7, 0.4, MAT.carriage);
carriage.position.set(-1.5, -1.2, -0.45);
screen.add(carriage);

// ---- rails (horizontal + vertical) behind the screen
const railH = box(5.0, 0.18, 0.18, MAT.rail); railH.position.set(0, 0, -0.5); screen.add(railH);
const railV = box(0.18, 3.0, 0.18, MAT.rail); railV.position.set(0, 0, -0.5); screen.add(railV);

// ---- 10 pulleys + 6 cables (the machine inside)
const pulleys = [];
const pulleyPos = [[-2.4, 1.4], [2.4, 1.4], [-2.4, -1.4], [2.4, -1.4], [-2.4, 0], [2.4, 0], [0, 1.4], [0, -1.4], [-1.2, 1.4], [1.2, -1.4]];
for (const [x, y] of pulleyPos) {
  const p = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.14, 16), MAT.brass));
  p.rotation.x = Math.PI / 2;
  p.position.set(x, y, -0.45);
  p.scale.setScalar(0.01);
  screen.add(p); pulleys.push(p);
}
const cables = [];
const cablePairs = [[0, 1], [2, 3], [0, 2], [1, 3], [4, 5], [6, 7]];
for (const [a, b] of cablePairs) {
  const len = Math.hypot(pulleyPos[b][0] - pulleyPos[a][0], pulleyPos[b][1] - pulleyPos[a][1]);
  const c = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 1, 6), MAT.cable);
  c.position.set((pulleyPos[a][0] + pulleyPos[b][0]) / 2, (pulleyPos[a][1] + pulleyPos[b][1]) / 2, -0.45);
  const dx = pulleyPos[b][0] - pulleyPos[a][0], dy = pulleyPos[b][1] - pulleyPos[a][1];
  c.rotation.z = Math.atan2(dy, dx) + Math.PI / 2;
  c.scale.set(0.01, 0.01, 0.01);
  c.userData = { len };
  screen.add(c); cables.push(c);
}

// ---- powder dust kicked up by the stylus (beat 4)
const dust = [];
for (let i = 0; i < 10; i++) {
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), MAT.dust.clone());
  d.position.set(-2 + i * 0.45, -1.5, 0.4);
  d.visible = false;
  screen.add(d); dust.push(d);
}

// ---- knobs (white, on the bottom bar; they turn)
function makeKnob(x) {
  const g = new THREE.Group();
  const k = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.5, 20), MAT.knob));
  k.rotation.x = Math.PI / 2; g.add(k);
  const mark = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.45, 0.06), MAT.knobMark);
  mark.position.set(0, 0.3, 0.28); g.add(mark);
  g.position.set(x, -3.8, 0.55);
  toy.add(g); return g;
}
const knobL = makeKnob(-3.1);
const knobR = makeKnob(3.1);

// ---- a simple hand at the left knob (beat 1 only)
const hand = new THREE.Group();
toy.add(hand);
{
  const palm = box(1.3, 1.7, 0.7, MAT.skin); palm.position.set(0, 0, 0); hand.add(palm);
  const finger = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 1.1, 6, 10), MAT.skin));
  finger.position.set(0.9, 0.9, 0.2); finger.rotation.z = -0.9; hand.add(finger);
  hand.position.set(-4.0, -5.0, 1.2);
  hand.rotation.z = 0.25;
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
  { t0: 0.3, t1: 10.2, text: 'NO INK, NO PENCIL', sub: 'So how does it draw?', accent: ACCENT },
  { t0: 10.4, t1: 20.2, text: 'ALUMINUM POWDER', sub: 'The screen is coated grey!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'LEFT AND RIGHT', sub: 'Two knobs, two directions!', accent: TEAL },
  { t0: 30.4, t1: 40.2, text: 'NOT DRAWING', sub: 'Wiping a window clean!', accent: BLUE },
  { t0: 40.4, t1: 50.2, text: '10 PULLEYS, 6 CABLES', sub: 'A tiny machine inside!', accent: GOLD },
  { t0: 50.4, t1: 60, text: 'SHAKE TO ERASE', sub: 'Gone, and ready again!', accent: TEAL },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.8)';
  ctx.fillText('HOW DOES AN ETCH A SKETCH WORK?', W / 2, 92);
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
}

// ---------------------------------------------------------------- stylus path
function stylusPos(t) {
  // Follows the current drawing segment; then the carriage loop in beat 5.
  for (const s of SEGMENTS) {
    if (t >= s.t0 && t <= s.t1) {
      const p = ss(seg(t, s.t0, s.t1));
      return [lerp(s.x1, s.x2, p), lerp(s.y1, s.y2, p)];
    }
  }
  if (t < 1) return [-1.5, -1.2];
  if (t < 20.2) return [-0.5, -1.2];               // end of floor part 1
  if (t < 30) return [0.3, -0.4];                  // end of the door
  if (t < 40) return [2.0, -1.5];                  // end of the ground line
  if (t < 50) return [1.5 * Math.sin((t - 40) / 10 * Math.PI * 2), 0.8 * Math.sin((t - 40) / 10 * Math.PI)]; // carriage loop
  return [2.0, -1.5];
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const cut = ss(seg(t, 10, 12)) * (1 - ss(seg(t, 50, 51))); // cutaway 10-50 s
  const erase = ss(seg(t, 52, 57));                          // lines fade in the shake
  const flip = ss(seg(t, 50, 52)) * (1 - ss(seg(t, 56, 58))); // toy flips over and back

  // Cutaway: shell fades, interior fades in.
  for (const b of frameBars) MAT.redFrame.opacity = lerp(1, 0.3, cut);
  MAT.powder.opacity = lerp(1, 0.45, cut);
  MAT.glass.opacity = lerp(0.12, 0.05, cut);
  MAT.brass.opacity = cut;
  MAT.cable.opacity = cut;
  MAT.rail.opacity = cut;
  MAT.carriage.opacity = cut;
  for (const p of pulleys) p.scale.setScalar(Math.max(0.01, cut));
  for (const c of cables) { const s = Math.max(0.01, cut); c.scale.set(s, c.userData.len * s, s); }
  railH.visible = cut > 0.02; railV.visible = cut > 0.02;
  carriage.visible = cut > 0.02;

  // Drawing segments grow with their time windows; all fade in the shake.
  for (const m of lineMeshes) {
    const p = ss(seg(t, m.userData.t0, m.userData.t1));
    m.visible = p > 0.02;
    m.scale.x = Math.max(0.001, m.userData.len * p);
    m.position.x = lerp(m.userData.x1, m.userData.x2, p / 2);
    m.position.y = lerp(m.userData.y1, m.userData.y2, p / 2);
    MAT.line.opacity = 1 - erase;
  }

  // Stylus + carriage follow the path.
  const [sx, sy] = stylusPos(t);
  stylus.position.set(sx, sy, -0.2);
  carriage.position.set(sx, sy, -0.45);

  // Pulleys stay round and facing the camera (no in-plane spin — a plain
  // disc spinning in-plane would show nothing anyway).

  // Powder dust kicked up along the ground line (beat 4).
  dust.forEach((d, i) => {
    const on = ss(seg(t, 30 + i * 0.5, 30.5 + i * 0.5)) * (1 - ss(seg(t, 36, 38)));
    d.visible = on > 0.02;
    d.material.opacity = 0.8 * on;
    d.position.set(-2 + i * 0.45, -1.5 + 0.3 * on + 0.15 * Math.sin(i * 2.1), 0.4);
  });

  // Knobs: left turns for horizontal moves, right for vertical, both for diagonals.
  const leftTurn = 3 * ss(seg(t, 1, 9))
    + 4 * ss(seg(t, 20.2, 21.8)) + 2 * ss(seg(t, 23.4, 26.6));
  const rightTurn = 4 * (ss(seg(t, 21.8, 23.4)) + ss(seg(t, 26.6, 28.2)) + ss(seg(t, 28.2, 29.6)))
    + 2 * ss(seg(t, 23.4, 26.6)) + 3 * ss(seg(t, 30, 36));
  knobL.rotation.z = -leftTurn;
  knobR.rotation.z = -rightTurn;

  // Hand at the left knob (beat 1 only), wiggling as the knob turns.
  const handA = ss(seg(t, 0, 0.5)) * (1 - ss(seg(t, 9, 10)));
  hand.visible = handA > 0.02;
  hand.rotation.z = 0.25 + 0.08 * Math.sin(t * 3) * handA;
  MAT.skin.opacity = handA;

  // Shake: flip over about the toy's own centre (local y=-1.75, scaled 0.92
  // -> world -1.61), wobble, flip back. toy.position.y = -3.22*flip keeps the
  // centre at world y=-1.61 so the flipped toy spans the same vertical
  // range as before (bottom edge just above the table) and never covers
  // the title/pills.
  toy.rotation.x = Math.PI * flip;
  toy.rotation.z = 0.08 * Math.sin(t * 14) * ss(seg(t, 52, 53)) * (1 - ss(seg(t, 56, 57)));
  toy.position.y = -3.22 * flip;
  toy.position.x = 0.15 * Math.sin(t * 11) * ss(seg(t, 52, 53)) * (1 - ss(seg(t, 56, 57)));

  // Camera: push in for the scrape close-up (beat 4).
  const cz = keysAt(CAMZ_KEYS, t);
  camera.position.set(0, -0.5, cz);
  camera.lookAt(0, -1.5, 0);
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
