// "Why Ice Floats on Water" — 60 s film (Three.js / Lemo format, original code).
// Glass of water + floating ice cube -> H2O molecules tumbling ->
// freezing locks them into a hexagonal crystal with empty space ->
// balance scale: ice lighter than the same water -> cube floats,
// most of it below the waterline -> winter lake, fish safe under ice.
// Units are metres-ish. X = across, Y = up, Z = toward camera.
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
const WATERLINE_Y = 7.3;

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
  wood: new THREE.MeshStandardMaterial({ color: 0xb07a45, roughness: 0.85 }),
  woodDark: new THREE.MeshStandardMaterial({ color: 0x8a5a28, roughness: 0.9 }),
  glass: new THREE.MeshStandardMaterial({ color: 0xcfe8f2, roughness: 0.1, metalness: 0.1, transparent: true, opacity: 0.22, side: THREE.DoubleSide }),
  glassRim: new THREE.MeshStandardMaterial({ color: 0xe8f4fa, roughness: 0.2, metalness: 0.3 }),
  water: new THREE.MeshStandardMaterial({ color: 0x3fa7d6, roughness: 0.15, metalness: 0.1, transparent: true, opacity: 0.55 }),
  waterDeep: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.2, transparent: true, opacity: 0.85 }),
  ice: new THREE.MeshStandardMaterial({ color: 0xf2fbff, roughness: 0.25, metalness: 0.05 }),
  iceEdge: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2 }),
  lemon: new THREE.MeshStandardMaterial({ color: 0xffd23e, roughness: 0.6 }),
  lemonPulp: new THREE.MeshStandardMaterial({ color: 0xfff3a0, roughness: 0.6 }),
  oxygen: new THREE.MeshStandardMaterial({ color: 0xe5482f, roughness: 0.4, emissive: 0x7a1508, emissiveIntensity: 0.35 }),
  hydrogen: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 }),
  bond: new THREE.MeshStandardMaterial({ color: 0x9aa5ad, roughness: 0.5 }),
  gap: new THREE.MeshStandardMaterial({ color: 0x9fd4e8, roughness: 0.3, transparent: true, opacity: 0 }),
  hexRing: new THREE.MeshStandardMaterial({ color: 0x7cc4e8, roughness: 0.4, transparent: true, opacity: 0 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.35, metalness: 0.8 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.5, metalness: 0.6 }),
  snow: new THREE.MeshStandardMaterial({ color: 0xf4f8ff, roughness: 0.95 }),
  pine: new THREE.MeshStandardMaterial({ color: 0x2e7d4f, roughness: 0.9, flatShading: true }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x6b4a2a, roughness: 0.9 }),
  fish: new THREE.MeshStandardMaterial({ color: 0xff7a1a, roughness: 0.6, emissive: 0x903a00, emissiveIntensity: 0.35 }),
  fishBelly: new THREE.MeshStandardMaterial({ color: 0xffe1b0, roughness: 0.6 }),
  cloud: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 }),
  pot: new THREE.MeshStandardMaterial({ color: 0xc25a3a, roughness: 0.9 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  sparkle: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 }),
  upArrow: new THREE.MeshBasicMaterial({ color: 0x2e9e4f, transparent: true, opacity: 0 }),
};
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

// ---------------------------------------------------------------- sky dressing: sun + drifting clouds
const sunDisc = new THREE.Mesh(new THREE.CircleGeometry(1.1, 24), new THREE.MeshBasicMaterial({ color: 0xffd23e }));
sunDisc.position.set(-5.6, 15, -3); world.add(sunDisc);
const sunHalo = new THREE.Mesh(new THREE.CircleGeometry(1.8, 24), new THREE.MeshBasicMaterial({ color: 0xffd23e, transparent: true, opacity: 0.25, depthWrite: false }));
sunHalo.position.set(-5.6, 15, -3.05); world.add(sunHalo);
const clouds = [];
for (const [cx, cy, s] of [[3.5, 17, 1], [-3, 16.5, 0.8], [5.5, 17.5, 0.6]]) {
  const c = new THREE.Group();
  for (const [ox, oy, r] of [[0, 0, 0.9], [0.9, 0.15, 0.65], [-0.9, 0.1, 0.6]]) {
    const puff = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10), MAT.cloud);
    puff.position.set(ox, oy, 0); puff.scale.y = 0.6; c.add(puff);
  }
  c.position.set(cx, cy, -2.5); c.scale.setScalar(s); c.userData.x0 = cx;
  world.add(c); clouds.push(c);
}

