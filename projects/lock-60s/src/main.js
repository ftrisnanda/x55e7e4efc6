// "How a Lock Actually Works" — 60 s film
// (Three.js / Lemo format, original code). A wooden door with a big brass
// pin-tumbler lock, shown as a cutaway: a key slides in, the wrong key
// leaves pins crossing the cut line so the plug cannot turn, the right
// key lines every pin up exactly on the cut line, the plug turns, the
// bolt slides back and the door swings open. Units are metres-ish.
// X = across, Y = up, Z = toward camera. Deterministic: render(t) only.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// ---------------------------------------------------------------- helpers
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ss = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const eio = x => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };

const W = 1080, H = 1920;
const INK = '#2b2620', INK_SOFT = 'rgba(43,38,32,0.72)';
const ACCENT = '#ff7a2f', TEAL = '#1f8a70', BLUE = '#2f7fc1', GREEN = '#2e9e4f';
const DUR = 60;

// Lock geometry (world coords; plug centre (0, 4.2), shear/cut line y=7.2)
const PLUG_C = { x: 0, y: 4.8 };
const CUT_Y = 7.8;
const CH_X = [-1.6, -0.8, 0, 0.8, 1.6];
const KEY_PIN_LEN = [1.6, 2.2, 1.8, 2.4, 1.9];   // varied -> varied right-key teeth
const DRIVER_LEN = 1.6;
const REST_BOT = 4.5;                              // key-pin bottom with no key in
const WRONG_DELTA = [-0.7, 0.5, -0.4, 0.8, -0.6];  // wrong-key pin-top offset vs cut line
const BLADE_TOP = 4.975;                           // key blade top surface
const SPRING_TOP = 10.6;
const plugEdgeY = x => PLUG_C.y + Math.sqrt(Math.max(0, 3.4 * 3.4 - x * x));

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
const sky = new THREE.HemisphereLight(0xfff6e0, 0x8a7a5a, 0.9);
scene.add(sky);
const fill = new THREE.DirectionalLight(0xcfe4ff, 0.7);
fill.position.set(-8, 6, 12);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  wall: new THREE.MeshStandardMaterial({ color: 0xf3e3bd, roughness: 1 }),
  floor: new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.9 }),
  floorDark: new THREE.MeshStandardMaterial({ color: 0x6e4522, roughness: 0.9 }),
  wood: new THREE.MeshStandardMaterial({ color: 0x9a6b3f, roughness: 0.85 }),
  woodDark: new THREE.MeshStandardMaterial({ color: 0x7a4e28, roughness: 0.9 }),
  woodPanel: new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.9 }),
  frame: new THREE.MeshStandardMaterial({ color: 0xe8d9b0, roughness: 0.9 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd4a437, roughness: 0.35, metalness: 0.65 }),
  brassDark: new THREE.MeshStandardMaterial({ color: 0xa67c2e, roughness: 0.45, metalness: 0.6 }),
  plugSteel: new THREE.MeshStandardMaterial({ color: 0xb9c4cc, roughness: 0.35, metalness: 0.7 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.5, metalness: 0.5 }),
  keyPin: new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.35, metalness: 0.7 }),
  driverPin: new THREE.MeshStandardMaterial({ color: 0x8fa3b0, roughness: 0.35, metalness: 0.7 }),
  spring: new THREE.MeshStandardMaterial({ color: 0xe5482f, roughness: 0.5, metalness: 0.3 }),
  slot: new THREE.MeshStandardMaterial({ color: 0x2e2118, roughness: 1 }),
  keyWrong: new THREE.MeshStandardMaterial({ color: 0x7d8ea0, roughness: 0.35, metalness: 0.7 }),
  keyRight: new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.3, metalness: 0.75 }),
  bolt: new THREE.MeshStandardMaterial({ color: 0xc9973a, roughness: 0.35, metalness: 0.65 }),
  gardenSky: new THREE.MeshBasicMaterial({ color: 0x9fd8f2 }),
  gardenGround: new THREE.MeshStandardMaterial({ color: 0x5da24a, roughness: 1 }),
  gardenHill: new THREE.MeshStandardMaterial({ color: 0x4c8a3e, roughness: 1 }),
  sunDisc: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
  flower: new THREE.MeshStandardMaterial({ color: 0xff6b9d, roughness: 0.7 }),
  flower2: new THREE.MeshStandardMaterial({ color: 0xffd23e, roughness: 0.7 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x7a4a21, roughness: 1 }),
  cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
  mat: new THREE.MeshStandardMaterial({ color: 0xc65a3a, roughness: 1 }),
  matStripe: new THREE.MeshStandardMaterial({ color: 0xf2e3c6, roughness: 1 }),
  sparkle: new THREE.MeshBasicMaterial({ color: 0xffd23e, transparent: true, opacity: 0, depthWrite: false }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }
