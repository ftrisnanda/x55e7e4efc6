// "Where Does the Water Go When Your Street Floods?" — 60 s film (Three.js / Lemo format, original code).
// City street cross-section: rain pools on the street -> storm drain grate ->
// underground pipes -> one great sewer tunnel -> river + treatment plant ->
// sun comes out, the street dries.
// X = along the street, Y = up, Z = toward camera.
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

// Street surface top y = 4. Soil cutaway y -7..4. Big sewer tunnel y = -2.5.
const STREET_Y = 4;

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
scene.background = new THREE.Color(0x8fa8bd);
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
  asphalt: new THREE.MeshStandardMaterial({ color: 0x4a4d55, roughness: 0.95 }),
  asphaltLine: new THREE.MeshStandardMaterial({ color: 0xf5d76e, roughness: 0.8 }),
  sidewalk: new THREE.MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.9 }),
  curb: new THREE.MeshStandardMaterial({ color: 0x8f8a7d, roughness: 0.9 }),
  soil: new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 1 }),
  soilDark: new THREE.MeshStandardMaterial({ color: 0x5d3d22, roughness: 1 }),
  soilLight: new THREE.MeshStandardMaterial({ color: 0x96683f, roughness: 1 }),
  grass: new THREE.MeshStandardMaterial({ color: 0x58a447, roughness: 0.9 }),
  houseA: new THREE.MeshStandardMaterial({ color: 0xf2a65a, roughness: 0.8 }),
  houseB: new THREE.MeshStandardMaterial({ color: 0xe86a6a, roughness: 0.8 }),
  houseC: new THREE.MeshStandardMaterial({ color: 0x5aa9e6, roughness: 0.8 }),
  houseD: new THREE.MeshStandardMaterial({ color: 0xf6d365, roughness: 0.8 }),
  roof: new THREE.MeshStandardMaterial({ color: 0xb5543c, roughness: 0.85 }),
  roofTeal: new THREE.MeshStandardMaterial({ color: 0x1f8a70, roughness: 0.85 }),
  window: new THREE.MeshStandardMaterial({ color: 0x2b3a4a, roughness: 0.3, metalness: 0.4 }),
  windowLit: new THREE.MeshStandardMaterial({ color: 0xffd76e, roughness: 0.3, emissive: 0x664411 }),
  door: new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 0.8 }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x6b4a2f, roughness: 1 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x4c9a3f, roughness: 0.9, flatShading: true }),
  leaf2: new THREE.MeshStandardMaterial({ color: 0x6fbf4a, roughness: 0.9, flatShading: true }),
  lamp: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.5, metalness: 0.6 }),
  lampGlow: new THREE.MeshBasicMaterial({ color: 0xffe9a3 }),
  pipeShell: new THREE.MeshStandardMaterial({ color: 0xdfe8ec, roughness: 0.35, metalness: 0.25, transparent: true, opacity: 0.3 }),
  pipeSolid: new THREE.MeshStandardMaterial({ color: 0x9aa7ad, roughness: 0.5, metalness: 0.4 }),
  concrete: new THREE.MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.9 }),
  tunnelShell: new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.9, transparent: true, opacity: 0.45 }),
  streamWater: new THREE.MeshBasicMaterial({ color: 0x1f5f9e }),
  concreteRing: new THREE.MeshStandardMaterial({ color: 0x8f8a7d, roughness: 0.9 }),
  water: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.85 }),
  waterDeep: new THREE.MeshStandardMaterial({ color: 0x1f5f9e, roughness: 0.15, transparent: true, opacity: 0.9 }),
  waterLight: new THREE.MeshBasicMaterial({ color: 0x7cc4f0, transparent: true, opacity: 0.85 }),
  grate: new THREE.MeshStandardMaterial({ color: 0x2b2e33, roughness: 0.5, metalness: 0.7 }),
  tank: new THREE.MeshStandardMaterial({ color: 0xe8eef0, roughness: 0.4, metalness: 0.2 }),
  tankTeal: new THREE.MeshStandardMaterial({ color: 0x1f8a70, roughness: 0.5 }),
  plantWall: new THREE.MeshStandardMaterial({ color: 0xf4ead2, roughness: 0.8 }),
  riverBank: new THREE.MeshStandardMaterial({ color: 0x58a447, roughness: 0.95 }),
  cloudGrey: new THREE.MeshStandardMaterial({ color: 0x9aa7b5, roughness: 1, flatShading: true }),
  cloudWhite: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1, flatShading: true }),
  sunMat: new THREE.MeshBasicMaterial({ color: 0xffd23e }),
  sunHalo: new THREE.MeshBasicMaterial({ color: 0xffe9a3, transparent: true, opacity: 0.35, depthWrite: false }),
  pipeWater: new THREE.MeshBasicMaterial({ color: 0x2f7fc1 }),
  arrow: new THREE.MeshBasicMaterial({ color: 0x2f7fc1 }),
  arrowWhite: new THREE.MeshBasicMaterial({ color: 0xffffff }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- sky dressing: sun + clouds
const sunMesh = new THREE.Group();
{
  const s = new THREE.Mesh(new THREE.CircleGeometry(1.0, 32), MAT.sunMat);
  sunMesh.add(s);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(1.9, 32), MAT.sunHalo);
  halo.position.z = -0.1; sunMesh.add(halo);
  sunMesh.position.set(5.5, 11.5, -5);
  world.add(sunMesh);
}
const clouds = [];
function makeCloud(x, y, z, s, seed) {
  const g = new THREE.Group();
  const r = mulberry32(seed);
  for (let i = 0; i < 5; i++) {
    const puff = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.7 + r() * 0.7, 12, 10), MAT.cloudGrey.clone()));
    puff.position.set((r() - 0.5) * 2.6, (r() - 0.5) * 0.5, (r() - 0.5) * 0.6);
    puff.scale.y = 0.55; g.add(puff);
  }
  g.position.set(x, y, z); g.scale.setScalar(s);
  g.userData.baseX = x; g.userData.baseY = y;
  world.add(g); clouds.push(g);
  return g;
}
makeCloud(-6, 10.0, -5, 1.3, 11);
makeCloud(0, 10.6, -6, 1.5, 22);
makeCloud(5.5, 9.8, -4, 1.2, 33);
makeCloud(-1, 10.3, -6, 1.1, 44);

