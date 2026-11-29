// "How Google Maps Knows There's Traffic Ahead" — 60 s film (Three.js / Lemo format, original code).
// City map seen from above: cars drive freely, signal dots rise from them,
// the main road slows and turns red, colours show the speed, the blue YOU car
// reroutes around the jam on a dashed line and reaches the destination pin.
// X = across the map, Y = up the map, Z = toward camera.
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
const ACCENT = '#ff7a2f', TEAL = '#1f8a70', BLUE = '#2f7fc1', GREEN = '#2e9e4f', RED = '#d23b2e';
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
scene.background = new THREE.Color(0x7ec3ee);
const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.1, 300);
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;

const world = new THREE.Group();
scene.add(world);

// ---------------------------------------------------------------- lights
const sun = new THREE.DirectionalLight(0xfff1d6, 2.2);
sun.position.set(10, 18, 14);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -16; sun.shadow.camera.right = 16;
sun.shadow.camera.top = 26; sun.shadow.camera.bottom = -10;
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
  board: new THREE.MeshStandardMaterial({ color: 0x7cbf5a, roughness: 0.95 }),
  boardEdge: new THREE.MeshStandardMaterial({ color: 0x5da244, roughness: 0.95 }),
  road: new THREE.MeshStandardMaterial({ color: 0x4a4d55, roughness: 0.95 }),
  dash: new THREE.MeshStandardMaterial({ color: 0xf5d76e, roughness: 0.8 }),
  sidewalk: new THREE.MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.9 }),
  park: new THREE.MeshStandardMaterial({ color: 0x58a447, roughness: 0.95 }),
  pond: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.2, transparent: true, opacity: 0.9 }),
  houseA: new THREE.MeshStandardMaterial({ color: 0xf2a65a, roughness: 0.8 }),
  houseB: new THREE.MeshStandardMaterial({ color: 0xe86a6a, roughness: 0.8 }),
  houseC: new THREE.MeshStandardMaterial({ color: 0x5aa9e6, roughness: 0.8 }),
  houseD: new THREE.MeshStandardMaterial({ color: 0xf6d365, roughness: 0.8 }),
  houseE: new THREE.MeshStandardMaterial({ color: 0x9b7ede, roughness: 0.8 }),
  roof: new THREE.MeshStandardMaterial({ color: 0xb5543c, roughness: 0.85 }),
  roofTeal: new THREE.MeshStandardMaterial({ color: 0x1f8a70, roughness: 0.85 }),
  roofBlue: new THREE.MeshStandardMaterial({ color: 0x2f5f8a, roughness: 0.85 }),
  window: new THREE.MeshStandardMaterial({ color: 0x2b3a4a, roughness: 0.3, metalness: 0.4 }),
  windowLit: new THREE.MeshStandardMaterial({ color: 0xffd76e, roughness: 0.3, emissive: 0x664411 }),
  door: new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.8 }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 1 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x4c9a3f, roughness: 0.9, flatShading: true }),
  leaf2: new THREE.MeshStandardMaterial({ color: 0x6fbf4a, roughness: 0.9, flatShading: true }),
  tyre: new THREE.MeshStandardMaterial({ color: 0x22242a, roughness: 0.9 }),
  glass: new THREE.MeshStandardMaterial({ color: 0xbfe3ff, roughness: 0.2, metalness: 0.3 }),
  headlight: new THREE.MeshBasicMaterial({ color: 0xffe9a3 }),
  pinRed: new THREE.MeshStandardMaterial({ color: 0xd23b2e, roughness: 0.5 }),
  pinWhite: new THREE.MeshBasicMaterial({ color: 0xffffff }),
  green: new THREE.MeshBasicMaterial({ color: 0x2e9e4f, transparent: true, opacity: 0.75 }),
  orange: new THREE.MeshBasicMaterial({ color: 0xff8c1a, transparent: true, opacity: 0.8 }),
  red: new THREE.MeshBasicMaterial({ color: 0xd23b2e, transparent: true, opacity: 0.85 }),
  routeDot: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95 }),
  ping: new THREE.MeshBasicMaterial({ color: 0x7cc4f0, transparent: true, opacity: 0.8, depthWrite: false }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- map board + roads
{
  const board = box(14.4, 20.4, 0.5, MAT.board);
  board.position.set(0, 0, -0.25); world.add(board);
  const edge = box(14.8, 20.8, 0.3, MAT.boardEdge);
  edge.position.set(0, 0, -0.45); world.add(edge);
  // Roads: main horizontal y=2.5, lower horizontal y=-4.5, verticals x=-4.8, 0, 4.8.
  const roads = [
    [14.4, 1.8, 0, 2.5], [14.4, 1.8, 0, -4.5],
    [1.8, 20.4, -4.8, 0], [1.8, 20.4, 0, 0], [1.8, 20.4, 4.8, 0],
  ];
  for (const [w, h, x, y] of roads) {
    const r = box(w, h, 0.12, MAT.road);
    r.position.set(x, y, 0.06); world.add(r);
  }
  // Yellow centre dashes on the two horizontal roads.
  for (let i = 0; i < 12; i++) {
    for (const y of [2.5, -4.5]) {
      const d = box(0.7, 0.1, 0.05, MAT.dash);
      d.position.set(-6.6 + i * 1.2, y, 0.14); world.add(d);
    }
  }
  // White dashes on the vertical roads.
  for (let i = 0; i < 16; i++) {
    for (const x of [-4.8, 0, 4.8]) {
      const d = box(0.1, 0.7, 0.05, MAT.dash);
      d.position.set(x, -9.4 + i * 1.25, 0.14); world.add(d);
    }
  }
  // Park (top-middle-left cell, between the x=-4.8 and x=0 roads) with a pond and trees.
  const park = box(3.0, 3.2, 0.14, MAT.park);
  park.position.set(-2.4, 7.8, 0.08); world.add(park);
  const pond = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.12, 18), MAT.pond));
  pond.rotation.x = Math.PI / 2; pond.position.set(-2.4, 7.3, 0.16); world.add(pond);
}

