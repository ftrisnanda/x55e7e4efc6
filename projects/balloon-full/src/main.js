// "How a Hot Air Balloon Works" — 60 s full film (Three.js / Lemo format, original code).
// Extends the verified 10 s sample (same balloon, field, visual language):
// cold air holds it down -> burner fills it -> lift-off -> pilot steers
// height with heat + vent -> no steering wheel, ride the wind layers ->
// landing, envelope folds flat.
// Units are metres-ish. X = across, Y = up, Z = toward camera.
// The whole world is slightly yawed so the scene reads diagonally in
// the portrait 1080x1920 frame. Deterministic: render(t) only.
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
const ACCENT = '#ff7a2f', TEAL = '#1f8a70', BLUE = '#2f7fc1';
const DUR = 60;

// Framing: world yaw + FOV. Balloon must stay FULLY inside the portrait
// frame at all times; the camera follows the balloon's altitude/lateral
// drift (see camAt below).
const YAW = -0.18, FOV = 50;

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
world.rotation.y = YAW;
scene.add(world);

// ---------------------------------------------------------------- lights
const sun = new THREE.DirectionalLight(0xfff1d6, 2.6);
sun.position.set(10, 18, 12);
sun.castShadow = true;
sun.shadow.mapSize.set(1024, 1024);
sun.shadow.camera.left = -22; sun.shadow.camera.right = 22;
sun.shadow.camera.top = 22; sun.shadow.camera.bottom = -22;
sun.shadow.camera.near = 1; sun.shadow.camera.far = 70;
sun.shadow.bias = -0.0004;
scene.add(sun);
const sky = new THREE.HemisphereLight(0xbfe3ff, 0x8a9a6a, 0.9);
scene.add(sky);
const fill = new THREE.DirectionalLight(0xcfe4ff, 0.7);
fill.position.set(-8, 6, -10);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  grass: new THREE.MeshStandardMaterial({ color: 0x6fae4e, roughness: 0.95 }),
  grass2: new THREE.MeshStandardMaterial({ color: 0x7cbf57, roughness: 0.95 }),
  dirt: new THREE.MeshStandardMaterial({ color: 0xc9a87c, roughness: 1 }),
  trunk: new THREE.MeshStandardMaterial({ color: 0x7a5230, roughness: 0.95 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0x3e8e4f, roughness: 0.9, flatShading: true }),
  leaf2: new THREE.MeshStandardMaterial({ color: 0x57a85e, roughness: 0.9, flatShading: true }),
  hill: new THREE.MeshStandardMaterial({ color: 0x5d9a4a, roughness: 1 }),
  wicker: new THREE.MeshStandardMaterial({ color: 0xa9743c, roughness: 0.9 }),
  wicker2: new THREE.MeshStandardMaterial({ color: 0x8a5a28, roughness: 0.9 }),
  wickerDark: new THREE.MeshStandardMaterial({ color: 0x6e451f, roughness: 0.95 }),
  metal: new THREE.MeshStandardMaterial({ color: 0x9aa2ab, roughness: 0.35, metalness: 0.7 }),
  metalDark: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.5, metalness: 0.6 }),
  tank: new THREE.MeshStandardMaterial({ color: 0xd94f30, roughness: 0.5, metalness: 0.3 }),
  rope: new THREE.MeshStandardMaterial({ color: 0xe8dcc0, roughness: 0.95 }),
  sandbag: new THREE.MeshStandardMaterial({ color: 0xcbb98a, roughness: 1 }),
  jacket: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.8 }),
  skin: new THREE.MeshStandardMaterial({ color: 0xf0c08c, roughness: 0.8 }),
  cap: new THREE.MeshStandardMaterial({ color: 0xe8590c, roughness: 0.8 }),
  flameOut: new THREE.MeshBasicMaterial({ color: 0xff7a2f, transparent: true, opacity: 0 }),
  flameIn: new THREE.MeshBasicMaterial({ color: 0xffd23e, transparent: true, opacity: 0 }),
  arrow: new THREE.MeshBasicMaterial({ color: ACCENT, transparent: true, opacity: 0 }),
  arrowTeal: new THREE.MeshBasicMaterial({ color: TEAL, transparent: true, opacity: 0 }),
  roof: new THREE.MeshStandardMaterial({ color: 0xc25a3a, roughness: 0.9, flatShading: true }),
  house: new THREE.MeshStandardMaterial({ color: 0xf2e8d5, roughness: 0.95 }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---------------------------------------------------------------- field + sky dressing
const field = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), MAT.grass);
field.rotation.x = -Math.PI / 2; field.position.set(0, 0, 0); field.receiveShadow = true;
world.add(field);
// Mowed lighter patch under the launch spot.
const patch = new THREE.Mesh(new THREE.CircleGeometry(9, 24), MAT.grass2);
patch.rotation.x = -Math.PI / 2; patch.position.set(0, 0.02, 0); patch.receiveShadow = true;
world.add(patch);
// Dirt circle where the basket sits.
const dirt = new THREE.Mesh(new THREE.CircleGeometry(3.2, 24), MAT.dirt);
dirt.rotation.x = -Math.PI / 2; dirt.position.set(0, 0.04, 0); dirt.receiveShadow = true;
world.add(dirt);
// Distant hills (far back, low, out of the balloon's path).
for (const [x, s] of [[-20, 14], [16, 18], [0, 22]]) {
  const h = shadowed(new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), MAT.hill));
  h.scale.set(s, s * 0.28, 6); h.position.set(x, -0.5, -26); world.add(h);
}
// A few tiny houses far below, so the aerial shots have something to fly over.
for (const [x, z, s, ry] of [[-14, -12, 1, 0.4], [11, -16, 1.2, -0.3], [-6, -20, 0.9, 0.9], [16, -8, 0.8, 0.2]]) {
  const g = new THREE.Group();
  const body = box(2 * s, 1.4 * s, 2 * s, MAT.house); body.position.y = 0.7 * s; g.add(body);
  const roof = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.7 * s, 1.1 * s, 4), MAT.roof));
  roof.position.y = 1.95 * s; roof.rotation.y = Math.PI / 4; g.add(roof);
  const chim = box(0.3 * s, 0.8 * s, 0.3 * s, MAT.wickerDark); chim.position.set(0.5 * s, 2.1 * s, 0.4 * s); g.add(chim);
  g.position.set(x, 0, z); g.rotation.y = ry; world.add(g);
}
// Sun disc + glow (far, upper right).
{
  const disc = new THREE.Mesh(new THREE.CircleGeometry(1.6, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe9a3 }));
  disc.position.set(11, 15, -34); disc.lookAt(0, 4, 20); scene.add(disc);
  const glow = new THREE.Mesh(new THREE.CircleGeometry(3.4, 32),
    new THREE.MeshBasicMaterial({ color: 0xffe9a3, transparent: true, opacity: 0.35 }));
  glow.position.set(11, 15, -34.2); glow.lookAt(0, 4, 20); scene.add(glow);
}
// Clouds: soft white blobs drifting slowly. Kept HIGH (y 20-24) — the
// balloon climbs to ~16 m, so low clouds would collide with it.
const clouds = [];
for (let i = 0; i < 5; i++) {
  const g = new THREE.Group();
  for (let j = 0; j < 3; j++) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(1.6 + rng(), 10, 8),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.92 }));
    s.position.set(j * 2.0 - 2, rng() * 0.5, 0); s.scale.y = 0.55; g.add(s);
  }
  g.position.set(-18 + i * 9, 27 + rng() * 4, -12 - i * 3);
  g.userData.vx = 0.25 + rng() * 0.2;
  g.userData.x0 = g.position.x;
  scene.add(g); clouds.push(g);
}
// Trees + bushes + grass tufts — NOTE: nothing tall near the camera
// sightline (world |x| < 9, z > 2): a tree there would block the balloon.
const treeSpots = [[-13, -8], [-16, 4], [13, -10], [-18, -14], [17, -4], [-11, -16], [19, 6], [-21, 2]];
for (const [x, z] of treeSpots) {
  const g = new THREE.Group();
  const trunk = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.32, 1.6, 7), MAT.trunk));
  trunk.position.y = 0.8; g.add(trunk);
  const c1 = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.5, 2.6, 8), rng() > 0.5 ? MAT.leaf : MAT.leaf2));
  c1.position.y = 2.6; g.add(c1);
  const c2 = shadowed(new THREE.Mesh(new THREE.ConeGeometry(1.0, 1.8, 8), MAT.leaf2));
  c2.position.y = 4.0; g.add(c2);
  g.position.set(x, 0, z); world.add(g);
}
for (let i = 0; i < 12; i++) {
  const b = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.5 + rng() * 0.5, 8, 6), rng() > 0.5 ? MAT.leaf : MAT.leaf2));
  const side = rng() > 0.5 ? 1 : -1;
  b.position.set(side * (9 + rng() * 10), 0.35, -18 + rng() * 14);
  b.scale.y = 0.7; world.add(b);
}
for (let i = 0; i < 18; i++) {
  const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.7, 5), MAT.leaf2);
  const side = rng() > 0.5 ? 1 : -1;
  tuft.position.set(side * (4.5 + rng() * 12), 0.35, -14 + rng() * 22);
  world.add(tuft);
}