// ---------------------------------------------------------------- houses + tree + lamppost (street level, behind the road)
function makeHouse(x, w, h, wallMat, roofMat) {
  const g = new THREE.Group();
  g.position.set(x, STREET_Y + 0.3, -3.2);
  const body = box(w, h, 2.2, wallMat); body.position.y = h / 2; g.add(body);
  const roof = shadowed(new THREE.Mesh(new THREE.ConeGeometry(w * 0.75, 1.3, 4), roofMat));
  roof.position.y = h + 0.65; roof.rotation.y = Math.PI / 4; g.add(roof);
  const winMat = MAT.windowLit;
  for (const wx of [-w / 4, w / 4]) {
    const win = box(0.55, 0.7, 0.1, winMat); win.position.set(wx, h * 0.62, 1.12); g.add(win);
  }
  const door = box(0.7, 1.1, 0.12, MAT.door); door.position.set(0, 0.55, 1.12); g.add(door);
  const chimney = box(0.4, 1.0, 0.4, MAT.roof); chimney.position.set(w * 0.3, h + 1.0, -0.4); g.add(chimney);
  world.add(g);
  return g;
}
makeHouse(-5.6, 2.6, 2.6, MAT.houseA, MAT.roof);
makeHouse(-2.4, 2.2, 2.2, MAT.houseB, MAT.roofTeal);
makeHouse(0.9, 2.6, 2.8, MAT.houseC, MAT.roof);
makeHouse(4.3, 2.4, 2.3, MAT.houseD, MAT.roofTeal);
// Tree (right) + lamppost (left) + grass strip.
{
  const tree = new THREE.Group();
  tree.position.set(6.6, STREET_Y + 0.3, -2.6);
  const trunk = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.3, 1.6, 10), MAT.trunk));
  trunk.position.y = 0.8; tree.add(trunk);
  const c1 = shadowed(new THREE.Mesh(new THREE.SphereGeometry(1.15, 12, 10), MAT.leaf));
  c1.position.y = 2.3; tree.add(c1);
  const c2 = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.8, 12, 10), MAT.leaf2));
  c2.position.set(0.6, 1.8, 0.2); tree.add(c2);
  const c3 = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.7, 12, 10), MAT.leaf2));
  c3.position.set(-0.6, 1.9, -0.1); tree.add(c3);
  world.add(tree);
  const lamp = new THREE.Group();
  lamp.position.set(-4.6, STREET_Y + 0.3, 0.6);
  const pole = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.12, 3.0, 10), MAT.lamp));
  pole.position.y = 1.5; lamp.add(pole);
  const head = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), MAT.lampGlow));
  head.position.y = 3.1; lamp.add(head);
  const cap = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.4, 0.35, 12), MAT.lamp));
  cap.position.y = 3.35; lamp.add(cap);
  world.add(lamp);
  const grass = box(14, 0.3, 1.6, MAT.grass);
  grass.position.set(0, STREET_Y + 0.15, -2.2); world.add(grass);
}

