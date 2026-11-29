// "How a Toaster Toasts Bread" — 60 s film (Three.js / Lemo format, original code).
// Cutaway toaster on a kitchen counter: bread drops in -> nichrome wires
// glow -> bimetallic-strip timer bends -> spring pops the toast up ->
// golden toast (Maillard) -> toast on a plate. Units are metres-ish.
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
const FOV = 50;

// Toaster geometry constants.
const BODY_W = 5.6, BODY_H = 4.0, BODY_D = 2.6;   // chrome body, counter y=0 .. 4.0
const BREAD_W = 2.6, BREAD_H = 2.6;              // slice
const DOWN_Y = 2.2, UP_Y = 5.05, HOVER_Y = 7.4;   // bread centre heights
const PLATE_X = 4.1, PLATE_Y = 1.55;             // toast resting spot, beat 6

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
// Warm glow light inside the toaster (ramps with the wires).
const glowLight = new THREE.PointLight(0xff6a1f, 0, 9, 1.6);
glowLight.position.set(0, 2.2, 0);
scene.add(glowLight);

// ---------------------------------------------------------------- materials
const MAT = {
  wall: new THREE.MeshStandardMaterial({ color: 0xf7ead2, roughness: 0.95 }),
  counter: new THREE.MeshStandardMaterial({ color: 0xa9743f, roughness: 0.85 }),
  counterEdge: new THREE.MeshStandardMaterial({ color: 0x8a5a28, roughness: 0.85 }),
  chrome: new THREE.MeshStandardMaterial({ color: 0xd7dde3, roughness: 0.25, metalness: 0.9 }),
  chromeDark: new THREE.MeshStandardMaterial({ color: 0x6a7076, roughness: 0.4, metalness: 0.8 }),
  slotDark: new THREE.MeshStandardMaterial({ color: 0x2b2620, roughness: 0.9 }),
  frontGlass: new THREE.MeshStandardMaterial({ color: 0xbfd9e8, roughness: 0.1, metalness: 0.2, transparent: true, opacity: 0.14 }),
  mica: new THREE.MeshStandardMaterial({ color: 0xd8cdb8, roughness: 0.9 }),
  nichrome: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.45, metalness: 0.7, emissive: 0xff3300, emissiveIntensity: 0 }),
  crumb: new THREE.MeshStandardMaterial({ color: 0xffe9b0, roughness: 0.9 }),
  crust: new THREE.MeshStandardMaterial({ color: 0xc98a3e, roughness: 0.9 }),
  toastSpot: new THREE.MeshBasicMaterial({ color: 0xb06a1e, transparent: true, opacity: 0 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.45, metalness: 0.6 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.5, metalness: 0.6 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.35, metalness: 0.8 }),
  spring: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.5, metalness: 0.4 }),
  dialFace: new THREE.MeshStandardMaterial({ color: 0xfff8e8, roughness: 0.7 }),
  dialRed: new THREE.MeshStandardMaterial({ color: 0xe5482f, roughness: 0.6 }),
  plate: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.35 }),
  butter: new THREE.MeshStandardMaterial({ color: 0xffd23e, roughness: 0.6 }),
  mug: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.6 }),
  mugCoffee: new THREE.MeshStandardMaterial({ color: 0x5a3a22, roughness: 0.4 }),
  windowBlue: new THREE.MeshStandardMaterial({ color: 0x9fd4f0, roughness: 0.6 }),
  windowFrame: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.7 }),
  sunDisc: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
  steam: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  pot: new THREE.MeshStandardMaterial({ color: 0xc25a3a, roughness: 0.9 }),
};
const CRUMB_PALE = new THREE.Color(0xffe9b0), CRUMB_GOLD = new THREE.Color(0xe09a2e);
const CRUST_PALE = new THREE.Color(0xc98a3e), CRUST_GOLD = new THREE.Color(0x8a5420);
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }
const _up = new THREE.Vector3();
function setStrut(mesh, p1, p2) {
  const d = new THREE.Vector3().subVectors(p2, p1);
  const len = d.length();
  mesh.position.copy(p1).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(_up.set(0, 1, 0), d.normalize());
  mesh.scale.set(1, len, 1);
}