// ---------------------------------------------------------------- balloon group (rises as one)
const balloon = new THREE.Group();
world.add(balloon);

// ---- basket (wicker, banded) ----
const basket = new THREE.Group();
balloon.add(basket);
{
  const bands = [MAT.wicker, MAT.wicker2, MAT.wicker, MAT.wicker2];
  for (let i = 0; i < 4; i++) {
    const b = box(1.7 - i * 0.04, 0.34, 1.7 - i * 0.04, bands[i]);
    b.position.y = 0.17 + i * 0.34; basket.add(b);
  }
  const rim = box(1.85, 0.14, 1.85, MAT.wickerDark); rim.position.y = 1.42; basket.add(rim);
  for (const [x, z] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) {
    const post = box(0.12, 0.5, 0.12, MAT.wickerDark);
    post.position.set(x, 1.6, z); basket.add(post);
  }
}
// ---- fuel tank + hose (beside the basket, stays on the ground) ----
const tankGroup = new THREE.Group();
world.add(tankGroup);
{
  const tank = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 1.3, 16), MAT.tank));
  tank.position.set(2.4, 0.65, 1.6); tankGroup.add(tank);
  const capT = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.25, 10), MAT.metalDark));
  capT.position.set(2.4, 1.4, 1.6); tankGroup.add(capT);
}
// Hose: a dark curved tube from the tank up to the burner (static curve;
// the balloon lifts only a little, the hose detaches visually at lift —
// it is drawn only while the balloon is on the ground).
const hoseCurve = new THREE.CatmullRomCurve3([
  new THREE.Vector3(2.4, 1.3, 1.6),
  new THREE.Vector3(1.6, 1.1, 1.2),
  new THREE.Vector3(0.9, 1.5, 0.7),
  new THREE.Vector3(0.45, 1.9, 0.3),
]);
const hose = shadowed(new THREE.Mesh(new THREE.TubeGeometry(hoseCurve, 16, 0.07, 8), MAT.metalDark));
world.add(hose);