// ---------------------------------------------------------------- table + plant
{
  const table = box(13, 0.6, 6, MAT.wood);
  table.position.set(0, -0.3, 0); world.add(table);
  const edge = box(13, 0.25, 0.3, MAT.woodDark);
  edge.position.set(0, -0.15, 2.95); world.add(edge);
  const plant = new THREE.Group();
  const pot = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.32, 0.6, 10), MAT.pot));
  pot.position.y = 0.3; plant.add(pot);
  for (let i = 0; i < 5; i++) {
    const leaf = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.28, 1.3, 6), MAT.leaf));
    leaf.position.set((rng() - 0.5) * 0.5, 1.1, (rng() - 0.5) * 0.5);
    leaf.rotation.z = (rng() - 0.5) * 0.7; plant.add(leaf);
  }
  plant.position.set(-4.4, 0, 0.8); world.add(plant);
}

// ---------------------------------------------------------------- glass group (beats 1, 2, 3, 5)
const glassGroup = new THREE.Group();
world.add(glassGroup);
{
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(2.6, 2.35, 9, 32, 1, true), MAT.glass);
  wall.position.y = 4.5; glassGroup.add(wall);
  const bottom = new THREE.Mesh(new THREE.CylinderGeometry(2.35, 2.35, 0.3, 32), MAT.glassRim);
  bottom.position.y = 0.15; glassGroup.add(bottom);
  const rim = shadowed(new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.12, 10, 32), MAT.glassRim));
  rim.rotation.x = Math.PI / 2; rim.position.y = 9; glassGroup.add(rim);
  const water = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.3, 6.6, 32), MAT.water);
  water.position.y = 4.0; glassGroup.add(water);
  const surface = new THREE.Mesh(new THREE.CylinderGeometry(2.45, 2.45, 0.08, 32),
    new THREE.MeshStandardMaterial({ color: 0x7cc4e8, roughness: 0.1, transparent: true, opacity: 0.7 }));
  surface.position.y = WATERLINE_Y; glassGroup.add(surface);
  // Lemon slice on the rim, for warmth.
  const lemon = new THREE.Group();
  const disc = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.85, 0.18, 20), MAT.lemon));
  disc.rotation.x = Math.PI / 2; lemon.add(disc);
  const pulp = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 0.2, 20), MAT.lemonPulp);
  pulp.rotation.x = Math.PI / 2; lemon.add(pulp);
  lemon.position.set(2.35, 9.1, 0.6); lemon.rotation.z = -0.5; glassGroup.add(lemon);
}
// Ice cube in the glass (92% submerged: top sits just above the waterline).
const iceCube = new THREE.Group();
glassGroup.add(iceCube);
{
  const cube = box(2.5, 2.5, 2.5, MAT.ice); iceCube.add(cube);
  // Facet edges + sparkles so the cube reads as ice, not a plain block.
  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(2.5, 2.5, 2.5)),
    new THREE.LineBasicMaterial({ color: 0x2f7fc1 }));
  iceCube.add(edges);
  const inner = box(1.5, 1.5, 1.5, new THREE.MeshStandardMaterial({ color: 0x7cc4e8, roughness: 0.2, transparent: true, opacity: 0.7 }));
  iceCube.add(inner);
}
const sparkles = [];
for (const [sx, sy, sz] of [[0.7, 0.9, 1.16], [-0.6, -0.4, 1.16], [0.2, 0.3, -1.16]]) {
  const sp = new THREE.Mesh(new THREE.OctahedronGeometry(0.16), MAT.sparkle);
  sp.position.set(sx, sy, sz); iceCube.add(sp); sparkles.push(sp);
}
// Bubbles rising in the water.
const bubbles = [];
for (let i = 0; i < 5; i++) {
  const b = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 8),
    new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 }));
  b.position.set(-1.6 + i * 0.8, 1 + i, -0.5 + (i % 2) * 1.0);
  glassGroup.add(b); bubbles.push(b);
}
// Green push-up arrow above the cube (beat 5 only).
const upArrow = new THREE.Group();
{
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.6, 10), MAT.upArrow);
  shaft.position.y = 0; upArrow.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 12), MAT.upArrow);
  head.position.y = 1.3; upArrow.add(head);
  upArrow.position.set(0, 10.6, 0.5);
  glassGroup.add(upArrow);
}
// Waterline ring around the glass (beat 5 only).
const wlRing = new THREE.Mesh(new THREE.TorusGeometry(2.62, 0.06, 8, 40),
  new THREE.MeshBasicMaterial({ color: 0x2f7fc1, transparent: true, opacity: 0 }));