// ---------------------------------------------------------------- street: road slab + sidewalk + dashes + manhole
{
  const road = box(14, 0.8, 3.4, MAT.asphalt);
  road.position.set(0, STREET_Y - 0.4, 0.4); world.add(road);
  const walk = box(14, 0.5, 1.2, MAT.sidewalk);
  walk.position.set(0, STREET_Y + 0.05, -1.9); world.add(walk);
  const curb = box(14, 0.35, 0.25, MAT.curb);
  curb.position.set(0, STREET_Y + 0.15, -1.25); world.add(curb);
  for (let i = 0; i < 6; i++) {
    const dash = box(0.9, 0.06, 0.22, MAT.asphaltLine);
    dash.position.set(-5.5 + i * 2.2, STREET_Y + 0.03, 0.4); world.add(dash);
  }
  // Manhole cover.
  const mh = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 0.08, 20), MAT.grate));
  mh.position.set(1.6, STREET_Y + 0.04, 0.4); world.add(mh);
  const mhRing = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.06, 8, 24), MAT.pipeSolid));
  mhRing.rotation.x = Math.PI / 2; mhRing.position.set(1.6, STREET_Y + 0.05, 0.4); world.add(mhRing);
}

// ---------------------------------------------------------------- soil cutaway (behind the pipes) with layered stripes
{
  const soil = box(14, 11, 1.0, MAT.soil);
  soil.position.set(0, -1.5, -0.7); world.add(soil);
  const stripes = [
    [2.6, 0.25, MAT.soilLight], [0.6, 0.25, MAT.soilDark],
    [-1.4, 0.25, MAT.soilLight], [-3.6, 0.25, MAT.soilDark],
    [-5.6, 0.25, MAT.soilLight],
  ];
  for (const [y, h, m] of stripes) {
    const s = box(14, h, 0.06, m);
    s.position.set(0, y, -0.18); world.add(s);
  }
  // A few pebbles in the soil.
  for (let i = 0; i < 10; i++) {
    const p = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.14 + rng() * 0.12, 8, 8), MAT.soilDark));
    p.position.set(-6 + rng() * 12, -6 + rng() * 9, -0.15);
    p.scale.y = 0.7; world.add(p);
  }
}

// ---------------------------------------------------------------- storm drain grate (x = -2) + swirl + down pipe
const DRAIN_X = -2;
{
  const frame = box(1.5, 0.18, 1.0, MAT.grate);
  frame.position.set(DRAIN_X, STREET_Y + 0.06, 1.5); world.add(frame);
  for (let i = 0; i < 5; i++) {
    const bar = box(0.12, 0.1, 0.9, MAT.pipeSolid);
    bar.position.set(DRAIN_X - 0.56 + i * 0.28, STREET_Y + 0.16, 1.5); world.add(bar);
  }
  // Curb-side second grate (x = 4.5) feeding the same system.
  const frame2 = box(1.5, 0.18, 1.0, MAT.grate);
  frame2.position.set(4.5, STREET_Y + 0.06, 1.5); world.add(frame2);
  for (let i = 0; i < 5; i++) {
    const bar = box(0.12, 0.1, 0.9, MAT.pipeSolid);
    bar.position.set(4.5 - 0.56 + i * 0.28, STREET_Y + 0.16, 1.5); world.add(bar);
  }
}
const swirl = new THREE.Group();
swirl.position.set(DRAIN_X, STREET_Y + 0.25, 1.5);
{
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.5, 16), MAT.waterLight);
  cone.rotation.x = Math.PI; swirl.add(cone);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.08, 8, 24), MAT.waterLight);
  ring.rotation.x = Math.PI / 2; ring.position.y = 0.15; swirl.add(ring);
  world.add(swirl);
}
const swirl2 = swirl.clone();
swirl2.position.set(4.5, STREET_Y + 0.25, 1.5);
world.add(swirl2);