function cylZ(r, depth, mat, segN = 40) {
  const m = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, depth, segN), mat));
  m.rotation.x = Math.PI / 2;
  return m;
}

// ---------------------------------------------------------------- wall, floor, frame, garden (fixed; door swings in front)
{
  // Wall strips left / right / above the doorway (wider than the frame:
  // at z=-0.6 perspective makes the frame wider than at z=0, so a strip
  // exactly 16.26 wide would leave a sliver of garden showing at the edges).
  const wl = box(1.6, 28.9, 0.6, MAT.wall); wl.position.set(-7.65, 3, -0.6); world.add(wl);
  const wr = box(1.8, 28.9, 0.6, MAT.wall); wr.position.set(7.55, 3, -0.6); world.add(wr);
  const wt = box(17.2, 4.5, 0.6, MAT.wall); wt.position.set(0, 15.2, -0.6); world.add(wt);
  // Floor strip at the bottom.
  const fl = box(17.2, 2.5, 0.6, MAT.floor); fl.position.set(0, -10.2, -0.6); world.add(fl);
  const flLine = box(17.2, 0.12, 0.62, MAT.floorDark); flLine.position.set(0, -9.0, -0.6); world.add(flLine);
  // Door frame: top + left + right jambs.
  const jt = box(14.6, 0.8, 0.9, MAT.frame); jt.position.set(-0.5, 13.4, -0.1); world.add(jt);
  const jl = box(0.7, 22.8, 0.9, MAT.frame); jl.position.set(-7.35, 2, -0.1); world.add(jl);
  const jr = box(1.0, 22.8, 0.9, MAT.frame); jr.position.set(6.5, 2, -0.1); world.add(jr);
  // Dark bolt hole in the right jamb.
  const hole = box(0.3, 0.9, 0.95, MAT.slot); hole.position.set(6.35, 4.8, -0.1); world.add(hole);
}
// Bright garden behind the door (revealed when it opens).
{
  const g = new THREE.Group(); g.position.z = -1.5; world.add(g);
  const skyP = new THREE.Mesh(new THREE.PlaneGeometry(15, 12), MAT.gardenSky);
  skyP.position.set(-0.5, 7, 0); g.add(skyP);
  const sunD = new THREE.Mesh(new THREE.CircleGeometry(1.0, 24), MAT.sunDisc);
  sunD.position.set(3.5, 10, 0.1); g.add(sunD);
  const cloudG = new THREE.Group();
  for (let i = 0; i < 3; i++) {
    const c = new THREE.Mesh(new THREE.SphereGeometry(0.7 - Math.abs(i - 1) * 0.18, 12, 8), MAT.cloud);
    c.position.set((i - 1) * 0.8, (i % 2) * 0.15, 0); c.scale.y = 0.55; cloudG.add(c);
  }
  cloudG.position.set(-3.5, 10.5, 0.1); g.add(cloudG);
  const hill = new THREE.Mesh(new THREE.CircleGeometry(4.5, 24), MAT.gardenHill);
  hill.position.set(-4.5, -3.5, 0); hill.scale.y = 0.45; g.add(hill);
  const hill2 = new THREE.Mesh(new THREE.CircleGeometry(4.0, 24), MAT.gardenHill);
  hill2.position.set(4.0, -4.0, 0); hill2.scale.y = 0.4; g.add(hill2);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(15, 8), MAT.gardenGround);
  ground.position.set(-0.5, -5.5, 0); g.add(ground);
  // Flowers.
  for (const [x, y, m] of [[-5, -4.5, MAT.flower], [-3.2, -6.5, MAT.flower2], [-1, -5, MAT.flower], [1.5, -6.8, MAT.flower], [3.8, -4.8, MAT.flower2], [5.2, -6.2, MAT.flower]]) {
    const stem = box(0.08, 1.0, 0.05, MAT.leaf); stem.position.set(x, y + 0.5, 0.05); g.add(stem);
    const f = new THREE.Mesh(new THREE.SphereGeometry(0.28, 10, 8), m);
    f.position.set(x, y + 1.1, 0.05); g.add(f);
  }
  // Little tree.
  const trunk = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.24, 1.6, 8), MAT.trunk));
  trunk.position.set(5.6, -2.2, 0); g.add(trunk);
  const leaves = shadowed(new THREE.Mesh(new THREE.SphereGeometry(1.1, 10, 8), MAT.leaf));
  leaves.position.set(5.6, -0.6, 0); g.add(leaves);
}