// ---------------------------------------------------------------- kitchen dressing (static)
// Back wall + wooden counter.
{
  const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 14), MAT.wall);
  back.position.set(0, 6, -2.2); back.receiveShadow = true; world.add(back);
  const counterTop = box(16, 0.35, 5.2, MAT.counter);
  counterTop.position.set(0, -0.18, 0.2); world.add(counterTop);
  const edge = box(16, 0.12, 0.12, MAT.counterEdge);
  edge.position.set(0, -0.05, 2.75); world.add(edge);
}
// Window with sun, upper left (in frame at the wide camera).
{
  const win = new THREE.Group();
  const pane = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.0), MAT.windowBlue);
  win.add(pane);
  const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(0.5, 24), MAT.sunDisc);
  sunDisc.position.set(-0.55, 0.6, 0.02); win.add(sunDisc);
  for (const [w, h, x, y] of [[2.9, 0.18, 0, 1.59], [2.9, 0.18, 0, -1.59], [0.18, 3.36, -1.36, 0], [0.18, 3.36, 1.36, 0], [2.9, 0.14, 0, 0], [0.14, 3.36, 0, 0]]) {
    const f = box(w, h, 0.08, MAT.windowFrame); f.position.set(x, y, 0.05); win.add(f);
  }
  win.position.set(-3.2, 8.4, -2.1);
  world.add(win);
}
// Wall shelf with jars, upper right (fills the space above the toaster).
{
  const shelf = box(2.8, 0.16, 1.0, MAT.counter);
  shelf.position.set(3.0, 7.4, -1.4); shelf.castShadow = false; world.add(shelf);
  const jarCols = [0xe8590c, 0x2f7fc1, 0x3e8e4f];
  jarCols.forEach((c, i) => {
    const jar = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.85, 12),
      new THREE.MeshStandardMaterial({ color: c, roughness: 0.5 })));
    jar.position.set(2.1 + i * 0.9, 7.9, -1.4); jar.castShadow = false; world.add(jar);
    const lid = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.14, 12), MAT.chromeDark));
    lid.position.set(2.1 + i * 0.9, 8.38, -1.4); lid.castShadow = false; world.add(lid);
  });
}
// Kitchen cabinets below the counter (fills the bottom of the frame).
{
  const cab = box(16, 3.2, 0.3, new THREE.MeshStandardMaterial({ color: 0xefe3c8, roughness: 0.9 }));
  cab.position.set(0, -1.95, 2.1); world.add(cab);
  for (let i = 0; i < 4; i++) {
    const door = box(3.4, 2.6, 0.08, new THREE.MeshStandardMaterial({ color: 0xf7ead2, roughness: 0.9 }));
    door.position.set(-6 + i * 4, -1.95, 2.28); world.add(door);
    const knob = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), MAT.steelDark));
    knob.position.set(-4.6 + i * 4, -1.95, 2.35); world.add(knob);
  }
}
// Mug (left) — no plant on the counter (it collided with the plate beat).
{
  const mug = new THREE.Group();
  const cup = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.48, 1.1, 18), MAT.mug));
  cup.position.y = 0.55; mug.add(cup);
  const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.48, 18), MAT.mugCoffee);
  coffee.rotation.x = -Math.PI / 2; coffee.position.y = 1.06; mug.add(coffee);
  const handle = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.09, 8, 16, Math.PI), MAT.mug));
  handle.position.set(0.55, 0.55, 0); handle.rotation.z = -Math.PI / 2; mug.add(handle);
  mug.position.set(-3.7, 0, 0.9); world.add(mug);
}

