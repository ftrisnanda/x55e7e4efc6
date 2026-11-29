// "How Stitches Work" — 60 s film (Three.js / Lemo format, original code).
// One continuous skin cross-section: the cut, the needle and knot,
// the scaffolding, collagen knitting it shut, day 7, dissolve or remove.
// Warm, clean, diagram-like — no gore. Deterministic: render(t) only.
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
const ACCENT = '#2f7fc1', TEAL = '#1f8a70', GOLD = '#e8a91c', RED = '#e5482f';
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
const hemi = new THREE.HemisphereLight(0xfff6e8, 0xd8b89a, 0.9);
scene.add(hemi);
const fill = new THREE.DirectionalLight(0xffe0c0, 0.5);
fill.position.set(-8, 4, 10);
scene.add(fill);

// ---------------------------------------------------------------- materials
const MAT = {
  epidermis: new THREE.MeshStandardMaterial({ color: 0xf2c89b, roughness: 0.7, flatShading: true }),
  dermis: new THREE.MeshStandardMaterial({ color: 0xe89a8a, roughness: 0.75, flatShading: true }),
  fat: new THREE.MeshStandardMaterial({ color: 0xf2d38a, roughness: 0.8, flatShading: true }),
  cutGlow: new THREE.MeshBasicMaterial({ color: 0xe5482f, transparent: true, opacity: 0.55 }),
  scar: new THREE.MeshBasicMaterial({ color: 0xd94f3d, transparent: true, opacity: 0.9 }),
  thread: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.5 }),
  threadFaded: new THREE.MeshStandardMaterial({ color: 0x2f7fc1, roughness: 0.5, transparent: true, opacity: 1 }),
  needle: new THREE.MeshStandardMaterial({ color: 0xd8dee2, roughness: 0.25, metalness: 0.8 }),
  collagen: new THREE.MeshStandardMaterial({ color: 0xe8a91c, roughness: 0.5, emissive: 0x8a5f00, emissiveIntensity: 0.35 }),
  tissue: new THREE.MeshStandardMaterial({ color: 0xf2a0a0, roughness: 0.7, emissive: 0xaa3030, emissiveIntensity: 0.25, transparent: true, opacity: 0 }),
  buildDot: new THREE.MeshStandardMaterial({ color: 0xf2a0a0, roughness: 0.7 }),
  scissors: new THREE.MeshStandardMaterial({ color: 0xc8ced4, roughness: 0.25, metalness: 0.8 }),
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
const CAMZ_KEYS = [[0, 16], [10, 14], [20, 14], [30, 13], [40, 13.5], [50, 16], [60, 16]];

// ---------------------------------------------------------------- the skin slab (two halves, the cut between them)
const HALF_W = 3.3;
const slabL = new THREE.Group();
const slabR = new THREE.Group();
world.add(slabL, slabR);
function buildHalf(group, side) {
  // Layers: epidermis (top), dermis (middle), fat (bottom). Slab spans y -5..3.
  const epi = box(HALF_W, 1.2, 2.0, MAT.epidermis); epi.position.set(0, 2.4, 0); group.add(epi);
  const der = box(HALF_W, 3.6, 2.0, MAT.dermis); der.position.set(0, 0, 0); group.add(der);
  const fat = box(HALF_W, 3.2, 2.0, MAT.fat); fat.position.set(0, -3.4, 0); group.add(fat);
  group.position.x = side * (HALF_W / 2 + 0.6);
}
buildHalf(slabL, -1);
buildHalf(slabR, 1);

// Cut glow inside the gap (red, pulses in beat 1, fades as the knot closes it).
const cutGlow = new THREE.Mesh(new THREE.BoxGeometry(0.6, 4.5, 1.6), MAT.cutGlow);
cutGlow.position.set(0, -0.5, 0);
world.add(cutGlow);
// Scar line on the surface (fades away in beat 6).
const scar = new THREE.Mesh(new THREE.BoxGeometry(0.22, 1.3, 0.1), MAT.scar);
scar.position.set(0, 2.6, 1.02);
world.add(scar);

// ---------------------------------------------------------------- the stitches (3 blue U-loops across the cut)
const stitches = [];
function makeStitch(x, appearAt) {
  const g = new THREE.Group();
  const loop = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.09, 10, 20, Math.PI), MAT.thread));
  loop.rotation.z = 0; // arc over the top
  loop.position.y = 0.1;
  g.add(loop);
  // Legs of the stitch going into the skin.
  const legL = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.9, 8), MAT.thread);
  legL.position.set(-0.55, -0.3, 0); g.add(legL);
  const legR = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.9, 8), MAT.thread);
  legR.position.set(0.55, -0.3, 0); g.add(legR);
  g.position.set(x, 3.0, 1.0);
  g.scale.setScalar(0.01);
  g.userData = { appearAt, x };
  world.add(g); stitches.push(g);
  return g;
}
const stitchL = makeStitch(-1.4, 12);
const stitchM = makeStitch(0, 16);
const stitchR = makeStitch(1.4, 19);
// Knot on the middle stitch.
const knot = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), MAT.thread));
knot.position.set(0, 3.65, 1.0);
knot.scale.setScalar(0.01);
world.add(knot);