wlRing.rotation.x = Math.PI / 2; wlRing.position.y = WATERLINE_Y;
glassGroup.add(wlRing);

// ---------------------------------------------------------------- molecules (beats 2-3, inside the glass water)
function makeMolecule() {
  const g = new THREE.Group();
  const o = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), MAT.oxygen));
  g.add(o);
  const h1 = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), MAT.hydrogen));
  h1.position.set(0.52, 0.42, 0.12); g.add(h1);
  const h2 = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10), MAT.hydrogen));
  h2.position.set(-0.52, 0.42, -0.12); g.add(h2);
  const bondGeo = new THREE.CylinderGeometry(0.07, 0.07, 1, 6);
  const b1 = new THREE.Mesh(bondGeo, MAT.bond); setStrut(b1, new THREE.Vector3(0, 0, 0), new THREE.Vector3(0.52, 0.42, 0.12)); g.add(b1);
  const b2 = new THREE.Mesh(bondGeo, MAT.bond); setStrut(b2, new THREE.Vector3(0, 0, 0), new THREE.Vector3(-0.52, 0.42, -0.12)); g.add(b2);
  return g;
}
const molecules = [];
const liquidPos = [], crystalPos = [], molPhase = [];
{
  // Crystal lattice: centre + hexagonal ring + outer partial ring, flattened vertically.
  const cPos = [new THREE.Vector3(0, 5.4, 0.9)];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + Math.PI / 6;
    cPos.push(new THREE.Vector3(Math.cos(a) * 2.3, 5.4 + Math.sin(a) * 1.35, 0.9));
  }
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    cPos.push(new THREE.Vector3(Math.cos(a) * 4.0, 5.4 + Math.sin(a) * 2.1, 0.9));
  }
  for (let i = 0; i < 12; i++) {
    const m = makeMolecule();
    liquidPos.push(new THREE.Vector3((rng() - 0.5) * 3.4, 2.2 + rng() * 4.6, (rng() - 0.5) * 1.6));
    crystalPos.push(cPos[i]);
    molPhase.push(rng() * Math.PI * 2);
    world.add(m); molecules.push(m);
  }
}
// Empty-space gap diamonds (fade in as the crystal locks).
const gaps = [];
for (let i = 0; i < 6; i++) {
  const a = (i / 6) * Math.PI * 2;
  const d = new THREE.Mesh(new THREE.OctahedronGeometry(0.3), MAT.gap.clone());
  d.position.set(Math.cos(a) * 1.15, 5.4 + Math.sin(a) * 0.68, 0.9);
  world.add(d); gaps.push(d);
}
// Hexagon ring around the crystal (fades in with the lattice).
const hexRing = new THREE.Group();
{
  const R = 4.1, CY = 5.4;
  const geo = new THREE.CylinderGeometry(0.07, 0.07, 1, 6);
  for (let i = 0; i < 6; i++) {
    const a1 = (i / 6) * Math.PI * 2, a2 = ((i + 1) / 6) * Math.PI * 2;
    const strut = new THREE.Mesh(geo, MAT.hexRing.clone());
    setStrut(strut,
      new THREE.Vector3(Math.cos(a1) * R, CY + Math.sin(a1) * R * 0.58, 0.9),
      new THREE.Vector3(Math.cos(a2) * R, CY + Math.sin(a2) * R * 0.58, 0.9));
    hexRing.add(strut);
  }
  world.add(hexRing);
}

// ---------------------------------------------------------------- balance scale (beat 4)
const scaleGroup = new THREE.Group();
world.add(scaleGroup);
{
  const base = box(3.4, 0.4, 1.6, MAT.woodDark); base.position.set(0, 0.2, 0); scaleGroup.add(base);
  const post = box(0.5, 12.5, 0.5, MAT.woodDark); post.position.set(0, 6.4, 0); scaleGroup.add(post);
  const finial = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.4, 12, 10), MAT.brass));
  finial.position.set(0, 13.1, 0); scaleGroup.add(finial);
}
const beam = new THREE.Group();
beam.position.set(0, 12.6, 0);
scaleGroup.add(beam);
{
  const bar = box(9.2, 0.35, 0.35, MAT.brass); beam.add(bar);
  const hub = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 0.6, 14), MAT.steelDark));
  hub.rotation.x = Math.PI / 2; beam.add(hub);
}
function makePan(side) {
  const pan = new THREE.Group();
  pan.position.set(side * 4.3, -0.2, 0);
  beam.add(pan);
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 6), MAT.steelDark);
  rod.position.y = -0.55; pan.add(rod);
  const dish = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.15, 0.7, 0.35, 18), MAT.brass));
  dish.position.y = -1.25; pan.add(dish);
  return pan;
}
const panL = makePan(-1), panR = makePan(1);
const iceBlock = box(1.7, 1.7, 1.7, MAT.ice); iceBlock.position.y = -0.2; panL.add(iceBlock);
const iceBlockEdges = new THREE.LineSegments(
  new THREE.EdgesGeometry(new THREE.BoxGeometry(1.7, 1.7, 1.7)),
  new THREE.LineBasicMaterial({ color: 0xffffff }));
