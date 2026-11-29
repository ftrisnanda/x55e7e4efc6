// "How an Elevator Never Falls" — 60 s film (Three.js / Lemo format, original code).
// Cutaway elevator shaft: normal ride + counterweight -> cable snaps ->
// safety brakes grip the rails -> governor trips -> buffers at the pit ->
// safe stop. Units are metres-ish. X = across, Y = up, Z = toward camera.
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

// Shaft geometry constants.
const CAR_X = -1.2, CW_X = 2.8;          // car / counterweight centres
const CAR_HW = 1.6, CAR_HH = 2.1;        // car half width / half height
const RAIL_L = -2.95, RAIL_R = 0.55;     // car guide rails
const CW_RAIL_L = 2.05, CW_RAIL_R = 3.55;
const SHEAVE_Y = 20.3, ROOF_Y = 22;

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
  wall: new THREE.MeshStandardMaterial({ color: 0xf6ead6, roughness: 0.95 }),
  wallSide: new THREE.MeshStandardMaterial({ color: 0xe8d9bd, roughness: 0.95 }),
  floorLine: new THREE.MeshStandardMaterial({ color: 0xd9c49a, roughness: 0.95 }),
  pitFloor: new THREE.MeshStandardMaterial({ color: 0x8a7f70, roughness: 1 }),
  roof: new THREE.MeshStandardMaterial({ color: 0xc9b18a, roughness: 0.95 }),
  rail: new THREE.MeshStandardMaterial({ color: 0x1f8a70, roughness: 0.4, metalness: 0.5 }),
  railCW: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.4, metalness: 0.5 }),
  car: new THREE.MeshStandardMaterial({ color: 0xffc53e, roughness: 0.55 }),
  carTrim: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.6 }),
  carDark: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.6, metalness: 0.4 }),
  glass: new THREE.MeshStandardMaterial({ color: 0x9fd4e8, roughness: 0.15, metalness: 0.2, transparent: true, opacity: 0.38 }),
  cable: new THREE.MeshStandardMaterial({ color: 0x3a3d42, roughness: 0.5, metalness: 0.6 }),
  cableSnap: new THREE.MeshStandardMaterial({ color: 0xe5482f, roughness: 0.5, metalness: 0.4 }),
  steel: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.45, metalness: 0.6 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x33363b, roughness: 0.5, metalness: 0.6 }),
  brass: new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.35, metalness: 0.8 }),
  brake: new THREE.MeshStandardMaterial({ color: 0xff7a2f, roughness: 0.5, metalness: 0.3 }),
  spring: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.5, metalness: 0.4 }),
  door: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.7 }),
  doorFrame: new THREE.MeshStandardMaterial({ color: 0xf8f4e8, roughness: 0.8 }),
  jacket: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.8 }),
  skin: new THREE.MeshStandardMaterial({ color: 0xf0c08c, roughness: 0.8 }),
  cap: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.8 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  pot: new THREE.MeshStandardMaterial({ color: 0xc25a3a, roughness: 0.9 }),
  bench: new THREE.MeshStandardMaterial({ color: 0x8a5a28, roughness: 0.9 }),
  lamp: new THREE.MeshBasicMaterial({ color: 0xffe9a3 }),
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