// ---------------------------------------------------------------- buildings + trees
function makeBuilding(x, y, w, h, wallMat, roofMat) {
  const g = new THREE.Group();
  g.position.set(x, y, 0);
  const body = box(w, h, 0.85, wallMat);
  body.position.z = 0.45; g.add(body);
  const roof = shadowed(new THREE.Mesh(new THREE.ConeGeometry(Math.max(w, h) * 0.72, 0.9, 4), roofMat));
  roof.position.set(0, h / 2 + 0.45, 0.45); roof.rotation.y = Math.PI / 4; roof.rotation.x = 0; g.add(roof);
  // Windows on the front face.
  const cols = Math.max(1, Math.floor(w / 0.9)), rows = Math.max(1, Math.floor(h / 0.9));
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const win = box(0.42, 0.5, 0.06, (c + r) % 2 ? MAT.window : MAT.windowLit);
      win.position.set(-w / 2 + 0.55 + c * ((w - 1.1) / Math.max(1, cols - 1)), -h / 2 + 0.6 + r * ((h - 1.2) / Math.max(1, rows - 1)), 0.9);
      g.add(win);
    }
  }
  const door = box(0.55, 0.8, 0.08, MAT.door);
  door.position.set(0, -h / 2 + 0.4, 0.9); g.add(door);
  world.add(g);
  return g;
}
const wallMats = [MAT.houseA, MAT.houseB, MAT.houseC, MAT.houseD, MAT.houseE];
const roofMats = [MAT.roof, MAT.roofTeal, MAT.roofBlue];
// Top band (y ~4.6..9): park occupies the top-middle-left cell.
makeBuilding(0.9, 7.6, 2.4, 2.4, MAT.houseD, MAT.roof);
makeBuilding(4.0, 7.9, 2.2, 2.8, MAT.houseA, MAT.roofTeal);
makeBuilding(6.2, 7.4, 1.6, 2.2, MAT.houseE, MAT.roofBlue);
makeBuilding(-2.2, 4.6, 2.0, 1.6, MAT.houseB, MAT.roof);
makeBuilding(2.4, 4.7, 2.2, 1.7, MAT.houseE, MAT.roofTeal);
makeBuilding(6.2, 4.6, 1.6, 1.6, MAT.houseC, MAT.roof);
// Middle band (y -3.6..1.6).
makeBuilding(-6.3, -1.0, 2.2, 2.4, MAT.houseA, MAT.roof);
makeBuilding(-2.4, -1.2, 2.0, 2.2, MAT.houseD, MAT.roofTeal);
makeBuilding(2.4, -1.0, 2.2, 2.4, MAT.houseB, MAT.roofBlue);
makeBuilding(6.2, -1.2, 1.8, 2.2, MAT.houseA, MAT.roof);
// Bottom band (y -9.8..-5.4).
makeBuilding(-6.3, -7.6, 2.2, 2.6, MAT.houseE, MAT.roof);
makeBuilding(-2.4, -7.8, 2.0, 2.4, MAT.houseC, MAT.roofTeal);
makeBuilding(2.4, -7.6, 2.2, 2.6, MAT.houseD, MAT.roofBlue);
makeBuilding(6.2, -7.8, 1.8, 2.4, MAT.houseB, MAT.roof);