// ---------------------------------------------------------------- toaster body (cutaway: transparent front)
// Side walls, back wall, top rim flanking the slot, base, feet.
const toaster = new THREE.Group();
world.add(toaster);
{
  for (const sx of [-1, 1]) {
    const side = box(0.22, BODY_H, BODY_D, MAT.chrome);
    side.position.set(sx * (BODY_W / 2 - 0.11), BODY_H / 2, 0); toaster.add(side);
  }
  const backWall = box(BODY_W, BODY_H, 0.22, MAT.chrome);
  backWall.position.set(0, BODY_H / 2, -BODY_D / 2 + 0.11); toaster.add(backWall);
  // Warm interior back panel so the cutaway reads warm, not grey steel.
  const innerBack = new THREE.Mesh(new THREE.PlaneGeometry(BODY_W - 0.5, BODY_H - 0.5),
    new THREE.MeshStandardMaterial({ color: 0xefe0c0, roughness: 0.95 }));
  innerBack.position.set(0, BODY_H / 2, -BODY_D / 2 + 0.25); toaster.add(innerBack);
  const base = box(BODY_W, 0.3, BODY_D, MAT.chromeDark);
  base.position.set(0, 0.15, 0); toaster.add(base);
  // Top rim: two rails flanking the slot (slot runs along x).
  for (const sz of [-1, 1]) {
    const rim = box(BODY_W, 0.22, 0.75, MAT.chrome);
    rim.position.set(0, BODY_H - 0.11, sz * 0.95); toaster.add(rim);
  }
  const slot = box(4.6, 0.1, 0.6, MAT.slotDark);
  slot.position.set(0, BODY_H - 0.02, 0); toaster.add(slot);
  // Transparent front panel + chrome frame bars.
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(BODY_W - 0.5, BODY_H - 0.5), MAT.frontGlass);
  glass.position.set(0, BODY_H / 2, BODY_D / 2 - 0.05); toaster.add(glass);
  for (const [w, h, x, y] of [[BODY_W, 0.22, 0, BODY_H - 0.11], [BODY_W, 0.22, 0, 0.11], [0.22, BODY_H, -BODY_W / 2 + 0.11, BODY_H / 2], [0.22, BODY_H, BODY_W / 2 - 0.11, BODY_H / 2]]) {
    const f = box(w, h, 0.1, MAT.chrome); f.position.set(x, y, BODY_D / 2 - 0.02); toaster.add(f);
  }
  // Feet + crumb-tray handle.
  for (const [fx, fz] of [[-2.3, -0.9], [2.3, -0.9], [-2.3, 0.9], [2.3, 0.9]]) {
    const foot = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.22, 10), MAT.steelDark));
    foot.position.set(fx, -0.05, fz); toaster.add(foot);
  }
  const tray = box(1.4, 0.18, 0.1, MAT.steelDark);
  tray.position.set(-1.6, 0.45, BODY_D / 2 + 0.02); toaster.add(tray);
}