// Water column falling from the main grate into the pipe (visible 10-30 s).
const columnMat = MAT.water.clone();
const column = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.6, 12), columnMat);
column.position.set(DRAIN_X, 2.7, 0.9);
world.add(column);
const column2 = new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.32, 2.6, 12), columnMat);
column2.position.set(4.5, 2.7, 0.9);
world.add(column2);

// ---------------------------------------------------------------- pipes: transparent shells + inner water + flow arrows
function hPipe(x0, x1, y, r, z) {
  const g = new THREE.Group();
  const len = x1 - x0;
  const shell = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 18, 1, true), MAT.pipeShell));
  shell.rotation.z = Math.PI / 2; shell.position.set((x0 + x1) / 2, y, z); g.add(shell);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.72, len, 14), MAT.pipeWater);
  water.rotation.z = Math.PI / 2; water.position.set((x0 + x1) / 2, y, z); g.add(water);
  // End rings.
  for (const x of [x0, x1]) {
    const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(r, 0.09, 8, 20), MAT.pipeSolid));
    ring.rotation.y = Math.PI / 2; ring.position.set(x, y, z); g.add(ring);
  }
  world.add(g);
  return g;
}
function vPipe(x, y0, y1, r, z) {
  const g = new THREE.Group();
  const len = y0 - y1;
  const shell = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 18, 1, true), MAT.pipeShell));
  shell.position.set(x, (y0 + y1) / 2, z); g.add(shell);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.72, r * 0.72, len, 14), MAT.pipeWater);
  water.position.set(x, (y0 + y1) / 2, z); g.add(water);
  world.add(g);
  return g;
}
// Small pipes at y = 1.5: main drain -> junction, second drain -> junction, junction -> down pipe.
hPipe(DRAIN_X, 2.0, 1.5, 0.5, 0.9);
hPipe(2.0, 4.5, 1.5, 0.5, 0.9);
vPipe(DRAIN_X, STREET_Y, 1.5, 0.5, 0.9);
vPipe(4.5, STREET_Y, 1.5, 0.5, 0.9);
// Down pipe at x = 5.2 from the small-pipe level to the big tunnel.
vPipe(5.2, 1.5, -2.5, 0.62, 0.9);
hPipe(2.0, 5.2, 1.5, 0.55, 0.9);

// Big sewer tunnel at y = -2.5: concrete shell + water stream at the bottom.
const tunnel = new THREE.Group();
world.add(tunnel);
{
  const shell = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 12.6, 22, 1, true), MAT.tunnelShell));
  shell.rotation.z = Math.PI / 2; shell.position.set(0, -2.5, 0.4); tunnel.add(shell);
  // Concrete rings along the tunnel.
  for (const x of [-5, -2.5, 0, 2.5, 5]) {
    const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.1, 8, 24), MAT.concreteRing));
    ring.rotation.y = Math.PI / 2; ring.position.set(x, -2.5, 0.4); tunnel.add(ring);
  }
  // Water stream along the bottom of the tunnel.
  const stream = box(12.4, 0.5, 1.3, MAT.streamWater);
  stream.position.set(0, -3.25, 0.4); tunnel.add(stream);
  // Tunnel end caps (open at both ends, dark inside).
  for (const x of [-6.3, 6.3]) {
    const cap = new THREE.Mesh(new THREE.CircleGeometry(1.15, 22),
      new THREE.MeshBasicMaterial({ color: 0x2b3a4a }));
    cap.position.set(x, -2.5, 0.4);
    cap.rotation.y = x < 0 ? -Math.PI / 2 : Math.PI / 2;
    tunnel.add(cap);
  }
}
// Outflow pipes from the tunnel: left down to the treatment plant, right down to the river.
vPipe(-4.2, -2.5, -4.6, 0.5, 0.9);
vPipe(5.6, -2.5, -5.4, 0.5, 0.9);