// ---- burner (frame + twin nozzles above the basket) ----
const burner = new THREE.Group();
balloon.add(burner);
{
  for (const x of [-0.5, 0.5]) {
    const post = box(0.1, 0.7, 0.1, MAT.metalDark);
    post.position.set(x, 1.75, 0); burner.add(post);
  }
  const block = box(0.9, 0.35, 0.5, MAT.metal);
  block.position.set(0, 2.15, 0); burner.add(block);
  for (const x of [-0.22, 0.22]) {
    const noz = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.18, 0.3, 10), MAT.metalDark));
    noz.position.set(x, 2.42, 0); burner.add(noz);
  }
}
// Flame: outer + inner cone + glow, above the nozzles, into the mouth.
// NOTE (round-1 stills): with the envelope upright the flame was hidden
// behind the skirt + envelope bulge, so it now sits lower and FORWARD
// (z +0.5, in front of the skirt) and is taller/wider, so the flame
// licks visibly up the front of the mouth while the burner runs.
const flame = new THREE.Group();
flame.position.set(0, 2.1, 0.5);
balloon.add(flame);
const flameOut = new THREE.Mesh(new THREE.ConeGeometry(0.68, 2.8, 12), MAT.flameOut.clone());
flameOut.position.y = 1.4; flame.add(flameOut);
const flameIn = new THREE.Mesh(new THREE.ConeGeometry(0.4, 1.9, 12), MAT.flameIn.clone());
flameIn.position.y = 1.0; flame.add(flameIn);
// Glow halo: NOT a child of the flame group (it must not tilt with the
// flame) — a soft disc in front of the mouth, facing the camera.
const flameGlow = new THREE.Mesh(new THREE.CircleGeometry(0.9, 24),
  new THREE.MeshBasicMaterial({ color: 0xff9a3d, transparent: true, opacity: 0, depthWrite: false }));
flameGlow.position.set(0, 3.1, 0.9);
balloon.add(flameGlow);
const flameLight = new THREE.PointLight(0xff8a2a, 0, 18);
flameLight.position.set(0, 3.2, 0.5);
balloon.add(flameLight);