// ---------------------------------------------------------------- shaft (static dressing)
// Back wall, side walls, pit floor, roof.
{
  const back = new THREE.Mesh(new THREE.PlaneGeometry(11.4, 23), MAT.wall);
  back.position.set(0, 11, -2.4); back.receiveShadow = true; world.add(back);
  for (const sx of [-1, 1]) {
    const side = box(0.5, 23, 4.4, MAT.wallSide);
    side.position.set(sx * 4.45, 11, -0.4); world.add(side);
  }
  const pit = box(11.4, 0.4, 4.4, MAT.pitFloor);
  pit.position.set(0, -0.2, -0.4); world.add(pit);
  const roof = box(11.4, 0.5, 4.4, MAT.roof);
  roof.position.set(0, ROOF_Y + 0.25, -0.4); world.add(roof);
}
// Floor lines + landing doors on the back wall (left side, one per floor).
for (const fy of [5, 10, 15, 20]) {
  const line = box(11.4, 0.22, 0.1, MAT.floorLine);
  line.position.set(0, fy, -2.32); world.add(line);
  const frame = box(1.5, 2.5, 0.12, MAT.doorFrame);
  frame.position.set(-3.4, fy + 1.25, -2.32); world.add(frame);
  const door = box(1.2, 2.3, 0.14, MAT.door);
  door.position.set(-3.4, fy + 1.15, -2.3); world.add(door);
  const seam = box(0.05, 2.3, 0.02, MAT.steelDark);
  seam.position.set(-3.4, fy + 1.15, -2.22); world.add(seam);
}
// Warm wall lamps (right side, between floors).
const lampGlows = [];
for (const ly of [7.5, 12.5, 17.5]) {
  const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.28, 12, 10), MAT.lamp);
  lamp.position.set(3.9, ly, -2.2); world.add(lamp);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(0.55, 20),
    new THREE.MeshBasicMaterial({ color: 0xffe9a3, transparent: true, opacity: 0.25, depthWrite: false }));
  halo.position.set(3.9, ly, -2.18); world.add(halo); lampGlows.push(halo);
}
// Lobby dressing at the pit: bench + potted plant (right side, out of the car's path).
{
  const bench = new THREE.Group();
  const seat = box(1.6, 0.14, 0.6, MAT.bench); seat.position.y = 0.55; bench.add(seat);
  for (const lx of [-0.7, 0.7]) { const leg = box(0.12, 0.5, 0.5, MAT.bench); leg.position.set(lx, 0.25, 0); bench.add(leg); }
  bench.position.set(3.8, 0, 1.1); world.add(bench);
  const plant = new THREE.Group();
  const pot = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.32, 0.24, 0.5, 10), MAT.pot));
  pot.position.y = 0.25; plant.add(pot);
  for (let i = 0; i < 5; i++) {
    const leaf = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.22, 1.1, 6), MAT.leaf));
    leaf.position.set((rng() - 0.5) * 0.4, 0.95, (rng() - 0.5) * 0.4);
    leaf.rotation.z = (rng() - 0.5) * 0.6; plant.add(leaf);
  }
  plant.position.set(-3.7, 0, 0.6); world.add(plant);
}

// ---------------------------------------------------------------- rails (full height)
for (const [x, mat] of [[RAIL_L, MAT.rail], [RAIL_R, MAT.rail], [CW_RAIL_L, MAT.railCW], [CW_RAIL_R, MAT.railCW]]) {
  const r = box(0.28, ROOF_Y, 0.28, mat);
  r.position.set(x, ROOF_Y / 2, -0.6); world.add(r);
}

// ---------------------------------------------------------------- sheave (pulley) at the top
const sheave = new THREE.Group();
sheave.position.set(0.8, SHEAVE_Y, -0.6);
world.add(sheave);
{
  const wheel = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.05, 0.35, 24), MAT.steelDark));
  wheel.rotation.x = Math.PI / 2; sheave.add(wheel);
  const hub = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.5, 12), MAT.brass));
  hub.rotation.x = Math.PI / 2; sheave.add(hub);
  const bracket = box(0.3, 1.2, 0.3, MAT.steel);
  bracket.position.set(0, 1.5, 0); sheave.add(bracket);
}
const sheaveWheel = sheave.children[0];

// ---------------------------------------------------------------- cables
// Intact: car top -> sheave -> counterweight top (3 straight segments).
// After the snap (t>=10.3): both ends hang loose from the sheave and sway.
const cableGeo = new THREE.CylinderGeometry(0.07, 0.07, 1, 8);
const cableL = new THREE.Mesh(cableGeo, MAT.cable); cableL.castShadow = true; world.add(cableL);
const cableTop = new THREE.Mesh(cableGeo, MAT.cable); cableTop.castShadow = true; world.add(cableTop);
const cableR = new THREE.Mesh(cableGeo, MAT.cable); cableR.castShadow = true; world.add(cableR);
const cableStub = new THREE.Mesh(cableGeo, MAT.cableSnap); cableStub.castShadow = true; world.add(cableStub); // short red stub on the car after the snap
const snapFlash = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24),
  new THREE.MeshBasicMaterial({ color: 0xe5482f, transparent: true, opacity: 0, depthWrite: false }));