// ---------------------------------------------------------------- the door (swings open on its left hinge, 45.5-50 s)
// doorGroup origin = hinge at world (-7, 0, 0); children use door-local
// coords (local x = world x + 7, local y = world y).
const doorGroup = new THREE.Group();
doorGroup.position.set(-7, 0, 0);
world.add(doorGroup);
const DL = (wx) => wx + 7; // world x -> door-local x
{
  const panel = box(13, 22, 0.5, MAT.wood);
  panel.position.set(6.5, 2, 0); doorGroup.add(panel);
  // Recessed lower panels.
  for (const lx of [3.4, 9.6]) {
    const p = box(4.4, 5.0, 0.08, MAT.woodPanel);
    p.position.set(lx, -3.5, 0.28); doorGroup.add(p);
    const rim = box(4.7, 5.3, 0.04, MAT.woodDark);
    rim.position.set(lx, -3.5, 0.26); doorGroup.add(rim);
  }
  // Wood-grain strips flanking the lock.
  for (const lx of [1.3, 12.0]) {
    const g = box(0.14, 9.5, 0.06, MAT.woodDark);
    g.position.set(lx, 6.5, 0.28); doorGroup.add(g);
  }
}
// Welcome mat at the foot of the door (fixed to the floor, not the door).
{
  const mat = box(5.5, 1.0, 0.15, MAT.mat);
  mat.position.set(0, -10.3, 0.2); world.add(mat);
  const stripe = box(5.1, 0.18, 0.16, MAT.matStripe);
  stripe.position.set(0, -10.3, 0.2); world.add(stripe);
}

// ---------------------------------------------------------------- the lock (child of the door)
// Housing: big brass disc; plug: steel disc that turns; chambers above.
const lockGroup = new THREE.Group();
doorGroup.add(lockGroup);
const housing = cylZ(4.8, 1.0, MAT.brass);
housing.position.set(DL(0), 6.2, 0.3); lockGroup.add(housing);
const housingRing = new THREE.Mesh(new THREE.TorusGeometry(4.8, 0.16, 10, 48), MAT.brassDark);
housingRing.position.set(DL(0), 6.2, 0.82); lockGroup.add(housingRing);
// Chamber slots (dark vertical slots cut through housing + plug top).
for (const x of CH_X) {
  const s = box(0.62, 6.0, 0.2, MAT.slot);
  s.position.set(DL(x), 7.6, 0.92); lockGroup.add(s);
}
// Cut line: dashed segments across the plug top (red -> green when aligned).
const cutSegs = [];
for (let i = 0; i < 10; i++) {
  const m = new THREE.MeshStandardMaterial({ color: 0xe5482f, roughness: 0.5, emissive: 0xe5482f, emissiveIntensity: 0.25 });
  const s = box(0.5, 0.1, 0.12, m);
  s.position.set(DL(-3.06 + i * 0.68), CUT_Y, 1.3);
  lockGroup.add(s); cutSegs.push(s);
}