// ---- envelope (gore-coloured sphere, origin at the mouth) ----
const MOUTH_Y = 2.6; // mouth height above the basket floor in balloon space
const envGroup = new THREE.Group();
envGroup.position.set(0, MOUTH_Y, 0);
balloon.add(envGroup);
const GORE_COLORS = [0xe5482f, 0xff7a2f, 0xffc53e, 0xf8f4e8, 0x1f8a70, 0xff7a2f,
  0xe5482f, 0xffc53e, 0x2f7fc1, 0xff7a2f, 0xe5482f, 0xf8f4e8];
const envGeo = new THREE.SphereGeometry(3.0, 28, 20);
{
  const pos = envGeo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const gore = Math.floor(((Math.atan2(z, x) + Math.PI) / (Math.PI * 2)) * 12) % 12;
    c.setHex(GORE_COLORS[gore]);
    // Slight vertical shading: darker toward the mouth.
    const shade = 0.82 + 0.18 * clamp((pos.getY(i) + 3) / 6, 0, 1);
    colors[i * 3] = c.r * shade; colors[i * 3 + 1] = c.g * shade; colors[i * 3 + 2] = c.b * shade;
  }
  envGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}
const envMat = new THREE.MeshStandardMaterial({
  vertexColors: true, roughness: 0.6,
  emissive: 0xff7a2f, emissiveIntensity: 0,
});
const envMesh = shadowed(new THREE.Mesh(envGeo, envMat));
envMesh.scale.set(1, 1.25, 1);
envMesh.position.y = 3.75; // sphere centre above the mouth
envGroup.add(envMesh);
// Equator band + top cap (vent flap) + mouth band + skirt.
const band = shadowed(new THREE.Mesh(new THREE.TorusGeometry(3.02, 0.09, 8, 40),
  new THREE.MeshStandardMaterial({ color: 0xf8f4e8, roughness: 0.6 })));
band.rotation.x = Math.PI / 2; band.position.y = 3.75; envGroup.add(band);
// Vent flap: the top cap, hinged at its edge so it can lift open.
// Group origin at the cap edge (x=+0.55); the disc sits offset -0.55
// inside it, so rotation.z lifts the free side up.
const ventFlap = new THREE.Group();
ventFlap.position.set(0.7, 7.5, 0);
const flapMesh = shadowed(new THREE.Mesh(new THREE.CircleGeometry(0.7, 20),
  new THREE.MeshStandardMaterial({ color: 0x8a5a28, roughness: 0.8 })));
flapMesh.rotation.x = -Math.PI / 2; flapMesh.position.set(-0.7, 0, 0);
ventFlap.add(flapMesh);
envGroup.add(ventFlap);
// Dark hole under the flap, revealed as it opens.
const ventHole = new THREE.Mesh(new THREE.CircleGeometry(0.62, 20),
  new THREE.MeshBasicMaterial({ color: 0x1a1210, transparent: true, opacity: 0 }));
ventHole.rotation.x = -Math.PI / 2; ventHole.position.y = 7.48;
envGroup.add(ventHole);
const mouthBand = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.1, 8, 24), MAT.wickerDark));
mouthBand.rotation.x = Math.PI / 2; mouthBand.position.y = 0.1; envGroup.add(mouthBand);
const skirt = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.95, 0.45, 16, 1, true),
  new THREE.MeshStandardMaterial({ color: 0x8a5a28, roughness: 0.9, side: THREE.DoubleSide })));
skirt.position.y = -0.15; envGroup.add(skirt);

// ---- ropes (envelope lower rim -> basket rim), re-aimed every frame ----
const ropeGeo = new THREE.CylinderGeometry(0.05, 0.05, 1, 6);
const ropes = [];
for (let i = 0; i < 4; i++) {
  const r = new THREE.Mesh(ropeGeo, MAT.rope);
  r.castShadow = true;
  balloon.add(r); ropes.push(r);
}
const ROPE_ANGLES = [Math.PI * 0.25, Math.PI * 0.75, Math.PI * 1.25, Math.PI * 1.75];
const ROPE_CORNERS = [[0.8, 0.8], [-0.8, 0.8], [-0.8, -0.8], [0.8, -0.8]];
const _up = new THREE.Vector3();
function setStrut(mesh, p1, p2) {
  const d = new THREE.Vector3().subVectors(p2, p1);
  const len = d.length();
  mesh.position.copy(p1).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(_up.set(0, 1, 0), d.normalize());
  mesh.scale.set(1, len, 1);
}