// ---------------------------------------------------------------- mica boards + nichrome zigzag wires
// Cutaway rule: the FRONT board is removed (cut away) so the bread is
// visible; only the front WIRES remain, crossing the bread's face.
// The back board + back wires stay, visible around the bread's edges.
const wireMeshes = [];
function makeWireRun(z) {
  // Serpentine wire (no board): 5 horizontal runs + links, held by two posts.
  const wireGeo = new THREE.CylinderGeometry(0.05, 0.05, 1, 8);
  const g = new THREE.Group();
  const ys = [0.9, 1.45, 2.0, 2.55, 3.1];
  let prev = null;
  ys.forEach((y, i) => {
    const x0 = i % 2 === 0 ? -1.35 : 1.35;
    const x1 = -x0;
    const run = new THREE.Mesh(wireGeo, MAT.nichrome);
    run.castShadow = true;
    setStrut(run, new THREE.Vector3(x0, y, z), new THREE.Vector3(x1, y, z));
    g.add(run); wireMeshes.push(run);
    if (prev) {
      const link = new THREE.Mesh(wireGeo, MAT.nichrome);
      link.castShadow = true;
      setStrut(link, prev, new THREE.Vector3(x0, y, z));
      g.add(link); wireMeshes.push(link);
    }
    prev = new THREE.Vector3(x1, y, z);
  });
  for (const px of [-1.45, 1.45]) {
    const post = box(0.1, 2.6, 0.1, MAT.steelDark);
    post.position.set(px, 2.0, z); g.add(post);
  }
  world.add(g);
  return g;
}
function makeBoard(z) {
  // Back board only: pale mica slab with the serpentine wire on its
  // bread-facing side.
  const g = new THREE.Group();
  const board = box(3.2, 3.4, 0.12, MAT.mica);
  board.position.set(0, 2.0, z); g.add(board);
  world.add(g);
  return g;
}
makeBoard(-0.55);
makeWireRun(-0.43); // back wires, just in front of the back board
makeWireRun(0.45);  // front wires, crossing the bread's face (cutaway)
// Heat waves rising between the wires and the bread (thin wavy bars).
const heatWaves = [];
for (let i = 0; i < 5; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.7, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0 }));
  m.position.set(-1.6 + i * 0.8, 2.2, 0.95);
  world.add(m); heatWaves.push(m);
}

// ---------------------------------------------------------------- bread slice + carriage + spring
const bread = new THREE.Group();
world.add(bread);
{
  const crustBox = box(BREAD_W + 0.14, BREAD_H + 0.14, 0.4, MAT.crust);
  bread.add(crustBox);
  const crumbBox = box(BREAD_W - 0.18, BREAD_H - 0.18, 0.46, MAT.crumb);
  bread.add(crumbBox);
  // Toast spots that fade in as it browns.
  const spotPos = [[-0.7, 0.6, 0.32], [0.6, -0.4, 0.32], [0.1, 0.9, 0.30]];
  bread.userData.spots = [];
  for (const [sx, sy, r] of spotPos) {
    const s = new THREE.Mesh(new THREE.CircleGeometry(r, 14), MAT.toastSpot.clone());
    s.position.set(sx, sy, 0.26); bread.add(s); bread.userData.spots.push(s);
  }
}
const carriage = new THREE.Group();
world.add(carriage);
{
  const platform = box(3.0, 0.12, 1.3, MAT.steel);
  carriage.add(platform);
  // Steel tab that meets the electromagnet when down.
  const tab = box(0.3, 0.5, 0.3, MAT.steelDark);
  tab.position.set(1.55, 0.25, -0.4); carriage.add(tab);
}
// Spring under the carriage: one helical coil (TubeGeometry) that
// squashes flat while the bread is down and springs back to its
// relaxed length when the toast pops. A helix reads as a spring
// from the side; stacked tori read as floating donuts.
class HelixCurve extends THREE.Curve {
  getPoint(u) {
    const turns = 5, a = u * turns * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * 0.3, u, Math.sin(a) * 0.3);
  }
}
const springMesh = new THREE.Mesh(
  new THREE.TubeGeometry(new HelixCurve(), 220, 0.07, 8),
  new THREE.MeshStandardMaterial({ color: 0xd0541a, roughness: 0.5, metalness: 0.4 }));
springMesh.castShadow = true;
world.add(springMesh);
const springBase = box(1.0, 0.2, 1.0, MAT.steelDark);
springBase.position.set(0, 0.4, 0); world.add(springBase);
// Electromagnet block (fixed, right interior) + hold light.
const magnet = new THREE.Group();
magnet.position.set(2.35, 1.0, -0.4);
world.add(magnet);
{
  const block = box(0.4, 0.9, 0.5, MAT.steelDark); magnet.add(block);
  const coil = box(0.44, 0.3, 0.54, MAT.brass); coil.position.y = -0.2; magnet.add(coil);
}
const magnetDot = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12),
  new THREE.MeshBasicMaterial({ color: 0x2e9e4f, transparent: true, opacity: 0 }));