function makeTree(x, y, s = 1) {
  const g = new THREE.Group();
  g.position.set(x, y, 0);
  const trunk = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.7, 8), MAT.trunk));
  trunk.position.set(0, 0.35, 0.3); trunk.rotation.x = Math.PI / 2; g.add(trunk);
  const c1 = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), MAT.leaf));
  c1.position.set(0, 0.2, 0.7); g.add(c1);
  const c2 = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.4, 10, 8), MAT.leaf2));
  c2.position.set(0.35, 0.5, 0.7); g.add(c2);
  g.scale.setScalar(s);
  world.add(g);
  return g;
}
makeTree(-6.6, 8.9, 1.1); makeTree(-3.5, 9.2, 0.9); makeTree(-1.3, 9.2, 0.8); makeTree(-6.6, 5.9, 0.9);
makeTree(5.6, 9.3, 0.9);
makeTree(-6.6, -3.2, 0.9); makeTree(3.6, -3.2, 0.8); makeTree(-3.4, -3.3, 0.9);
makeTree(-6.6, -9.3, 0.9); makeTree(0.9, -9.3, 0.8); makeTree(5.6, -9.4, 0.9);

// ---------------------------------------------------------------- traffic colour overlays (on the road surface, z=0.16)
function overlay(w, h, x, y, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.06), mat);
  m.position.set(x, y, 0.16); world.add(m); return m;
}
const greenWest = overlay(13.6, 0.7, 0, 2.05, MAT.green);          // westbound main road: flowing
const greenLower = overlay(7.0, 0.7, 2.5, -4.05, MAT.green);       // lower road: the clear alternative
const orangeVert = overlay(0.7, 3.0, 0, 0, MAT.orange);            // vertical road segment: slowing
const redJam = overlay(6.6, 0.7, 1.8, 2.95, MAT.red);              // eastbound main road: the jam

// ---------------------------------------------------------------- cars
const CAR_COLORS = [0xe86a6a, 0xf2a65a, 0x5aa9e6, 0x9b7ede, 0x2e9e4f, 0xe8b13c];
function makeCar(color, cabinWhite = false) {
  const g = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color, roughness: 0.5, metalness: 0.2 });
  const body = box(1.15, 0.5, 0.32, bodyMat); body.position.z = 0.32; g.add(body);
  const cabin = box(0.55, 0.42, 0.28, cabinWhite ? new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.5 }) : MAT.glass);
  cabin.position.set(-0.08, 0.38, 0.32); g.add(cabin);
  const light = box(0.08, 0.12, 0.1, MAT.headlight); light.position.set(0.56, 0.1, 0.32); g.add(light);
  const light2 = box(0.08, 0.12, 0.1, MAT.headlight); light2.position.set(0.56, -0.12, 0.32); g.add(light2);
  for (const [wx, wy] of [[-0.35, -0.26], [0.35, -0.26], [-0.35, 0.26], [0.35, 0.26]]) {
    const wheel = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.1, 12), MAT.tyre));
    wheel.rotation.x = Math.PI / 2; wheel.position.set(wx, wy, 0.32); g.add(wheel);
  }
  world.add(g);
  return g;
}
// Waypoint path: [[t, x, y, rot], ...] — linear interp, rotation eases into turns.
function pathAt(wps, t) {
  let i = 0;
  while (i < wps.length - 2 && t > wps[i + 1][0]) i++;
  const a = wps[i], b = wps[i + 1];
  const u = ss(seg(t, a[0], b[0]));
  const x = lerp(a[1], b[1], u), y = lerp(a[2], b[2], u);
  let rot = a[3];
  if (a[3] !== b[3]) {
    // Ease the turn over the first 40% of the segment.
    const ru = ss(seg(t, a[0], a[0] + (b[0] - a[0]) * 0.4));
    rot = lerp(a[3], b[3], ru);
  }
  return [x, y, rot];
}
// Looping car: drives straight, wraps around the board edge.
function loopPos(x0, y, speed, t, dir) {
  const span = 15.2;
  const raw = dir > 0 ? x0 + t * speed : x0 - t * speed;
  return [((raw + 7.6) % span + span) % span - 7.6, y];
}
function loopPosY(x, y0, speed, t, dir) {
  const span = 20.4;
  const raw = dir > 0 ? y0 + t * speed : y0 - t * speed;
  return [x, ((raw + 10.2) % span + span) % span - 10.2];
}