// Flow arrows inside the pipes (cones travelling +x / down).
const arrows = [];
function addArrow(x, y, z, rotZ, path) {
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.6, 10), MAT.arrow);
  a.rotation.z = rotZ;
  a.position.set(x, y, z);
  a.userData.path = path;
  world.add(a); arrows.push(a);
  return a;
}
// Small-pipe arrows (move +x along y=1.5, x -2..5.2).
for (let i = 0; i < 4; i++) addArrow(0, 1.5, 0.9, -Math.PI / 2, { kind: 'h', x0: -1.8, x1: 5.0, y: 1.5, z: 0.9, off: i * 0.25, speed: 0.09 });
// Tunnel arrows (move +x along y=-3.0, x -6..6).
for (let i = 0; i < 5; i++) addArrow(0, -3.0, 0.9, -Math.PI / 2, { kind: 'h', x0: -5.8, x1: 6.0, y: -3.0, z: 0.9, off: i * 0.2, speed: 0.11 });
// Down arrows into the treatment plant and the river.
for (let i = 0; i < 2; i++) addArrow(-4.2, -3.5, 0.9, Math.PI, { kind: 'v', x: -4.2, y0: -2.8, y1: -4.4, z: 0.9, off: i * 0.5, speed: 0.12 });
for (let i = 0; i < 2; i++) addArrow(5.6, -4.0, 0.9, Math.PI, { kind: 'v', x: 5.6, y0: -2.8, y1: -5.2, z: 0.9, off: i * 0.5, speed: 0.12 });

// ---------------------------------------------------------------- treatment plant (left, bottom) + river (right, bottom)
const plant = new THREE.Group();
world.add(plant);
{
  const base = box(4.6, 0.4, 2.2, MAT.concrete);
  base.position.set(-4.4, -6.6, 0.4); plant.add(base);
  // Three round tanks with water tops.
  for (let i = 0; i < 3; i++) {
    const tx = -6.0 + i * 1.6;
    const tank = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 1.7, 18), MAT.tank));
    tank.position.set(tx, -5.6, 0.4); plant.add(tank);
    const rim = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.07, 8, 20), MAT.tankTeal));
    rim.rotation.x = Math.PI / 2; rim.position.set(tx, -4.78, 0.4); plant.add(rim);
    const top = new THREE.Mesh(new THREE.CircleGeometry(0.66, 18), MAT.waterLight);
    top.rotation.x = -Math.PI / 2; top.position.set(tx, -4.8, 0.4); plant.add(top);
  }
  // Small plant building with a chimney.
  const bld = box(1.4, 1.4, 1.2, MAT.plantWall);
  bld.position.set(-1.4, -5.9, 0.2); plant.add(bld);
  const bRoof = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.1, 0.7, 4), MAT.roofTeal));
  bRoof.position.set(-1.4, -4.85, 0.2); bRoof.rotation.y = Math.PI / 4; plant.add(bRoof);
  const chim = box(0.3, 1.2, 0.3, MAT.roof);
  chim.position.set(-1.0, -4.7, 0.2); plant.add(chim);
  // Clean-water pipe from the tanks to the river.
  hPipe(-2.8, 2.6, -5.6, 0.34, 0.9);
}
// River (right, bottom): blue water with banks and reeds.
const river = new THREE.Group();
world.add(river);
{
  const water = box(4.6, 0.5, 2.4, MAT.water);
  water.position.set(4.6, -6.0, 0.4); river.add(water);
  for (let i = 0; i < 5; i++) {
    const wave = box(0.9, 0.14, 0.5, MAT.waterLight);
    wave.position.set(2.8 + i * 0.75, -5.72, 0.9);
    wave.userData.i = i;
    river.add(wave);
    wave.userData.isWave = true;
  }
  const bankTop = box(4.6, 0.35, 0.6, MAT.riverBank);
  bankTop.position.set(4.6, -5.6, -0.7); river.add(bankTop);
  const bankBot = box(4.6, 0.35, 0.6, MAT.riverBank);
  bankBot.position.set(4.6, -6.35, 1.5); river.add(bankBot);
  // Reeds on the far bank.
  for (let i = 0; i < 4; i++) {
    const reed = box(0.08, 0.9, 0.08, MAT.leaf);
    reed.position.set(3.0 + i * 1.0, -5.1, -0.7);
    reed.rotation.z = (i - 1.5) * 0.12;
    river.add(reed);
  }
}
const riverWaves = river.children.filter(c => c.userData.isWave);