snapFlash.position.set(CAR_X, 14, 0.2); world.add(snapFlash);

// ---------------------------------------------------------------- car group
const car = new THREE.Group();
world.add(car);
{
  const body = box(CAR_HW * 2, CAR_HH * 2, 1.2, MAT.car); car.add(body); // shallow shell: rider stands in the cavity behind the glass
  const roofBox = box(CAR_HW * 2 + 0.2, 0.3, 2.2, MAT.carTrim); roofBox.position.y = CAR_HH + 0.15; car.add(roofBox);
  const skirt = box(CAR_HW * 2 + 0.1, 0.25, 2.1, MAT.carDark); skirt.position.y = -CAR_HH - 0.1; car.add(skirt);
  // Front glass window (faces camera) with frame + door seams.
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 3.4), MAT.glass);
  glass.position.set(0, 0.2, 1.02); car.add(glass);
  for (const [w, h, x, y] of [[2.8, 0.14, 0, 1.95], [2.8, 0.14, 0, -1.55], [0.14, 3.6, -1.35, 0.2], [0.14, 3.6, 1.35, 0.2]]) {
    const f = box(w, h, 0.06, MAT.carTrim); f.position.set(x, y, 1.02); car.add(f);
  }
  const seam = box(0.05, 3.3, 0.03, MAT.carDark); seam.position.set(0, 0.2, 1.05); car.add(seam);
  // Floor indicator panel above the doors.
  const panel = box(0.9, 0.35, 0.06, MAT.carDark); panel.position.set(0, 1.95, 1.04); car.add(panel);
  const dot = new THREE.Mesh(new THREE.CircleGeometry(0.09, 12), new THREE.MeshBasicMaterial({ color: 0xffd23e }));
  dot.position.set(0, 1.95, 1.08); car.add(dot);
  // Roof detail: small vent + cable anchor.
  const vent = box(0.7, 0.18, 0.7, MAT.steelDark); vent.position.set(0.6, CAR_HH + 0.38, 0); car.add(vent);
  const anchor = box(0.3, 0.4, 0.3, MAT.steel); anchor.position.set(0, CAR_HH + 0.4, 0); car.add(anchor);
}
// Rider inside the car (visible through the glass), waves at the start and at the safe stop.
const rider = new THREE.Group();
rider.position.set(-0.3, -1.1, 0.62);
car.add(rider);
const riderBody = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.3, 0.6, 6, 12), MAT.jacket));
riderBody.position.y = 0.55; rider.add(riderBody);
const riderHead = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.25, 14, 12), MAT.skin));
riderHead.position.y = 1.25; rider.add(riderHead);
const riderCap = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), MAT.cap));
riderCap.position.y = 1.3; rider.add(riderCap);
const riderArm = new THREE.Group();
riderArm.position.set(0.3, 0.85, 0);
const armMesh = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.6, 8), MAT.jacket));
armMesh.position.y = 0.3; riderArm.add(armMesh);
rider.add(riderArm);
// Safety brakes: orange wedge blocks straddling the rails under the car
// (hidden until t=20), tied together by a dark under-car bar (always there).
{
  const bar = box(4.0, 0.25, 0.6, MAT.carDark);
  bar.position.set(0, -CAR_HH - 0.15, -0.6); car.add(bar);
}
const brakes = [];
for (const x of [RAIL_L, RAIL_R]) {
  const g = new THREE.Group();
  const wedge = box(0.6, 0.9, 0.7, MAT.brake); g.add(wedge);
  const jaw = box(0.22, 0.9, 0.78, MAT.steelDark);
  jaw.position.x = x === RAIL_L ? 0.2 : -0.2; g.add(jaw);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(0.75, 20),
    new THREE.MeshBasicMaterial({ color: 0xff7a2f, transparent: true, opacity: 0, depthWrite: false }));
  glow.position.set(0, 0, 0.8); g.add(glow);
  g.position.set(x - CAR_X, -CAR_HH - 0.55, -0.6);
  car.add(g); brakes.push(g);
}
// Fall speed lines beside the car (only while it slides down, 12-20 s).
const speedLines = [];
for (let i = 0; i < 6; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.1, 0.05),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 }));
  m.position.set(i % 2 === 0 ? -3.4 : 1.0, 0, 0.8);
  car.add(m); speedLines.push(m);
}