iceBlockEdges.position.y = -0.2; panL.add(iceBlockEdges);
const waterBlock = box(1.7, 1.7, 1.7, MAT.waterDeep); waterBlock.position.y = -0.2; panR.add(waterBlock);

// ---------------------------------------------------------------- winter lake (beat 6)
const lakeGroup = new THREE.Group();
world.add(lakeGroup);
{
  const bank = box(13, 2.2, 6, MAT.snow); bank.position.set(0, 0.1, 0); lakeGroup.add(bank);
  const water = box(9.6, 4.4, 4.6, new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.2, transparent: true, opacity: 0.6 })); water.position.set(0, 4.2, 0); lakeGroup.add(water);
  const sheet = box(10.2, 0.7, 5.0, new THREE.MeshStandardMaterial({ color: 0xd6f0fc, roughness: 0.2, transparent: true, opacity: 0.92 }));
  sheet.position.set(0, 6.75, 0); lakeGroup.add(sheet);
  const sheetEdge = box(10.2, 0.25, 5.0, MAT.snow); sheetEdge.position.set(0, 7.2, 0); lakeGroup.add(sheetEdge);
  // Snow drifts on the bank.
  for (const [dx, dz, s] of [[-4.8, 1.2, 1], [4.9, -1, 0.8], [-5.2, -1.4, 0.7]]) {
    const drift = new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 8), MAT.snow);
    drift.position.set(dx, 1.15, dz); drift.scale.set(s, 0.45 * s, s); lakeGroup.add(drift);
  }
  // Pine tree on the right bank.
  const tree = new THREE.Group();
  const trunk = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.36, 1.6, 8), MAT.trunk));
  trunk.position.y = 0.8; tree.add(trunk);
  for (let i = 0; i < 3; i++) {
    const cone = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.7 - i * 0.45, 2.0, 8), MAT.pine));
    cone.position.y = 2.2 + i * 1.5; tree.add(cone);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(1.7 - i * 0.45, 0.5, 8), MAT.snow);
    cap.position.y = 3.0 + i * 1.5; tree.add(cap);
  }
  tree.position.set(5.6, 1.0, 1.5); lakeGroup.add(tree);
  // Reeds on the left bank.
  for (let i = 0; i < 3; i++) {
    const reed = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 6), MAT.pine);
    reed.position.set(-5.4 + i * 0.35, 2.2, 0.8); reed.rotation.z = (i - 1) * 0.12; lakeGroup.add(reed);
  }
}
function makeFish() {
  const f = new THREE.Group();
  const body = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.55, 14, 10), MAT.fish));
  body.scale.set(1.5, 0.7, 0.5); f.add(body);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.5, 12, 8), MAT.fishBelly);
  belly.scale.set(1.3, 0.45, 0.4); belly.position.y = -0.18; f.add(belly);
  const tail = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.8, 4), MAT.fish));
  tail.rotation.z = Math.PI / 2; tail.scale.set(1, 1, 0.25); tail.position.x = -1.0; f.add(tail);
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0x2b2620 }));
  eye.position.set(0.55, 0.12, 0.28); f.add(eye);
  return f;
}
const fish1 = makeFish(), fish2 = makeFish();
fish1.scale.setScalar(1.25);
fish2.scale.setScalar(0.95);
lakeGroup.add(fish1); lakeGroup.add(fish2);