// Plug group: plug disc + keyway + keys + key pins (rotates to unlock).
const plugGroup = new THREE.Group();
plugGroup.position.set(DL(PLUG_C.x), PLUG_C.y, 0);
lockGroup.add(plugGroup);
{
  const disc = cylZ(3.4, 1.15, MAT.plugSteel);
  disc.position.set(0, 0, 0.35); plugGroup.add(disc);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.1, 10, 48), MAT.steelDark);
  ring.position.set(0, 0, 0.95); plugGroup.add(ring);
  // Keyway slot across the plug face.
  const kw = box(6.6, 0.5, 0.2, MAT.slot);
  kw.position.set(0, 0, 0.92); plugGroup.add(kw);
}

// Keys: blade + teeth + bow. Built in plug-local coords (plug centre = 0,0),
// fully inserted at group x = 0; sliding out = group x -5.5.
function makeKey(mat, toothTops) {
  const k = new THREE.Group();
  const blade = box(7.8, 0.35, 0.28, mat);
  blade.position.set(-1.7, 0, 1.0); k.add(blade);
  for (let i = 0; i < 5; i++) {
    const h = Math.max(0.08, toothTops[i] - BLADE_TOP);
    const tooth = box(0.7, h, 0.3, mat);
    tooth.position.set(CH_X[i], BLADE_TOP - PLUG_C.y + h / 2, 1.0);
    k.add(tooth);
  }
  const bow = cylZ(0.95, 0.26, mat, 28);
  bow.position.set(-6.3, 0, 1.0); k.add(bow);
  const bowHole = cylZ(0.42, 0.3, MAT.slot, 20);
  bowHole.position.set(-6.3, 0, 1.0); k.add(bowHole);
  return k;
}
const wrongToothTops = WRONG_DELTA.map((d, i) => CUT_Y + d - KEY_PIN_LEN[i]);
// Right key: tooth top = key-pin bottom when aligned = CUT_Y - len_i.
const rightTops = KEY_PIN_LEN.map(l => CUT_Y - l);
const keyWrong = makeKey(MAT.keyWrong, wrongToothTops);
const keyRight = makeKey(MAT.keyRight, rightTops);
plugGroup.add(keyWrong);
plugGroup.add(keyRight);

// Key pins (children of the plug: they turn with it).
const keyPins = [];
for (let i = 0; i < 5; i++) {
  const p = box(0.5, KEY_PIN_LEN[i], 0.55, MAT.keyPin);
  p.position.set(CH_X[i], 0, 1.0);
  plugGroup.add(p); keyPins.push(p);
}
// Driver pins + springs (children of the housing: they stay put).
// A spring is a real helix tube (unit height 1.0), scaled to its span.
class HelixCurve extends THREE.Curve {
  getPoint(u) {
    const turns = 6, r = 0.22;
    const a = u * turns * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * r, u, Math.sin(a) * r);
  }
}
const driverPins = [];
const springs = [];
for (let i = 0; i < 5; i++) {
  const p = box(0.5, DRIVER_LEN, 0.55, MAT.driverPin);
  p.position.set(DL(CH_X[i]), 0, 1.0);
  lockGroup.add(p); driverPins.push(p);
  const g = new THREE.Group();
  const coil = shadowed(new THREE.Mesh(
    new THREE.TubeGeometry(new HelixCurve(), 120, 0.05, 6, false), MAT.spring));
  g.add(coil);
  g.position.set(DL(CH_X[i]), 0, 1.0);
  lockGroup.add(g); springs.push(g);
}

// Bolt (child of the door; slides back 43-46 s, then the door opens).
const boltGroup = new THREE.Group();
doorGroup.add(boltGroup);
{
  const housingBox = box(1.7, 1.1, 0.35, MAT.brassDark);
  housingBox.position.set(DL(5.0), 4.8, 0.35); boltGroup.add(housingBox);
}
const bolt = box(2.0, 0.7, 0.5, MAT.bolt);
bolt.position.set(DL(5.9), 4.8, 0.45);
boltGroup.add(bolt);