// ---------------------------------------------------------------- counterweight
const cw = new THREE.Group();
world.add(cw);
{
  const block = box(1.5, 2.6, 1.1, MAT.steel); cw.add(block);
  const stripe = box(1.5, 0.4, 0.06, new THREE.MeshStandardMaterial({ color: 0xffd23e, roughness: 0.6 }));
  stripe.position.set(0, 0.8, 0.58); cw.add(stripe);
  const stripe2 = box(1.5, 0.4, 0.06, MAT.steelDark);
  stripe2.position.set(0, -0.6, 0.58); cw.add(stripe2);
  const eye = box(0.3, 0.4, 0.3, MAT.steelDark); eye.position.y = 1.5; cw.add(eye);
}

// ---------------------------------------------------------------- governor (top right) + its rope to the car
const gov = new THREE.Group();
gov.position.set(3.5, 19.2, -0.2);
world.add(gov);
const govWheel = new THREE.Group();
gov.add(govWheel);
{
  const rim = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.7, 0.12, 10, 24), MAT.brass));
  govWheel.add(rim);
  for (let i = 0; i < 4; i++) {
    const spoke = box(0.1, 1.3, 0.08, MAT.brass);
    spoke.rotation.z = (i * Math.PI) / 4; govWheel.add(spoke);
  }
  const hub = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.3, 12), MAT.steelDark));
  hub.rotation.x = Math.PI / 2; govWheel.add(hub);
  const mount = box(0.25, 1.0, 0.25, MAT.steel);
  mount.position.set(0, 1.1, 0); gov.add(mount);
}
const govRopeGeo = new THREE.CylinderGeometry(0.045, 0.045, 1, 6);
const govRopeH = new THREE.Mesh(govRopeGeo, MAT.cable); govRopeH.castShadow = true; world.add(govRopeH); // horizontal run: governor -> above the car
const govRope = new THREE.Mesh(govRopeGeo, MAT.cable); govRope.castShadow = true; world.add(govRope); // vertical drop onto the car roof
const govRopeGlow = new THREE.Mesh(govRopeGeo, new THREE.MeshBasicMaterial({ color: 0x2e9e4f, transparent: true, opacity: 0 }));
world.add(govRopeGlow);
// Green signal dots travelling down the governor rope at the trip (32-34 s).
const sigDots = [];
for (let i = 0; i < 5; i++) {
  const d = new THREE.Mesh(new THREE.SphereGeometry(0.13, 10, 8),
    new THREE.MeshBasicMaterial({ color: 0x2e9e4f, transparent: true, opacity: 0 }));
  world.add(d); sigDots.push(d);
}

// ---------------------------------------------------------------- buffers (pit)
const buffers = [];
function makeBuffer(x) {
  const g = new THREE.Group();
  const base = box(0.9, 0.25, 0.9, MAT.steelDark); base.position.y = 0.12; g.add(base);
  const rings = [];
  for (let i = 0; i < 4; i++) {
    const ring = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.09, 8, 18), MAT.spring));
    ring.rotation.x = Math.PI / 2; ring.position.y = 0.4 + i * 0.26; g.add(ring); rings.push(ring);
  }
  const top = box(0.8, 0.18, 0.8, MAT.steel); top.position.y = 1.3; g.add(top);
  g.position.set(x, 0, -0.6);
  g.userData.rings = rings; g.userData.top = top;
  world.add(g); buffers.push(g);
  return g;
}
makeBuffer(-1.9); makeBuffer(-0.5); makeBuffer(CW_X);