// ---------------------------------------------------------------- rain streaks (160, deterministic)
const RAIN_N = 160;
const rainStreaks = [];
{
  const geo = new THREE.BoxGeometry(0.07, 0.95, 0.07);
  const mat = new THREE.MeshBasicMaterial({ color: 0x9fc8e8, transparent: true, opacity: 0.75 });
  for (let i = 0; i < RAIN_N; i++) {
    const m = new THREE.Mesh(geo, mat);
    m.userData = {
      x: -7 + rng() * 14,
      y0: -6 + rng() * 21,
      z: 0.5 + rng() * 3.5,
      speed: 11 + rng() * 5,
    };
    m.position.set(m.userData.x, m.userData.y0, m.userData.z);
    m.rotation.z = 0.12;
    world.add(m); rainStreaks.push(m);
  }
}

// ---------------------------------------------------------------- puddle + street streams
const puddle = new THREE.Group();
puddle.position.set(-0.6, STREET_Y + 0.08, 0.9);
const puddleMat = MAT.water.clone();
const puddleMat2 = MAT.waterLight.clone();
{
  const p1 = new THREE.Mesh(new THREE.CylinderGeometry(1.9, 1.9, 0.1, 20), puddleMat);
  p1.scale.z = 0.45; puddle.add(p1);
  const p2 = new THREE.Mesh(new THREE.CylinderGeometry(1.0, 1.0, 0.12, 16), puddleMat2);
  p2.position.set(0.9, 0.02, 0.1); p2.scale.z = 0.45; puddle.add(p2);
  world.add(puddle);
}
const streamMat = MAT.water.clone();
const streetStreams = [];
for (let i = 0; i < 3; i++) {
  const s = box(1.1, 0.08, 0.35, streamMat);
  s.position.set(0, STREET_Y + 0.1, 1.5);
  s.userData.x0 = 2.5 + i * 1.6;
  world.add(s); streetStreams.push(s);
}