magnetDot.position.set(2.35, 1.55, -0.12); world.add(magnetDot);

// ---------------------------------------------------------------- bimetallic strip timer (left interior)
// Two joined metal strips that bend as they warm; when the tip touches
// the contact, the switch trips.
const stripGroup = new THREE.Group();
stripGroup.position.set(-2.15, 0.9, -0.4);
world.add(stripGroup);
{
  const s1 = box(0.14, 1.8, 0.1, MAT.brass); s1.position.y = 0.9; stripGroup.add(s1);
  const s2 = box(0.14, 1.8, 0.1, MAT.steel); s2.position.set(0.14, 0.9, 0); stripGroup.add(s2);
  const mount = box(0.5, 0.25, 0.3, MAT.steelDark); mount.position.y = 0.05; stripGroup.add(mount);
  // Support post down to the toaster base so the mount does not float.
  const post = box(0.3, 0.65, 0.25, MAT.steelDark); post.position.set(0.07, -0.3, 0); stripGroup.add(post);
}
const contactArm = box(0.9, 0.1, 0.1, MAT.steelDark);
contactArm.position.set(-2.2, 2.55, -0.4); world.add(contactArm);
const contact = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), MAT.dialRed);
contact.position.set(-1.72, 2.55, -0.4); world.add(contact);
const tripFlash = new THREE.Mesh(new THREE.CircleGeometry(0.42, 20),
  new THREE.MeshBasicMaterial({ color: 0xff7a2f, transparent: true, opacity: 0, depthWrite: false }));
tripFlash.position.set(-1.72, 2.55, 0.3); world.add(tripFlash);

// ---------------------------------------------------------------- lever (right side) + dial (front)
const leverKnob = new THREE.Group();
world.add(leverKnob);
{
  const slotRail = box(0.14, 2.6, 0.1, MAT.slotDark);
  slotRail.position.set(BODY_W / 2 + 0.12, 2.0, 0.4); world.add(slotRail);
  const arm = box(0.5, 0.16, 0.16, MAT.steelDark); leverKnob.add(arm);
  const knob = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.35, 12), MAT.dialRed));
  knob.rotation.z = Math.PI / 2; knob.position.x = 0.35; leverKnob.add(knob);
}
const dial = new THREE.Group();
dial.position.set(1.9, 1.1, BODY_D / 2 + 0.06);
world.add(dial);
const dialNeedle = new THREE.Group();
dial.add(dialNeedle);
{
  const face = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.1, 24), MAT.dialFace));
  face.rotation.x = Math.PI / 2; dial.add(face);
  const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 24), MAT.chromeDark));
  dial.add(ring);
  for (let i = 0; i < 7; i++) {
    const a = (-120 + i * 40) * Math.PI / 180;
    const tick = box(0.06, 0.16, 0.04, MAT.steelDark);
    tick.position.set(Math.sin(a) * 0.42, Math.cos(a) * 0.42, 0.07);
    tick.rotation.z = -a; dial.add(tick);
  }
  const needle = box(0.08, 0.42, 0.05, MAT.dialRed);
  needle.position.set(0, 0.18, 0.08); dialNeedle.add(needle);
  const hub = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.08, 10), MAT.steelDark));
  hub.rotation.x = Math.PI / 2; hub.position.z = 0.1; dialNeedle.add(hub);
}

// ---------------------------------------------------------------- plate + butter (beat 6) + steam wisps
const plateGroup = new THREE.Group();
plateGroup.position.set(PLATE_X, 0, 0.3);
world.add(plateGroup);
{
  const plate = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.1, 0.18, 24), MAT.plate));
  plate.position.y = 0.09; plateGroup.add(plate);
  const butter = box(0.7, 0.22, 0.5, MAT.butter);
  butter.position.set(0.55, 0.29, 0.45); butter.rotation.y = 0.4; plateGroup.add(butter);
}
const steamPuffs = [];
for (let i = 0; i < 3; i++) {
  const p = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), MAT.steam.clone());
  p.scale.set(1, 1.5, 1);
  world.add(p); steamPuffs.push(p);
}