const cars = [];   // {mesh, kind:'path'|'loopX'|'loopY', ...}
function addPathCar(color, wps, cabinWhite) {
  const m = makeCar(color, cabinWhite);
  const c = { mesh: m, kind: 'path', wps };
  cars.push(c); return c;
}
function addLoopCar(color, axis, fixed, start, speed, dir, rot) {
  const m = makeCar(color);
  const c = { mesh: m, kind: axis, fixed, start, speed, dir, rot };
  cars.push(c); return c;
}

// YOU car (bright blue, white cabin): waits at the jam edge, then reroutes.
const youCar = addPathCar(0x2f7fc1, [
  [0, -6.3, 2.95, 0], [20, -5.8, 2.95, 0], [40, -4.95, 2.95, 0],
  [45, -4.8, 0.5, -Math.PI / 2], [50, -4.8, -4.05, -Math.PI / 2],
  [53, -2.0, -4.05, 0], [58, 5.2, -4.05, 0], [60, 5.2, -4.05, 0],
], true);
// Jam queue, eastbound main road: drive in, then sit bumper to bumper.
addPathCar(0xe86a6a, [[0, -5.0, 2.95, 0], [12, -3.0, 2.95, 0], [22, -0.9, 2.95, 0], [60, -0.9, 2.95, 0]]);
addPathCar(0xf2a65a, [[0, -3.6, 2.95, 0], [12, -1.6, 2.95, 0], [22, 0.45, 2.95, 0], [60, 0.45, 2.95, 0]]);
addPathCar(0x5aa9e6, [[0, -2.2, 2.95, 0], [12, -0.2, 2.95, 0], [22, 1.8, 2.95, 0], [60, 1.8, 2.95, 0]]);
addPathCar(0x9b7ede, [[0, -0.8, 2.95, 0], [12, 1.0, 2.95, 0], [22, 3.15, 2.95, 0], [60, 3.15, 2.95, 0]]);
addPathCar(0x2e9e4f, [[0, 0.6, 2.95, 0], [12, 2.4, 2.95, 0], [22, 4.5, 2.95, 0], [60, 4.5, 2.95, 0]]);
// Westbound main road: flowing the whole time.
addLoopCar(0xe8b13c, 'loopX', 2.05, 6.0, 0.55, -1, Math.PI);
addLoopCar(0x5aa9e6, 'loopX', 2.05, 1.0, 0.5, -1, Math.PI);
addLoopCar(0x2e9e4f, 'loopX', 2.05, -3.5, 0.6, -1, Math.PI);
addLoopCar(0xe86a6a, 'loopX', 2.05, -6.5, 0.5, -1, Math.PI);
// Lower road westbound: flowing (eastbound is the YOU car's road — no loop car there).
addLoopCar(0x5aa9e6, 'loopX', -4.95, 5.0, 0.55, -1, Math.PI);
addLoopCar(0x2e9e4f, 'loopX', -4.95, -1.0, 0.5, -1, Math.PI);
addLoopCar(0xf2a65a, 'loopX', -4.95, -5.5, 0.6, -1, Math.PI);
// Slow crawlers on the orange segment (x=0 road): they approach the main
// road and stop before it, so they never cross the stopped jam queue.
addPathCar(0xf2a65a, [[0, -8.5, 0.45, Math.PI / 2], [28, -6.0, 0.45, Math.PI / 2], [45, 1.0, 0.45, Math.PI / 2], [60, 1.0, 0.45, Math.PI / 2]]);
addPathCar(0xe8b13c, [[0, 9.5, -0.45, -Math.PI / 2], [28, 8.0, -0.45, -Math.PI / 2], [45, 4.0, -0.45, -Math.PI / 2], [60, 4.0, -0.45, -Math.PI / 2]]);