// ---------------------------------------------------------------- timeline helpers
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
// Camera travels down the cutaway following the water, then rises back to the sunny street.
const CAMY_KEYS = [[0, 6.0], [10, 5.0], [20, 2.5], [30, 0.0], [40, -2.0], [50, 6.0], [60, 6.0]];
const CAMZ_KEYS = [[0, 27], [60, 27]];
const CAMX_KEYS = [[0, 0], [40, 0.6], [50, 0], [60, 0]];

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
  { t0: 0.3, t1: 10.2, text: 'TOO MUCH RAIN', sub: 'The ground cannot soak it up!', accent: BLUE },
  { t0: 10.4, t1: 20.2, text: 'STORM DRAINS', sub: 'The grates swallow the water!', accent: TEAL },
  { t0: 20.4, t1: 30.2, text: 'SECRET PIPES', sub: 'Underground rivers carry it away!', accent: BLUE },
  { t0: 30.4, t1: 40.2, text: 'BIGGER AND BIGGER', sub: 'Small pipes join one great stream!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'RIVER AND TREATMENT', sub: 'Cleaned before it returns to nature!', accent: GREEN },
  { t0: 50.4, t1: 60, text: 'THE STREET DRIES', sub: 'The water never vanished!', accent: GREEN },
];
const SKY_RAIN = new THREE.Color(0x8fa8bd);
const SKY_SUN = new THREE.Color(0x7ec3ee);
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('WHERE DOES THE WATER GO?', W / 2, 92);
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
  // Green check at the dry-street recap (52-60 s), bottom right.
  const chk = eio(seg(t, 52, 52.8));
  if (chk > 0.01) {
    ctx.globalAlpha = chk;
    ctx.fillStyle = GREEN;
    ctx.beginPath(); ctx.arc(920, 300, 92, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(878, 302); ctx.lineTo(912, 336); ctx.lineTo(966, 268); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  const rain = 1 - ss(seg(t, 47, 52));            // rain stops ~47-52 s
  const sunF = ss(seg(t, 48, 55));                // sun comes out 48-55 s
  const swirlF = ss(seg(t, 9, 11)) * (1 - ss(seg(t, 19, 21)));
  const colF = ss(seg(t, 10, 11)) * (1 - ss(seg(t, 29, 30)));
  const puddleF = ss(seg(t, 2, 8)) * (1 - ss(seg(t, 50, 57)));
  const streamF = ss(seg(t, 4, 6)) * (1 - ss(seg(t, 19, 21)));

  // Sky clears from rainy grey-blue to warm sunny blue; sun pops out.
  scene.background.copy(SKY_RAIN).lerp(SKY_SUN, sunF);
  sunMesh.visible = sunF > 0.02;
  sunMesh.scale.setScalar(0.4 + 0.6 * sunF);
  sunMesh.children[0].material.opacity = 1;
  sun.intensity = 2.2 + 0.8 * sunF;

  // Rain streaks fall and fade with the rain.
  for (const m of rainStreaks) {
    const u = m.userData;
    const span = 21;
    const y = ((u.y0 - t * u.speed) % span + span) % span - 6;
    m.position.y = y;
    m.visible = rain > 0.03;
    m.material.opacity = 0.75 * rain;
  }
  // Clouds drift left and brighten into white as the sun comes out.
  clouds.forEach((c, i) => {
    const span = 26;
    c.position.x = (((c.userData.baseX - t * 0.25 * (0.7 + i * 0.1)) % span) + span) % span - 13;
    c.position.y = c.userData.baseY + 0.15 * Math.sin(t * 0.4 + i);
    c.children.forEach(p => {
      p.material.color.copy(new THREE.Color(0x9aa7b5)).lerp(new THREE.Color(0xffffff), sunF);
    });
  });

  // Puddle grows with the rain, shrinks as the street dries.
  puddle.visible = puddleF > 0.02;
  puddle.scale.setScalar(0.4 + 0.6 * puddleF);
  puddle.children.forEach((p, i) => { p.material.opacity = (i === 0 ? 0.85 : 0.85) * puddleF; });
  // Street streams run toward the drain during beat 2.
  streetStreams.forEach((s, i) => {
    const u = ((t * 0.9 + i * 0.35) % 1);
    s.position.x = s.userData.x0 - u * (s.userData.x0 - DRAIN_X - 0.6);
    s.visible = streamF > 0.05;
    s.material.opacity = 0.85 * streamF;
  });
  // Drain swirls spin while the water pours down.
  swirl.visible = swirlF > 0.02;
  swirl.rotation.y = t * 6;
  swirl.scale.setScalar(Math.max(0.2, swirlF));
  swirl2.visible = swirlF > 0.02;
  swirl2.rotation.y = -t * 6;
  swirl2.scale.setScalar(Math.max(0.2, swirlF));
  column.visible = colF > 0.03;
  column.material.opacity = 0.9 * colF;
  column2.visible = colF > 0.03;
  column2.material.opacity = 0.9 * colF;

  // Flow arrows travel their paths.
  for (const a of arrows) {
    const p = a.userData.path;
    if (p.kind === 'h') {
      const u = (t * p.speed + p.off) % 1;
      a.position.x = p.x0 + u * (p.x1 - p.x0);
      a.position.y = p.y + 0.1 * Math.sin(t * 3 + u * 9);
    } else {
      const u = (t * p.speed + p.off) % 1;
      a.position.y = p.y0 - u * (p.y0 - p.y1);
    }
    a.visible = true;
  }
  // River waves bob.
  riverWaves.forEach((w, i) => {
    w.position.y = -5.72 + 0.05 * Math.sin(t * 2 + i * 1.3);
    w.position.x = 2.8 + i * 0.75 + 0.08 * Math.sin(t * 1.2 + i);
  });

  // Camera: travel down the cutaway following the water, then rise back up.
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