// ---------------------------------------------------------------- camera keys
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
const CAMZ_KEYS = [[0, 28], [9, 28], [11, 22], [29, 22], [31, 28], [39, 28], [41, 26], [49, 26], [51, 28], [60, 28]];
const CAMY_KEYS = [[0, 10], [9, 10], [11, 5.5], [29, 5.2], [31, 11], [39, 11], [41, 7], [49, 7], [51, 8], [60, 8]];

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
function tag(text, x, y, accent) {
  ctx.font = '700 34px Inter, system-ui, sans-serif';
  const w = ctx.measureText(text).width + 36;
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - 28, w, 56, 28); ctx.fill();
  ctx.fillStyle = accent;
  ctx.fillText(text, x - w / 2 + 18, y + 12);
}
const LABELS = [
  { t0: 0.3, t1: 10.2, text: 'A SOLID SHOULD SINK', sub: 'But ice breaks the rule!', accent: '#e5482f' },
  { t0: 10.4, t1: 20.2, text: 'TINY WATER MOLECULES', sub: 'Buzzing and sliding past each other!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'FREEZING LOCKS THEM IN', sub: 'A crystal full of empty space!', accent: TEAL },
  { t0: 30.4, t1: 40.2, text: 'ICE IS LESS DENSE', sub: 'Lighter than the same water!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'THE WATER PUSHES IT UP', sub: 'Most of the cube hides below!', accent: GREEN },
  { t0: 50.4, t1: 60, text: 'LAKES FREEZE ON TOP', sub: 'Fish stay safe below!', accent: BLUE },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 30px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('W H Y   I C E   F L O A T S   O N   W A T E R', W / 2, 92);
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
  // Big "?" beside the glass in beat 1.
  const q = eio(seg(t, 0.8, 1.4)) * (1 - seg(t, 9.2, 10.2));
  if (q > 0.01) {
    ctx.globalAlpha = q;
    ctx.fillStyle = '#e5482f';
    ctx.beginPath(); ctx.arc(868, 430, 78, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 110px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', 868, 470);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }
  // ICE / WATER tags on the scale (beat 4). Positions tuned from the t=35 still.
  const sc = eio(seg(t, 30.6, 31.2)) * (1 - seg(t, 39.2, 40));
  if (sc > 0.01) {
    ctx.globalAlpha = sc;
    tag('ICE', 218, 800, '#2f7fc1');
    tag('WATER', 862, 950, '#1f6fb0');
    ctx.globalAlpha = 1;
  }
  // Dashed waterline + label (beat 5). Positions tuned from the t=45 still.
  const wl = eio(seg(t, 40.6, 41.2)) * (1 - seg(t, 49.2, 50));
  if (wl > 0.01) {
    ctx.globalAlpha = wl;
    ctx.strokeStyle = '#2f7fc1'; ctx.lineWidth = 5; ctx.setLineDash([18, 14]);
    ctx.beginPath(); ctx.moveTo(330, 928); ctx.lineTo(750, 928); ctx.stroke();
    ctx.setLineDash([]);
    tag('WATERLINE', 880, 928, '#2f7fc1');
    ctx.globalAlpha = 1;
  }
  // Green check at the safe finish (52-60 s), bottom right.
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
  const u = ss(seg(t, 20, 27));            // liquid -> crystal morph
  const molIn = ss(seg(t, 10, 11.5));       // molecules appear
  const molOut = 1 - ss(seg(t, 29.3, 30.3)); // molecules leave for the scale
  const molVis = molIn * molOut;

  // --- set visibility ---
  glassGroup.visible = (t < 30) || (t >= 40 && t < 50);
  scaleGroup.visible = t >= 30 && t < 40;
  lakeGroup.visible = t >= 50;
  const glassPop = t >= 40 ? 0.92 + 0.08 * ss(seg(t, 40, 40.8)) : 1;
  glassGroup.scale.setScalar(glassPop);
  const scalePop = 0.85 + 0.15 * ss(seg(t, 30, 30.8));
  scaleGroup.scale.setScalar(scalePop);
  const lakePop = 0.92 + 0.08 * ss(seg(t, 50, 50.8));
  lakeGroup.scale.setScalar(lakePop);

  // --- ice cube: bob + slow turn, riding at the waterline ---
  // (hidden during the molecule beats 10-30: the molecules are the focus)
  iceCube.visible = t < 10 || t >= 40;
  const bob = 0.07 * Math.sin(t * 1.4);
  iceCube.position.set(0, 6.3 + bob, 0);
  iceCube.rotation.y = 0.35 + 0.12 * Math.sin(t * 0.5);
  iceCube.rotation.z = 0.04 * Math.sin(t * 0.9);
  sparkles.forEach((sp, i) => {
    const s = 0.7 + 0.5 * Math.abs(Math.sin(t * 2 + i * 2.1));
    sp.scale.setScalar(s);
  });
  bubbles.forEach((b, i) => {
    b.position.y = 1 + ((t * 0.7 + i * 1.3) % 5.5);
    b.material.opacity = 0.55 * (1 - (b.position.y - 1) / 6);
  });

  // --- push-up arrow + waterline ring (beat 5) ---
  const up = ss(seg(t, 40.3, 41)) * (1 - ss(seg(t, 49, 50)));
  MAT.upArrow.opacity = 0.95 * up;
  upArrow.visible = up > 0.02;
  upArrow.position.y = 10.6 + 0.3 * Math.sin(t * 2.2);
  wlRing.material.opacity = 0.9 * up;
  wlRing.visible = up > 0.02;

  // --- molecules: tumble in liquid, lock into the crystal ---
  molecules.forEach((m, i) => {
    m.visible = molVis > 0.02;
    if (!m.visible) return;
    const jig = (1 - u) * 0.22;
    const px = lerp(liquidPos[i].x, crystalPos[i].x, u) + jig * Math.sin(t * 2.1 + molPhase[i]);
    const py = lerp(liquidPos[i].y, crystalPos[i].y, u) + jig * Math.cos(t * 1.7 + molPhase[i] * 1.3);
    const pz = lerp(liquidPos[i].z, crystalPos[i].z, u);
    m.position.set(px, py, pz);
    const s = (0.85 + 0.15 * u) * molVis;
    m.scale.setScalar(s);
    const settle = ss(seg(u, 0.5, 0.95)); // pure function of t: tumble -> still
    m.rotation.y = (t * (0.4 + (i % 3) * 0.2) + molPhase[i]) * (1 - settle);
    m.rotation.x = 0.3 * Math.sin(t * 0.8 + molPhase[i]) * (1 - settle);
    m.rotation.z = 0.03 * Math.sin(t * 3 + i) * settle;
  });
  gaps.forEach((d, i) => {
    d.material.opacity = 0.85 * u * molOut;
    d.visible = u > 0.02 && molOut > 0.02;
    d.rotation.y = t * 0.6 + i;
    const s = 0.8 + 0.25 * Math.sin(t * 2 + i * 1.4);
    d.scale.setScalar(s);
  });
  hexRing.children.forEach((strut) => {
    strut.material.opacity = 0.75 * u * molOut;
    strut.visible = u > 0.02 && molOut > 0.02;
  });

  // --- balance scale: tips toward the water side ---
  const tilt = -0.22 * eio(seg(t, 32, 37));
  beam.rotation.z = tilt;
  panL.rotation.z = -tilt;
  panR.rotation.z = -tilt;
  // The ice pan rises, the water pan sinks (extra bob on the beam).
  beam.position.y = 12.6 + 0.1 * Math.sin(t * 1.2) * (1 - Math.abs(tilt) / 0.22);

  // --- lake: fish swim under the ice ---
  const f1x = 1.8 * Math.sin(t * 0.45);
  fish1.position.set(f1x, 4.3 + 0.3 * Math.sin(t * 0.9), 2.5);
  fish1.rotation.y = Math.cos(t * 0.45) >= 0 ? 0 : Math.PI;
  fish1.rotation.z = 0.08 * Math.sin(t * 1.3);
  const f2x = -2.2 * Math.sin(t * 0.35 + 3.0);
  fish2.position.set(f2x, 3.2 + 0.25 * Math.sin(t * 1.1 + 2), 2.5);
  fish2.rotation.y = Math.cos(t * 0.35 + 3.0) >= 0 ? Math.PI : 0;
  fish2.rotation.z = -0.06 * Math.sin(t * 1.5);

  // --- sun: wide shots (-5.6, 15), zoomed molecule beats (-4.2, 12) ---
  const zf = ss(seg(t, 10, 11)) * (1 - ss(seg(t, 29.5, 30.5)));
  const sunX = lerp(-5.6, -4.2, zf), sunY = lerp(15, 12, zf);
  sunDisc.position.set(sunX, sunY, -3);
  sunHalo.position.set(sunX, sunY, -3.05);

  // --- clouds drift ---
  clouds.forEach((c, i) => {
    c.position.x = c.userData.x0 + 0.4 * Math.sin(t * 0.08 + i * 2);
  });
  sunHalo.material.opacity = 0.22 + 0.05 * Math.sin(t * 1.2);

  // --- camera ---
  const cz = keysAt(CAMZ_KEYS, t);
  const cy = keysAt(CAMY_KEYS, t);
  camera.position.set(0.3, cy + 2.5, cz);
  camera.lookAt(0.3, cy, 0);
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