// Sparkles when the pins line up (34.5-37 s).
const sparkles = [];
for (let i = 0; i < 5; i++) {
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), MAT.sparkle.clone());
  s.position.set(DL(CH_X[i]), CUT_Y + 0.9, 1.35);
  lockGroup.add(s); sparkles.push(s);
}

// ---------------------------------------------------------------- pin heights vs time
// Returns key-pin top (world y) for each chamber at time t.
function keyPinTops(t) {
  const rest = KEY_PIN_LEN.map(l => REST_BOT + l);
  const wrong = WRONG_DELTA.map(d => CUT_Y + d);
  const right = KEY_PIN_LEN.map(() => CUT_Y);
  if (t < 2) return rest;
  if (t < 4) { const p = ss(seg(t, 2, 4)); return rest.map((r, i) => lerp(r, wrong[i], p)); }
  if (t < 30) return wrong;
  if (t < 31.5) { const p = ss(seg(t, 30, 31.5)); return wrong.map((w, i) => lerp(w, rest[i], p)); }
  if (t < 33.5) { const p = ss(seg(t, 31.5, 33.5)); return rest.map((r, i) => lerp(r, right[i], p)); }
  return right;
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
  { t0: 0.3, t1: 10.2, text: 'A LOCKED DOOR', sub: 'What is inside the lock?', accent: '#e5482f' },
  { t0: 10.4, t1: 20.2, text: 'INSIDE: TINY PINS', sub: 'Key pins, driver pins, springs!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'THE WRONG KEY', sub: 'The pins block the turn!', accent: '#e5482f' },
  { t0: 30.4, t1: 40.2, text: 'THE RIGHT KEY', sub: 'Every pin lines up!', accent: GREEN },
  { t0: 40.4, t1: 50.2, text: 'THE PLUG TURNS', sub: 'The bolt slides back!', accent: ACCENT },
  { t0: 50.4, t1: 60, text: 'A KEY IS A CODE', sub: 'The pins read it!', accent: GREEN },
];
// World -> screen px (camera fixed: half-width 8.13, y -11.46..17.46).
const sx = wx => (wx + 8.13) / 16.26 * 1080;
const sy = wy => (17.46 - wy) / 28.92 * 1920;
function partLabel(text, wx, wy, a) {
  ctx.globalAlpha = a;
  ctx.font = '700 25px Inter, system-ui, sans-serif';
  const w = ctx.measureText(text).width + 24;
  const x = 18, y = wy - 17;
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.beginPath(); ctx.roundRect(x, y, w, 34, 10); ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillText(text, x + 12, y + 25);
  ctx.strokeStyle = 'rgba(43,38,32,0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + w + 4, y + 17); ctx.lineTo(wx - 8, wy); ctx.stroke();
  ctx.globalAlpha = 1;
}
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('H O W  A  L O C K  A C T U A L L Y  W O R K S', W / 2, 92);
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
  // Part labels during beat 2 (left side, leader lines to chamber -1.6).
  const pa = eio(seg(t, 10.6, 11.2)) * (1 - seg(t, 19.6, 20.2));
  if (pa > 0.01) {
    partLabel('SPRING', sx(-1.6), sy(10.3), pa);
    partLabel('DRIVER PIN', sx(-1.6), sy(8.6), pa);
    partLabel('KEY PIN', sx(-1.6), sy(6.8), pa);
  }
  // CUT LINE tag during beats 3-4.
  const ca = eio(seg(t, 20.4, 21)) * (1 - seg(t, 39.6, 40.2));
  if (ca > 0.01) {
    ctx.globalAlpha = ca;
    ctx.font = '700 25px Inter, system-ui, sans-serif';
    const txt = 'CUT LINE';
    const w = ctx.measureText(txt).width + 24;
    const x = sx(3.55), y = sy(CUT_Y) - 17;
    ctx.fillStyle = 'rgba(229,72,47,0.95)';
    ctx.beginPath(); ctx.roundRect(x, y, w, 34, 10); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.fillText(txt, x + 12, y + 25);
    ctx.globalAlpha = 1;
  }
  // Red pulsing ring around the plug while the wrong key is stuck (20.4-30 s).
  const ra = ss(seg(t, 20.4, 21)) * (1 - ss(seg(t, 29.5, 30.2)));
  if (ra > 0.01) {
    const pulse = 0.55 + 0.35 * Math.sin(t * 5);
    ctx.globalAlpha = ra * pulse;
    ctx.strokeStyle = '#e5482f'; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(sx(0), sy(PLUG_C.y), 245, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // Green ring once the pins line up (34-40 s).
  const ga = ss(seg(t, 34, 34.6)) * (1 - ss(seg(t, 39.6, 40.2)));
  if (ga > 0.01) {
    ctx.globalAlpha = ga;
    ctx.strokeStyle = GREEN; ctx.lineWidth = 9;
    ctx.beginPath(); ctx.arc(sx(0), sy(PLUG_C.y), 245, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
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
  const tops = keyPinTops(t);

  // Keys slide in / out (out = -7.5 so the tip starts clear of the housing).
  const wrongX = t < 2 ? -7.5 : t < 30 ? 0 : t < 31.5 ? lerp(0, -7.5, ss(seg(t, 30, 31.5))) : -7.5;
  const rightX = t < 31.5 ? -7.5 : t < 33.5 ? lerp(-7.5, 0, ss(seg(t, 31.5, 33.5))) : 0;
  keyWrong.position.x = wrongX;
  keyRight.position.x = rightX;
  keyWrong.visible = wrongX > -7.4;
  keyRight.visible = rightX > -7.4;

  // Key pins follow the key (plug-local y = top - centre - len/2).
  for (let i = 0; i < 5; i++) {
    keyPins[i].position.y = tops[i] - PLUG_C.y - KEY_PIN_LEN[i] / 2;
  }
  // Driver pins rest on the key pins; after the plug turns they rest on
  // the plug's round edge instead.
  const turnP = ss(seg(t, 40.5, 44.5));
  for (let i = 0; i < 5; i++) {
    const restBot = lerp(tops[i], plugEdgeY(CH_X[i]), turnP);
    driverPins[i].position.y = restBot + DRIVER_LEN / 2;
    const sTop = SPRING_TOP, sBot = restBot + DRIVER_LEN;
    springs[i].position.y = sBot;
    springs[i].scale.y = Math.max(0.2, (sTop - sBot) / 1.0);
  }

  // Cut line: red while blocked, green once aligned (34 s on).
  const aligned = ss(seg(t, 34, 34.8));
  for (const s of cutSegs) {
    s.material.color.setHex(aligned > 0.5 ? 0x2e9e4f : 0xe5482f);
    s.material.emissive.setHex(aligned > 0.5 ? 0x2e9e4f : 0xe5482f);
    s.material.emissiveIntensity = 0.25 + 0.45 * aligned;
  }

  // Plug: shake while the wrong key is stuck, then turn to unlock.
  const shakeEnv = ss(seg(t, 22, 22.6)) * (1 - ss(seg(t, 28.5, 29.5)));
  const shake = 0.045 * Math.sin(t * 25) * shakeEnv;
  plugGroup.rotation.z = turnP * (65 * Math.PI / 180) + shake;

  // Sparkles when the pins line up.
  const sp = ss(seg(t, 34.5, 35)) * (1 - ss(seg(t, 36.2, 37)));
  sparkles.forEach((s, i) => {
    s.material.opacity = sp * (0.5 + 0.5 * Math.sin(t * 6 + i * 1.7));
    s.scale.setScalar(0.7 + 0.5 * Math.sin(t * 6 + i));
    s.visible = sp > 0.02;
  });

  // Bolt slides back (43-46 s).
  bolt.position.x = DL(5.9 - 2.2 * ss(seg(t, 43, 46)));

  // Door swings open toward the viewer (45.5-50 s). -0.70 rad keeps the
  // door's top corner inside the frame (at -0.95 it poked above the top).
  doorGroup.rotation.y = -0.70 * ss(seg(t, 45.5, 50));

  // Camera: fixed on the door, everything fully in frame.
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