// ---------------------------------------------------------------- timeline
const TRIP_T = 34.5, POP_T = 35.0;
function downAt(t) { return ss(seg(t, 1.0, 3.5)) * (1 - eio(seg(t, POP_T, POP_T + 0.8))); }
function glowAt(t) { return ss(seg(t, 10.5, 13)) * (1 - ss(seg(t, TRIP_T, 37))); }
function brownAt(t) { return ss(seg(t, 13, 38)); }
function bendAt(t) { return ss(seg(t, 20, 34)) * (1 - ss(seg(t, TRIP_T, TRIP_T + 0.4))); }
function plateAt(t) { return eio(seg(t, 50, 52.5)); }
function steamAt(t) { return ss(seg(t, 40, 41)) * (1 - ss(seg(t, 54, 56))); }

function breadPos(t) {
  const d = downAt(t);
  let x = 0, y = lerp(HOVER_Y, DOWN_Y, d), rz = 0;
  if (t >= POP_T) {
    const p = eio(seg(t, POP_T, POP_T + 0.8));
    y = lerp(DOWN_Y, UP_Y, p);
    if (t > POP_T + 0.8) y += 0.22 * Math.sin((t - POP_T - 0.8) * 6) * Math.exp(-(t - POP_T - 0.8) * 1.8);
  }
  const pl = plateAt(t);
  if (pl > 0) {
    x = lerp(0, PLATE_X, pl);
    y = lerp(y, PLATE_Y, pl);
    rz = lerp(0, -0.12, pl);
  }
  return { x, y, rz };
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
  { t0: 0.3, t1: 10.2, text: 'A TINY OVEN', sub: 'With a timer that pops!', accent: TEAL },
  { t0: 10.4, t1: 20.2, text: 'NICHROME WIRES', sub: 'They glow red hot!', accent: '#e5482f' },
  { t0: 20.4, t1: 30.2, text: 'THE TIMER HEATS UP', sub: 'A strip of metal slowly bends!', accent: BLUE },
  { t0: 30.4, t1: 40.2, text: 'THE SPRING POPS IT UP!', sub: 'The magnet lets go!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'GOLDEN BROWN', sub: 'The Maillard reaction!', accent: ACCENT },
  { t0: 50.4, t1: 60, text: 'HOT WIRES, A TIMER', sub: "And a spring. That's it!", accent: GREEN },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('HOW A TOASTER TOASTS BREAD', W / 2, 92);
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
  // "POP!" starburst as the toast shoots up (35.2-37.5 s).
  const pop = ss(seg(t, 35.2, 35.6)) * (1 - ss(seg(t, 36.8, 37.6)));
  if (pop > 0.01) {
    ctx.globalAlpha = pop;
    ctx.save();
    ctx.translate(540, 700);
    ctx.fillStyle = '#ffd23e';
    ctx.beginPath();
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6, r = i % 2 === 0 ? 120 : 78;
      ctx[i === 0 ? 'moveTo' : 'lineTo'](Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = '800 56px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('POP!', 0, 20);
    ctx.restore();
    ctx.globalAlpha = 1;
    ctx.textAlign = 'left';
  }
  // Green check at the recap (52-60 s), bottom right, clear of the plate.
  const chk = eio(seg(t, 52, 52.8));
  if (chk > 0.01) {
    ctx.globalAlpha = chk;
    ctx.fillStyle = GREEN;
    ctx.beginPath(); ctx.arc(880, 1620, 92, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(838, 1622); ctx.lineTo(872, 1656); ctx.lineTo(926, 1588); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const glow = glowAt(t), brown = brownAt(t), bend = bendAt(t);
  const bp = breadPos(t);
  const d = downAt(t);

  // Bread + carriage + spring + lever follow the bread. The carriage
  // sits right under the bread (bread bottom - 0.06) and stops just
  // below the slot top when the toast pops up; it stays in the toaster
  // when the toast slides to the plate.
  bread.position.set(bp.x, bp.y, 0);
  bread.rotation.z = bp.rz;
  const carriageY = bp.y - BREAD_H / 2 - 0.06;
  carriage.position.set(bp.x * (1 - plateAt(t)), Math.max(carriageY, 0.62), 0);
  const springLen = lerp(1.5, 0.35, d); // relaxed coil <-> squashed flat
  springMesh.position.set(bp.x * (1 - plateAt(t)), 0.5, 0);
  springMesh.scale.set(1, springLen, 1);
  springMesh.visible = plateAt(t) < 1;
  springBase.visible = plateAt(t) < 1;
  leverKnob.position.set(BODY_W / 2 + 0.12, lerp(3.2, 1.1, d), 0.4);

  // Bread browns: crumb + crust lerp pale -> golden; spots fade in.
  MAT.crumb.color.copy(CRUMB_PALE).lerp(CRUMB_GOLD, brown);
  MAT.crust.color.copy(CRUST_PALE).lerp(CRUST_GOLD, brown);
  bread.userData.spots.forEach((s) => { s.material.opacity = 0.55 * brown; });

  // Wires glow + inner light + heat waves.
  MAT.nichrome.emissiveIntensity = 3.2 * glow;
  glowLight.intensity = 14 * glow;
  heatWaves.forEach((m, i) => {
    m.material.opacity = 0.3 * glow;
    // Stay inside the toaster (y 1.4..3.6), never float above the slot.
    m.position.y = 1.4 + ((t * 1.4 + i * 0.9) % 2.2);
    m.position.x = -1.6 + i * 0.8 + 0.12 * Math.sin(t * 3 + i * 2);
    m.visible = glow > 0.05;
  });

  // Bimetallic strip bends toward the contact, snaps back at the trip.
  stripGroup.rotation.z = -0.5 * bend;
  const flash = ss(seg(t, TRIP_T, TRIP_T + 0.2)) * (1 - ss(seg(t, TRIP_T + 0.5, TRIP_T + 1.2)));
  tripFlash.material.opacity = 0.85 * flash;
  tripFlash.visible = flash > 0.02;
  tripFlash.scale.setScalar(1 + 0.5 * (1 - flash));

  // Magnet hold light: on while the carriage is held down, off after the trip.
  magnetDot.material.opacity = (d > 0.9 && t < TRIP_T) ? 0.95 : 0;

  // Dial needle sweeps as the timer counts (20-34 s), then holds.
  dialNeedle.rotation.z = lerp(2.1, -2.1, ss(seg(t, 20, 34)));

  // Steam wisps above the toast (40-55 s).
  steamPuffs.forEach((p, i) => {
    const u = ((t * 0.25 + i * 0.33) % 1);
    const topY = bp.y + BREAD_H / 2 + 0.6 + u * 1.6;
    p.position.set(bp.x + 0.35 * Math.sin(u * 5 + i * 2) - 0.2 + i * 0.3, topY, 0.5);
    p.material.opacity = 0.7 * steamAt(t) * Math.sin(u * Math.PI);
    p.scale.set(1 + u * 0.8, 1.5 + u, 1);
    p.visible = steamAt(t) > 0.02 && plateAt(t) < 1;
  });

  // Camera: closer than round 1 (z 17) so the toaster fills the frame;
  // gentle push-in while the wires glow, back out for the pop; slides
  // right in beat 6 so the plate is in frame.
  const camX = lerp(0, 1.2, eio(seg(t, 49.5, 53)));
  const camZ = 17 - 1.2 * ss(seg(t, 10, 14)) * (1 - ss(seg(t, 30, 34)));
  camera.position.set(camX, 4.4, camZ);
  camera.lookAt(camX, 4.0, 0);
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