// ---------------------------------------------------------------- the curved needle + trailing thread (beat 2)
const needle = new THREE.Group();
world.add(needle);
{
  const arc = shadowed(new THREE.Mesh(new THREE.TorusGeometry(1.1, 0.09, 10, 24, 3.4), MAT.needle));
  needle.add(arc);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.4, 10), MAT.needle);
  // Tip at the arc end (angle 3.4 rad).
  tip.position.set(Math.cos(3.4) * 1.1, Math.sin(3.4) * 1.1, 0);
  tip.rotation.z = 3.4 - Math.PI / 2 + Math.PI;
  needle.add(tip);
  needle.visible = false;
}
const threadLine = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 1, 8), MAT.thread);
threadLine.visible = false;
world.add(threadLine);
const _a = new THREE.Vector3(), _b = new THREE.Vector3();
function setCylBetween(mesh, a, b) {
  _a.copy(a); _b.copy(b);
  mesh.position.copy(_a).lerp(_b, 0.5);
  mesh.lookAt(_b);
  mesh.rotateX(Math.PI / 2);
  mesh.scale.set(1, _a.distanceTo(_b), 1);
}

// ---------------------------------------------------------------- building dots below the cut (beat 3)
const buildDots = [];
for (let i = 0; i < 10; i++) {
  const d = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), MAT.buildDot));
  d.position.set((rng() - 0.5) * 2.6, -1.2 - rng() * 1.8, 1.06);
  d.scale.setScalar(0.01);
  d.userData = { at: 20 + i * 0.9 };
  world.add(d); buildDots.push(d);
}

// ---------------------------------------------------------------- collagen fibres (beat 4) + tissue bridge (beat 5)
const fibres = [];
for (let i = 0; i < 10; i++) {
  const len = 2.0 + rng() * 1.2;
  const f = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, len, 8), MAT.collagen));
  f.position.set((rng() - 0.5) * 1.2, -1.0 - rng() * 2.2, 1.06);
  f.rotation.z = (rng() - 0.5) * 1.6;
  f.rotation.x = 0;
  f.scale.set(0.01, 0.01, 0.01);
  f.userData = { at: 30 + i * 0.8 };
  world.add(f); fibres.push(f);
}
const bridge = shadowed(new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.0, 0.3), MAT.tissue));
bridge.position.set(0, -1.6, 1.06);
bridge.scale.setScalar(0.01);
world.add(bridge);