// ---------------------------------------------------------------- signal pings (glowing rings rising from each car)
const pings = [];
{
  const geo = new THREE.RingGeometry(0.18, 0.34, 20);
  for (let i = 0; i < cars.length; i++) {
    const m = new THREE.Mesh(geo, MAT.ping.clone());
    m.position.z = 0.9;
    world.add(m);
    pings.push({ mesh: m, car: cars[i], phase: i * 0.13 });
  }
}

// ---------------------------------------------------------------- dashed reroute line (YOU car path, drawn from t=40)
const routeDots = [];
{
  const pts = [];
  for (let y = 2.95; y >= -4.05; y -= 0.55) pts.push([-4.8, y]);
  for (let x = -4.25; x <= 5.3; x += 0.55) pts.push([x, -4.05]);
  const geo = new THREE.CircleGeometry(0.1, 12);
  for (const [x, y] of pts) {
    const d = new THREE.Mesh(geo, MAT.routeDot.clone());
    d.position.set(x, y, 0.25);
    world.add(d); routeDots.push(d);
  }
}

// ---------------------------------------------------------------- destination pin (appears at t=41)
const pin = new THREE.Group();
pin.position.set(5.5, -4.05, 0.5);
{
  const cone = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 16), MAT.pinRed));
  cone.rotation.x = Math.PI; cone.position.y = -0.1; pin.add(cone);
  const ball = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.55, 16, 12), MAT.pinRed));
  ball.position.y = 0.55; pin.add(ball);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.22, 16), MAT.pinWhite);
  dot.position.set(0, 0.55, 0.56); pin.add(dot);
  world.add(pin);
}