// ---- pilot (simple figure at the FRONT of the basket, waves after lift-off + at landing) ----
const pilot = new THREE.Group();
pilot.position.set(0.7, 0, 0.7);
balloon.add(pilot);
const pilotBody = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.32, 0.7, 6, 12), MAT.jacket));
pilotBody.position.set(-0.25, 2.15, 0); pilot.add(pilotBody);
const pilotHead = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.26, 14, 12), MAT.skin));
pilotHead.position.set(-0.25, 2.85, 0); pilot.add(pilotHead);
const pilotCap = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.27, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.45), MAT.cap));
pilotCap.position.set(-0.25, 2.9, 0); pilot.add(pilotCap);
const pilotArm = new THREE.Group();
pilotArm.position.set(0.05, 2.45, 0);
const armMesh = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.7, 8), MAT.jacket));
armMesh.position.y = 0.35; pilotArm.add(armMesh);
pilot.add(pilotArm);

// ---- sandbags (stay on the field when the balloon lifts) ----
const sandbags = [];
for (const [x, z, ry] of [[-2.2, 1.4, 0.4], [-1.7, 2.1, 1.2], [2.0, -1.8, 2.0]]) {
  const b = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.55, 10, 8), MAT.sandbag));
  b.scale.set(1.3, 0.6, 0.9); b.rotation.y = ry;
  b.position.set(x, 0.3, z); world.add(b); sandbags.push(b);
}

// ---- hot-air particles (rise from the burner into the envelope) ----
const particles = [];
const pGeo = new THREE.SphereGeometry(0.09, 8, 6);
for (let i = 0; i < 36; i++) {
  const m = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({
    color: i % 3 === 0 ? 0xffd23e : 0xff9a3d, transparent: true, opacity: 0,
  }));
  m.userData = {
    a: rng() * Math.PI * 2,
    r: 0.25 + rng() * 0.6,
    speed: 0.9 + rng() * 0.9,
    ph: rng(),
  };
  balloon.add(m); particles.push(m);
}

// ---- vent particles (hot air escaping out of the top vent) ----
const ventParticles = [];
for (let i = 0; i < 22; i++) {
  const m = new THREE.Mesh(pGeo, new THREE.MeshBasicMaterial({
    color: i % 2 === 0 ? 0xffd23e : 0xff9a3d, transparent: true, opacity: 0,
  }));
  m.userData = {
    a: rng() * Math.PI * 2,
    r: 0.2 + rng() * 0.5,
    speed: 0.7 + rng() * 0.7,
    ph: rng(),
  };
  balloon.add(m); ventParticles.push(m);
}

// ---------------------------------------------------------------- arrows
function makeArrow(mat, r = 0.22, len = 1.1) {
  const m = mat.clone();
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), m);
  shaft.position.y = 0; g.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.4, 0.7, 12), m);
  head.rotation.x = Math.PI; head.position.y = -len / 2 - 0.35; g.add(head);
  g.userData.mat = m;
  return g;
}
function makeUpArrow(mat, r = 0.22, len = 1.1) {
  // Same arrow but pointing UP (cone on top).
  const m = mat.clone();
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 10), m);
  shaft.position.y = 0; g.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(r * 2.4, 0.7, 12), m);
  head.position.y = len / 2 + 0.35; g.add(head);
  g.userData.mat = m;
  return g;
}
function makeHArrow(color, dir) {
  // Horizontal arrow pointing +X (dir=+1) or -X (dir=-1).
  const m = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0 });
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 2.2, 10), m);
  shaft.rotation.z = Math.PI / 2; g.add(shaft);
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.85, 12), m);
  head.rotation.z = dir > 0 ? -Math.PI / 2 : Math.PI / 2;
  head.position.x = dir * 1.5; g.add(head);
  g.userData.mat = m;
  g.userData.dir = dir;
  return g;
}
// Cold-air arrows (point DOWN onto the slumped envelope, 0-8 s).
// NOTE: the left arrow at x=-2.5 was half-hidden behind the slumped
// envelope, so the three arrows sit wider apart now.
const coldArrows = [];
for (const x of [-3.5, -0.5, 2.5]) {
  const a = makeArrow(MAT.arrowTeal, 0.2, 1.0);
  a.position.set(x, 6.2, 0.5); balloon.add(a); coldArrows.push(a);
}
// Big lift arrow beside the balloon (18.5-27 s).
const liftArrow = makeUpArrow(MAT.arrow, 0.3, 1.6);
liftArrow.position.set(5.2, 6.5, 0);
balloon.add(liftArrow);
// Wind layers (beat 5, 40-50 s): three translucent bands at fixed heights,
// arrows blowing in different directions. World space, not balloon space,
// but the bands + arrows follow the balloon's x so they stay in frame.
// NOTE (round-1 stills): at opacity 0.10 the bands were invisible and the
// small arrows scattered to the frame edges — bands are stronger now
// (0.20) and shorter (32 m), arrows bigger and anchored to the balloon.
// NOTE (round-2 stills): the high layer at y=18 crossed the balloon
// exactly on its white equator band, so it moved to y=20.
const windLayers = [];
for (const [y, color, dir] of [[7, 0x1f8a70, 1], [12.5, 0xff7a2f, -1], [20, 0x2f7fc1, 1]]) {
  const g = new THREE.Group();
  const bandMat = new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false });
  const bandMesh = new THREE.Mesh(new THREE.PlaneGeometry(32, 1.8), bandMat);
  bandMesh.position.set(0, y, -2);
  g.add(bandMesh);
  const arrows = [];
  for (let i = 0; i < 4; i++) {
    const a = makeHArrow(color, dir);
    a.position.set(-12 + i * 8, y, 0.5);
    a.userData.baseX = -12 + i * 8;
    g.add(a); arrows.push(a);
  }
  g.userData = { bandMat, bandMesh, arrows, y };
  world.add(g); windLayers.push(g);
}