// ---------------------------------------------------------------- scissors (snip in beat 5 and beat 6)
const scissors = new THREE.Group();
world.add(scissors);
{
  const b1 = box(1.1, 0.14, 0.06, MAT.scissors); b1.position.set(0, 0.35, 0); scissors.add(b1);
  const b2 = box(1.1, 0.14, 0.06, MAT.scissors); b2.position.set(0, -0.35, 0); scissors.add(b2);
  scissors.userData = { b1, b2 };
  scissors.position.set(0, 3.3, 1.6);
  scissors.rotation.z = 0.6;
  scissors.rotation.x = -0.4;
  scissors.visible = false;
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
  { t0: 0.3, t1: 10.2, text: 'THE CUT', sub: 'The edges cannot meet!', accent: RED },
  { t0: 10.4, t1: 20.2, text: 'NEEDLE AND KNOT', sub: 'Pull the edges together!', accent: ACCENT },
  { t0: 20.4, t1: 30.2, text: 'SCAFFOLDING', sub: 'Stitches hold, the body heals!', accent: TEAL },
  { t0: 30.4, t1: 40.2, text: 'COLLAGEN', sub: 'The body knits it shut!', accent: GOLD },
  { t0: 40.4, t1: 50.2, text: 'DAY 7', sub: 'Strong enough to hold alone!', accent: TEAL },
  { t0: 50.4, t1: 60, text: 'GONE, EITHER WAY', sub: 'And the skin is whole again!', accent: GOLD },
];
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.8)';
  ctx.fillText('HOW DO STITCHES WORK?', W / 2, 92);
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
  // Beat 5: little calendar card top-right.
  const cal = eio(seg(t, 40.4, 41.2)) * (1 - seg(t, 49.3, 50.2));
  if (cal > 0.01) {
    ctx.globalAlpha = cal;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.beginPath(); ctx.roundRect(760, 150, 256, 150, 20); ctx.fill();
    ctx.fillStyle = TEAL;
    ctx.beginPath(); ctx.roundRect(760, 150, 256, 48, [20, 20, 0, 0]); ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.font = '700 26px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('DAY', 888, 184);
    ctx.fillStyle = INK;
    ctx.font = '700 64px Inter, system-ui, sans-serif';
    ctx.fillText('7', 888, 262);
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  // Cut gap: open 1.2, closed to 0.15 as the knot tightens (12-20 s).
  const gap = lerp(1.2, 0.15, ss(seg(t, 12, 20)));
  slabL.position.x = -(HALF_W / 2 + gap / 2);
  slabR.position.x = HALF_W / 2 + gap / 2;

  // Cut glow: pulse in beat 1, fade as the cut closes.
  const pulse = 0.35 + 0.15 * Math.sin(t * 4);
  MAT.cutGlow.opacity = pulse * (1 - ss(seg(t, 12, 20))) + 0.12 * ss(seg(t, 12, 20));
  cutGlow.scale.x = Math.max(0.2, gap);
  cutGlow.visible = t < 52;

  // Scar line: present once closed, fades away 52-60 s.
  scar.visible = t > 20;
  scar.material.opacity = 0.9 * (1 - ss(seg(t, 52, 59)));
  scar.scale.x = Math.max(0.3, gap / 0.15);

  // Stitches appear one by one; middle snipped out 46-50, left dissolves
  // 50-55, right snipped out 54-57.
  for (const st of stitches) {
    const appear = ss(seg(t, st.userData.appearAt, st.userData.appearAt + 1));
    let gone = 0;
    if (st === stitchM) gone = ss(seg(t, 46, 50));
    if (st === stitchL) gone = ss(seg(t, 50, 55));
    if (st === stitchR) gone = ss(seg(t, 54, 57));
    st.scale.setScalar(Math.max(0.01, appear * (1 - gone)));
    st.position.y = 3.0 + 0.4 * gone;
  }
  // Knot appears with the middle stitch, leaves with it.
  const knotIn = ss(seg(t, 17, 18)) * (1 - ss(seg(t, 46, 50)));
  knot.scale.setScalar(Math.max(0.01, knotIn));

  // Needle: sews through the cut 10-20 s.
  const needleOn = ss(seg(t, 10.2, 11)) * (1 - ss(seg(t, 19, 20)));
  needle.visible = needleOn > 0.02;
  if (needle.visible) {
    const px = keysAt([[10.2, 4.2], [12.5, 1.2], [14.5, 0.1], [16.5, 1.2], [19, 3.6], [20, 4.2]], t);
    const py = keysAt([[10.2, 4.6], [12.5, 2.4], [14.5, -1.2], [16.5, 2.4], [19, 4.2], [20, 4.6]], t);
    needle.position.set(px, py, 1.3);
    needle.rotation.z = keysAt([[10.2, -0.6], [12.5, -2.0], [14.5, -3.6], [16.5, -5.2], [20, -6.0]], t);
    // Trailing thread from the needle to the top of the cut.
    threadLine.visible = true;
    _a.set(px, py, 1.3); _b.set(0, 3.1, 1.1);
    setCylBetween(threadLine, _a, _b);
  } else {
    threadLine.visible = false;
  }

  // Building dots grow in 20-30 s.
  for (const d of buildDots) {
    d.scale.setScalar(Math.max(0.01, ss(seg(t, d.userData.at, d.userData.at + 1))));
  }

  // Collagen fibres grow in 30-40 s.
  for (const f of fibres) {
    const g = Math.max(0.01, ss(seg(t, f.userData.at, f.userData.at + 1)));
    f.scale.set(g, g, g);
  }

  // Tissue bridge glows in from 40 s, stays.
  const bridgeIn = ss(seg(t, 40, 44));
  bridge.scale.setScalar(Math.max(0.01, bridgeIn));
  MAT.tissue.opacity = 0.7 * bridgeIn;

  // Scissors: snip the middle stitch (44-46), snip the right stitch (53-54).
  const sc1 = ss(seg(t, 44, 44.5)) * (1 - ss(seg(t, 46.5, 47)));
  const sc2 = ss(seg(t, 53, 53.5)) * (1 - ss(seg(t, 54.5, 55)));
  const sc = Math.max(sc1, sc2);
  scissors.visible = sc > 0.02;
  if (scissors.visible) {
    scissors.position.x = sc2 > 0 ? 1.4 : 0;
    scissors.scale.setScalar(Math.max(0.01, sc));
    const snip = ss(seg(t, sc2 > 0 ? 53.5 : 44.5, sc2 > 0 ? 54 : 45));
    scissors.userData.b1.rotation.z = 0.35 * (1 - snip);
    scissors.userData.b2.rotation.z = -0.35 * (1 - snip);
  }

  // Camera: gentle push-ins for the needle and the collagen, wide for the fade.
  const cz = keysAt(CAMZ_KEYS, t);
  camera.position.set(0, -0.5, cz);
  camera.lookAt(0, -0.5, 0);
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