// ---------------------------------------------------------------- timeline helpers
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
const CAMZ_KEYS = [[0, 28.5], [8, 27], [60, 27]];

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
  { t0: 0.3, t1: 10.2, text: 'PHONES ARE SENSORS', sub: 'Every phone shares its speed!', accent: BLUE },
  { t0: 10.4, t1: 20.2, text: 'MANY SLOW PHONES', sub: 'One slow phone means nothing!', accent: TEAL },
  { t0: 20.4, t1: 30.2, text: 'A JAM IS BORN', sub: 'The road turns red!', accent: RED },
  { t0: 30.4, t1: 40.2, text: 'GREEN, ORANGE, RED', sub: 'The colours show the speed!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'A BETTER WAY', sub: 'Maps reroutes you around it!', accent: BLUE },
  { t0: 50.4, t1: 60, text: 'YOU ARRIVE FASTER', sub: 'Shared by drivers, for drivers!', accent: GREEN },
];
// World -> screen (camera looks at origin, cy=0, cz from CAMZ_KEYS).
function worldToScreen(x, y, cz) {
  const visH = 2 * cz * Math.tan((FOV * Math.PI / 180) / 2);
  const visW = visH * (W / H);
  return [(x / visW + 0.5) * W, (0.5 - y / visH) * H];
}
function drawMarks(t, youPos, cz) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('HOW DOES GOOGLE MAPS KNOW?', W / 2, 92);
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
  // Colour legend during beat 4 (30-40 s), bottom of the frame.
  const legA = eio(seg(t, 30.4, 31.2)) * (1 - seg(t, 39.2, 40.0));
  if (legA > 0.01) {
    ctx.globalAlpha = legA;
    const items = [['#2e9e4f', 'CLEAR'], ['#ff8c1a', 'SLOW'], ['#d23b2e', 'JAM']];
    let x = 120;
    ctx.font = '700 34px Inter, system-ui, sans-serif';
    for (const [col, txt] of items) {
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath(); ctx.roundRect(x, 1690, 46 + ctx.measureText(txt).width + 56, 72, 16); ctx.fill();
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.roundRect(x + 14, 1712, 28, 28, 8); ctx.fill();
      ctx.fillStyle = INK;
      ctx.fillText(txt, x + 56, 1740);
      x += 46 + ctx.measureText(txt).width + 56 + 24;
    }
    ctx.globalAlpha = 1;
  }
  // "YOU" bubble above the blue car.
  if (youPos) {
    const [px, py] = worldToScreen(youPos[0], youPos[1], cz);
    const bx = clamp(px - 62, 20, W - 144), by = clamp(py - 108, 130, H - 60);
    ctx.fillStyle = 'rgba(47,127,193,0.95)';
    ctx.beginPath(); ctx.roundRect(bx, by, 124, 56, 16); ctx.fill();
    ctx.beginPath(); ctx.moveTo(px - 12, by + 56); ctx.lineTo(px + 12, by + 56); ctx.lineTo(px, by + 74); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 34px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('YOU', bx + 62, by + 40);
    ctx.textAlign = 'left';
  }
  // Green check at the destination, 52-60 s.
  const chk = eio(seg(t, 52, 52.8));
  if (chk > 0.01) {
    const [px, py] = worldToScreen(5.5, -4.05, cz);
    ctx.globalAlpha = chk;
    ctx.fillStyle = GREEN;
    ctx.beginPath(); ctx.arc(px, py - 170, 62, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(px - 28, py - 168); ctx.lineTo(px - 6, py - 146); ctx.lineTo(px + 30, py - 192); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- render(t)
let youPos = [-6.9, 2.95];
function render(t) {
  const pingF = t < 20 ? 1 : t < 40 ? 0.55 : 0.3;      // signal dots brightest in beats 1-2
  const redF = ss(seg(t, 20, 24));                    // jam turns red 20-24 s
  const orangeF = ss(seg(t, 30, 33));                 // orange segment appears 30-33 s
  const greenLowerF = ss(seg(t, 30, 33));             // lower road marked clear 30-33 s
  const routeF = ss(seg(t, 40, 42));                  // dashed reroute draws in 40-42 s
  const pinF = eio(seg(t, 41, 43));                    // destination pin pops in 41-43 s

  // Traffic overlays.
  redJam.visible = redF > 0.02;
  redJam.material.opacity = 0.85 * redF * (0.85 + 0.15 * Math.sin(t * 4));
  orangeVert.visible = orangeF > 0.02;
  orangeVert.material.opacity = 0.8 * orangeF;
  greenLower.visible = greenLowerF > 0.02;
  greenLower.material.opacity = 0.75 * greenLowerF;
  greenWest.material.opacity = 0.7;

  // Cars.
  for (const c of cars) {
    if (c.kind === 'path') {
      const [x, y, rot] = pathAt(c.wps, t);
      c.mesh.position.set(x, y, 0);
      c.mesh.rotation.z = rot;
      c.mesh.userData.pos = [x, y];
    } else if (c.kind === 'loopX') {
      const [x, y] = loopPos(c.start, c.fixed, c.speed, t, c.dir);
      c.mesh.position.set(x, y, 0);
      c.mesh.rotation.z = c.rot;
      c.mesh.userData.pos = [x, y];
    } else {
      const [x, y] = loopPosY(c.fixed, c.start, c.speed, t, c.dir);
      c.mesh.position.set(x, y, 0);
      c.mesh.rotation.z = c.rot;
      c.mesh.userData.pos = [x, y];
    }
  }
  youPos = youCar.mesh.userData.pos || youPos;

  // Signal pings rise from each car and fade.
  for (const p of pings) {
    const pos = p.car.mesh.userData.pos || [0, 0];
    const ph = (t * 0.5 + p.phase) % 1;
    p.mesh.position.set(pos[0], pos[1] + 0.9 + ph * 0.7, 0.9);
    p.mesh.scale.setScalar(0.5 + ph * 0.9);
    p.mesh.material.opacity = (1 - ph) * 0.85 * pingF;
    p.mesh.visible = pingF > 0.03;
  }

  // Dashed reroute: fade in, gentle pulse.
  routeDots.forEach((d, i) => {
    d.visible = routeF > 0.02;
    d.material.opacity = 0.95 * routeF;
    d.scale.setScalar(1 + 0.18 * Math.sin(t * 3 + i * 0.6));
  });

  // Destination pin: pop in, then bob.
  pin.visible = pinF > 0.02;
  pin.scale.setScalar(Math.max(0.05, pinF));
  pin.position.y = -4.05 + 0.15 * Math.sin(t * 2.5);

  // Camera: slight zoom-in at the start, then static.
  const cz = keysAt(CAMZ_KEYS, t);
  camera.position.set(0, 0, cz);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();

  renderer.render(scene, camera);
  drawMarks(t, youPos, cz);
}

window.render = render;
window.renderAt = render;
window.DURATION = DUR;
window.TEXTS = () => [];
window.EV = [];

// First frame, then signal ready.
render(0);
window.READY = true;