// ---------------------------------------------------------------- timeline
// inflate: 0 -> 1 while the burner runs (8-16 s). Envelope goes from
// slumped/deflated (rotZ ~1.35, squash 0.55) to upright/full.
// burn: main flame 8-16.2 s; re-ignition 28.5-30.6 (climb) and 45.2-46.9
// (climb into the upper wind layer).
// vent: opens 36-40 s (gentle sink) and 50-57 s (landing).
// slump: envelope folds back to the side once landed (57-59.5 s).
// alt/x: flight path keys (eased).
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
const ALT_KEYS = [[0, 0], [18, 0], [28, 13], [31, 14.5], [36, 14.5], [40, 12.5], [45, 12.5], [47, 16], [50, 16], [57.5, 0], [60, 0]];
const X_KEYS = [[0, 0], [40, 0], [45, -4], [46, -4], [50, 1], [60, 1]];
function inflateAt(t) { return eio(seg(t, 8, 16)); }
function burnAt(t) {
  const main = seg(t, 8, 8.3) * (1 - seg(t, 16, 16.3));
  const b1 = seg(t, 28.5, 28.7) * (1 - seg(t, 30.3, 30.6)) * 0.9;
  const b2 = seg(t, 45.2, 45.4) * (1 - seg(t, 46.6, 46.9)) * 0.9;
  return clamp(main + b1 + b2, 0, 1);
}
function ventAt(t) {
  const v1 = ss(seg(t, 36, 36.8)) * (1 - ss(seg(t, 39.2, 40)));
  const v2 = ss(seg(t, 50, 50.8)) * (1 - ss(seg(t, 56, 57)));
  return clamp(v1 + v2, 0, 1);
}
function slumpAt(t) { return eio(seg(t, 57, 59.5)); }
function windVisAt(t) { return ss(seg(t, 39.5, 40.5)) * (1 - ss(seg(t, 49.5, 50.5))); }
// Camera follows the balloon: height and distance grow with altitude so
// the balloon stays fully inside the portrait frame; x follows the drift.
function camAt(t, bx, by) {
  return {
    pos: [bx * 0.8 + 3.2, by + 5.2 + by * 0.12, 23 + by * 0.35],
    tgt: [bx, by + 3.6, 0],
  };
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
  { t0: 0.3, t1: 8.2, text: 'COLD AIR', sub: 'It stays down!', accent: TEAL },
  { t0: 8.4, t1: 18.2, text: 'FIRE THE BURNER', sub: 'Hot air fills it!', accent: ACCENT },
  { t0: 18.4, t1: 28.2, text: 'HOT AIR IS LIGHTER', sub: 'Up it goes!', accent: ACCENT },
  { t0: 28.4, t1: 40.2, text: 'HEAT TO CLIMB', sub: 'Vent to sink!', accent: ACCENT },
  { t0: 40.4, t1: 50.2, text: 'NO STEERING WHEEL', sub: 'Ride the wind!', accent: BLUE },
  { t0: 50.4, t1: 60, text: 'OPEN THE VENT', sub: 'Time to land!', accent: ACCENT },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  // Title (top, always).
  ctx.textAlign = 'center';
  ctx.font = '700 30px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('H O W   A   H O T   A I R   B A L L O O N   W O R K S', W / 2, 92);
  ctx.textAlign = 'left';
  // Beat label (top-left, under the title).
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

// ---------------------------------------------------------------- render(t)
function render(t) {
  const inf = inflateAt(t), burn = burnAt(t), vent = ventAt(t), slump = slumpAt(t);
  const alt = keysAt(ALT_KEYS, t);
  const bx = keysAt(X_KEYS, t);
  const bob = alt > 0.5 ? 0.3 * Math.sin(t * 1.1) * Math.min(1, alt / 5) : 0;
  const by = alt + bob;
  const flick = 0.85 + 0.15 * Math.sin(t * 23) * Math.sin(t * 7.3);

  // Balloon rises + drifts + gentle sway once airborne.
  balloon.position.y = by;
  balloon.position.x = bx + 0.35 * Math.min(1, alt / 5) * Math.sin(t * 0.6);
  balloon.rotation.z = 0.02 * Math.min(1, alt / 5) * Math.sin(t * 0.9);

  // Envelope: slumped/deflated -> upright/full, pivoting on the mouth;
  // venting softens it a little; landing folds it back to the side.
  const rotZ = lerp(1.35, 0, inf) + slump * 1.0;
  envGroup.rotation.z = rotZ;
  const squash = lerp(0.55, 1.0, inf) * (1 - vent * 0.10) * (1 - slump * 0.45);
  envMesh.scale.set(1, 1.25 * squash, 1);
  envMesh.position.y = 3.75 * squash;
  // Equator band: hidden while the envelope is slumped (it reads as a
  // loose white loop), fades in as the envelope straightens — and hides
  // again as it folds back down for landing.
  band.visible = inf > 0.55 && slump < 0.5;
  band.position.y = 3.75 * squash;
  // Vent flap + hole follow the envelope top as it squashes.
  ventFlap.position.y = 7.5 * squash;
  ventHole.position.y = 7.48 * squash;
  ventFlap.rotation.z = -vent * 1.1;
  ventHole.material.opacity = 0.9 * vent;
  // Warm glow from inside while the burner runs.
  envMat.emissiveIntensity = 0.45 * burn * flick;
  // Flame: tilt it into the mouth while the envelope is still leaning
  // (a vertical flame is hidden inside the tilted envelope), upright
  // once the envelope stands. Gentle tilt only — a hard tilt reads as
  // a giant arrow.
  flame.rotation.z = lerp(-0.55, 0, inf);
  flame.position.x = lerp(0.45, 0, inf);
  // Flame: scale + opacity with the burn envelope, flickering.
  const fScale = burn * flick;
  flameOut.scale.set(1 + 0.1 * Math.sin(t * 19), fScale, 1 + 0.1 * Math.cos(t * 17));
  flameOut.material.opacity = 0.95 * burn;
  flameOut.visible = burn > 0.02;
  flameIn.scale.set(1, fScale, 1);
  flameIn.material.opacity = 0.95 * burn;
  flameIn.visible = burn > 0.02;
  flameGlow.material.opacity = 0.35 * burn * flick;
  flameGlow.visible = burn > 0.02;
  flameLight.intensity = 14 * burn * flick;

  // Ropes: envelope lower rim -> basket rim, in balloon-group space.
  // Envelope local +Y after rotZ maps to (-sin, cos); local +X to (cos, sin).
  const sy = Math.sin(rotZ), cy = Math.cos(rotZ);
  const ropeVis = ss(seg(inf, 0.25, 0.6)) * (1 - slump);
  ropes.forEach((r, i) => {
    const a = ROPE_ANGLES[i];
    // Lower-rim point: local (3.0*cos a, 1.1, 3.0*sin a) from the mouth.
    const lx = 3.0 * Math.cos(a), lz = 3.0 * Math.sin(a), ly = 1.1 * squash;
    const px = (lx * cy - ly * sy);
    const py = MOUTH_Y + (lx * sy + ly * cy);
    const p1 = new THREE.Vector3(px, py, lz);
    const p2 = new THREE.Vector3(ROPE_CORNERS[i][0], 1.45, ROPE_CORNERS[i][1]);
    setStrut(r, p1, p2);
    r.visible = ropeVis > 0.02;
    r.material.opacity = ropeVis;
  });

  // Pilot waves once airborne (arm up-out, not down into the basket) and
  // again at landing, waving goodbye.
  const wave = Math.max(
    eio(seg(t, 19, 19.8)) * (1 - seg(t, 26, 27)),
    eio(seg(t, 58, 58.6)),
  );
  pilotArm.rotation.z = lerp(0, -0.85, wave) + (wave > 0 ? 0.25 * Math.sin(t * 6) * wave : 0);
  pilot.visible = true;

  // Hose: only while the balloon is on the ground (it detaches at lift-off).
  hose.visible = by < 0.1;
  tankGroup.visible = true; // tank stays on the field

  // Hot-air particles: rise from the burner mouth into the envelope.
  for (const p of particles) {
    const u = p.userData;
    const cyc = (t * u.speed + u.ph * 4) % 4;
    const y = MOUTH_Y + 0.2 + cyc * 1.6;
    const rr = u.r * (1 - cyc / 5);
    p.position.set(Math.cos(u.a) * rr, y, Math.sin(u.a) * rr);
    const fade = cyc < 3.4 ? 1 : (4 - cyc) / 0.6;
    p.material.opacity = 0.9 * burn * fade;
    p.visible = burn > 0.05;
    p.scale.setScalar(0.8 + 0.4 * Math.sin(t * 9 + u.ph * 20));
  }

  // Vent particles: hot air streaming out of the top vent.
  for (const p of ventParticles) {
    const u = p.userData;
    const cyc = (t * u.speed + u.ph * 3) % 3;
    const topY = MOUTH_Y + 7.5 * squash;
    const y = topY + 0.2 + cyc * 1.8;
    const rr = u.r * (1 + cyc * 0.6);
    p.position.set(Math.cos(u.a) * rr, y, Math.sin(u.a) * rr);
    const fade = cyc < 2.4 ? 1 : (3 - cyc) / 0.6;
    p.material.opacity = 0.85 * vent * fade;
    p.visible = vent > 0.05;
    p.scale.setScalar(0.8 + 0.4 * Math.sin(t * 9 + u.ph * 20));
  }

  // Cold arrows: down onto the envelope, 0-8 s.
  const coldVis = eio(seg(t, 0.4, 0.9)) * (1 - seg(t, 7.5, 8.2));
  coldArrows.forEach((a, i) => {
    a.userData.mat.opacity = 0.9 * coldVis;
    a.position.y = 6.2 + 0.2 * Math.sin(t * 2 + i);
    a.visible = coldVis > 0.02;
  });
  // Lift arrow: big, beside the balloon, once it rises.
  const liftVis = eio(seg(t, 18.5, 19.2)) * (1 - seg(t, 26.5, 27.2));
  liftArrow.userData.mat.opacity = 0.95 * liftVis;
  liftArrow.position.y = 6.5 + 0.25 * Math.sin(t * 3);
  liftArrow.scale.setScalar(1 + 0.08 * Math.sin(t * 4));
  liftArrow.visible = liftVis > 0.02;

  // Wind layers: fade in for beat 5, arrows drift along their direction,
  // anchored to the balloon's x so at least one arrow per layer stays
  // near the balloon. NOTE (round-2 stills): JS % keeps the sign, so a
  // negative drift put the -1-direction (orange) arrows off-frame — use
  // a true positive modulo here.
  const wv = windVisAt(t);
  const bxNow = balloon.position.x;
  const mod = (v, n) => ((v % n) + n) % n;
  for (const g of windLayers) {
    g.userData.bandMat.opacity = 0.20 * wv;
    g.userData.bandMesh.position.x = bxNow;
    for (const a of g.userData.arrows) {
      const span = 24;
      const rel = mod(a.userData.baseX + a.userData.dir * t * 1.6 + 12, span) - 12;
      a.position.x = bxNow + rel;
      a.userData.mat.opacity = 0.9 * wv;
      a.visible = wv > 0.02;
    }
    g.visible = wv > 0.02;
  }

  // Clouds drift. (Pure functions of t, so every shard renders identical frames.)
  for (const c of clouds) { c.position.x = ((c.userData.x0 + c.userData.vx * t + 26) % 52) - 26; }

  // Camera: follows the balloon's altitude and drift.
  const c = camAt(t, balloon.position.x, by);
  camera.position.set(c.pos[0], c.pos[1], c.pos[2]);
  camera.lookAt(c.tgt[0], c.tgt[1], c.tgt[2]);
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