// ---------------------------------------------------------------- timeline
// carY: ride up 0-10, snap dip + slow slide 10-20, brakes hold 20-40,
// gentle descent to the buffers 40-50, rest 50-60.
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
const CAR_KEYS = [[0, 3], [9, 10], [10, 10], [12, 9.3], [20, 7.2], [30, 7.0], [40, 7.0], [50, 3.6], [60, 3.6]];
function carYAt(t) { return keysAt(CAR_KEYS, t); }
function cwYAt(t) { return clamp(19 - carYAt(t), 2.5, 17.5); }
function snappedAt(t) { return ss(seg(t, 10.2, 10.6)); }
function brakeAt(t) { return eio(seg(t, 20, 21)); }
function govTripAt(t) { return ss(seg(t, 31.5, 32.5)) * (1 - ss(seg(t, 34.5, 36))); }
function bufferSquashAt(t) { return ss(seg(t, 47, 49.5)) * (1 - ss(seg(t, 56, 58))); }
function fallSpeedAt(t) { return ss(seg(t, 12, 13)) * (1 - ss(seg(t, 19, 20.5))); }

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
  { t0: 0.3, t1: 10.2, text: 'BALANCED', sub: 'The counterweight pulls up!', accent: TEAL },
  { t0: 10.4, t1: 20.2, text: 'THE CABLE SNAPS!', sub: 'The car starts to fall!', accent: '#e5482f' },
  { t0: 20.4, t1: 30.2, text: 'SAFETY BRAKES', sub: 'They grip the rails!', accent: ACCENT },
  { t0: 30.4, t1: 40.2, text: 'THE GOVERNOR', sub: 'It watches the speed!', accent: BLUE },
  { t0: 40.4, t1: 50.2, text: 'BUFFERS WAIT BELOW', sub: 'A giant cushion!', accent: ACCENT },
  { t0: 50.4, t1: 60, text: 'YOU ARE SAFE', sub: 'It is caught, every time!', accent: GREEN },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 30px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('H O W   A N   E L E V A T O R   N E V E R   F A L L S', W / 2, 92);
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
  // Green check at the safe stop (52-60 s), bottom right, clear of the car.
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
  const cy = carYAt(t), wy = cwYAt(t);
  const snap = snappedAt(t), brake = brakeAt(t), trip = govTripAt(t);
  const squash = bufferSquashAt(t), fall = fallSpeedAt(t);

  // Car + counterweight.
  car.position.set(CAR_X, cy, 0);
  car.rotation.z = fall * 0.012 * Math.sin(t * 9); // slight shudder while sliding
  cw.position.set(CW_X, wy, -0.6);

  // Sheave turns while the car moves (before the snap only).
  sheaveWheel.rotation.z = -cy * 0.9 * (1 - snap);

  // Cables.
  if (snap < 0.5) {
    cableL.material = MAT.cable;
    setStrut(cableL, new THREE.Vector3(CAR_X, cy + CAR_HH + 0.4, -0.6), new THREE.Vector3(CAR_X, SHEAVE_Y, -0.6));
    setStrut(cableTop, new THREE.Vector3(CAR_X, SHEAVE_Y, -0.6), new THREE.Vector3(CW_X, SHEAVE_Y, -0.6));
    setStrut(cableR, new THREE.Vector3(CW_X, SHEAVE_Y, -0.6), new THREE.Vector3(CW_X, wy + 1.5, -0.6));
    cableL.visible = cableTop.visible = cableR.visible = true;
    cableStub.visible = false;
  } else {
    // Both ends hang loose from the sheave, swaying gently.
    const sway = 0.12 * Math.sin(t * 2.2);
    const sway2 = 0.1 * Math.sin(t * 1.7 + 1.3);
    cableTop.visible = false;
    setStrut(cableL, new THREE.Vector3(CAR_X, SHEAVE_Y, -0.6),
      new THREE.Vector3(CAR_X + sway * 8, SHEAVE_Y - 4.2, -0.6));
    cableL.material = MAT.cableSnap;
    setStrut(cableR, new THREE.Vector3(CW_X, SHEAVE_Y, -0.6),
      new THREE.Vector3(CW_X + sway2 * 8, SHEAVE_Y - 3.4, -0.6));
    cableR.material = MAT.cableSnap;
    cableL.visible = cableR.visible = true;
    // Short red stub left on the car roof.
    setStrut(cableStub, new THREE.Vector3(CAR_X, cy + CAR_HH + 0.4, -0.6), new THREE.Vector3(CAR_X + 0.25, cy + CAR_HH + 1.1, -0.6));
    cableStub.visible = true;
  }
  // Red snap flash right at the break.
  const flash = ss(seg(t, 10.2, 10.4)) * (1 - ss(seg(t, 10.7, 11.4)));
  snapFlash.material.opacity = 0.85 * flash;
  snapFlash.position.set(CAR_X, cy + CAR_HH + 1.2, 0.4);
  snapFlash.visible = flash > 0.02;
  snapFlash.scale.setScalar(1 + 0.6 * (1 - flash));

  // Safety brakes: scale in and clamp at 20 s, orange glow flash as they bite.
  brakes.forEach((g) => {
    g.visible = brake > 0.02;
    g.scale.setScalar(0.4 + 0.6 * brake);
    const glow = g.children[2];
    glow.material.opacity = 0.8 * ss(seg(t, 20, 20.3)) * (1 - ss(seg(t, 21.5, 23)));
  });

  // Fall speed lines while sliding.
  speedLines.forEach((m, i) => {
    m.material.opacity = 0.55 * fall;
    m.position.y = ((t * 6 + i * 1.3) % 7) - 3.5;
    m.visible = fall > 0.05;
  });

  // Governor: spins steadily, with a fast burst at the trip (pure function of t).
  govWheel.rotation.z = -(t * 1.5 + 18 * eio(seg(t, 31.5, 34)));
  // Governor rope: horizontal run from the governor, then a vertical drop
  // onto the car roof, re-aimed every frame.
  const ropeTop = new THREE.Vector3(0.2, 18.5, -0.2);
  const ropeBot = new THREE.Vector3(0.2, cy + CAR_HH + 0.4, -0.2);
  setStrut(govRopeH, new THREE.Vector3(3.5, 18.5, -0.2), ropeTop);
  setStrut(govRope, ropeTop, ropeBot);
  setStrut(govRopeGlow, ropeTop, ropeBot);
  govRopeGlow.material.opacity = 0.85 * trip;
  govRopeGlow.visible = trip > 0.02;
  // Signal dots travel down the rope during the trip.
  sigDots.forEach((d, i) => {
    const u = ((t * 0.9 + i * 0.2) % 1);
    d.position.lerpVectors(ropeTop, ropeBot, u);
    d.material.opacity = 0.95 * trip;
    d.visible = trip > 0.05;
  });

  // Buffers: compress as the car settles toward them (47-50 s), spring back after.
  buffers.forEach((g) => {
    const s = 1 - 0.35 * squash;
    g.userData.rings.forEach((r, i) => { r.position.y = (0.4 + i * 0.26) * s + 0.1 * (1 - s); });
    g.userData.top.position.y = 1.3 * s;
  });

  // Rider waves at the start (greeting) and at the safe stop.
  const wave = Math.max(
    eio(seg(t, 2, 2.8)) * (1 - seg(t, 7, 8)),
    eio(seg(t, 52, 52.8)),
  );
  riderArm.rotation.z = lerp(0.2, -2.2, wave) + (wave > 0 ? 0.25 * Math.sin(t * 6) * wave : 0);

  // Lamp halos pulse very gently.
  lampGlows.forEach((h, i) => { h.material.opacity = 0.22 + 0.05 * Math.sin(t * 1.5 + i * 2); });

  // Camera: follows the car from further back (z=28) with a flatter tilt,
  // so the sheave and governor stay in frame at the top.
  camera.position.set(0.3, cy + 3.5, 28);
  camera.lookAt(0.3, cy + 1.2, 0);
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
