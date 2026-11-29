// "Why Your Tape Measure Wiggles" — 60 s film
// (Three.js / Lemo format, original code). A yellow tape measure on a
// warm workbench: the steel end hook wiggles, slides OUT to measure the
// outside of a plank, slides IN to measure inside a corner frame, and
// the slide is shown to equal the hook's own thickness. Units are
// metres-ish. X = across, Y = up, Z = toward camera.
// Deterministic: render(t) only.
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

// Tape geometry (world coords)
const CASE = { x0: -7.2, x1: -2.2, y0: 0.8, y1: 5.2, cx: -4.7, cy: 3.0 };
const BLADE = { x0: -2.2, x1: 6.2, y: 4.0, h: 0.9 };
const HOOK_THICK = 0.5;            // hook plate thickness in x == slide travel
const HOOK_X = BLADE.x1;           // hook plate centre when pushed fully in
const PLANK_END = HOOK_X + HOOK_THICK;  // plank end face: hook inner face touches it when out
const WALL_R = PLANK_END;          // right corner-wall inner face: hook outer face touches it when in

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
  bench: new THREE.MeshStandardMaterial({ color: 0xa9743f, roughness: 0.9 }),
  benchEdge: new THREE.MeshStandardMaterial({ color: 0x7a4e28, roughness: 0.9 }),
  caseYellow: new THREE.MeshStandardMaterial({ color: 0xf7c531, roughness: 0.5 }),
  caseDark: new THREE.MeshStandardMaterial({ color: 0xe0a92a, roughness: 0.55 }),
  rubber: new THREE.MeshStandardMaterial({ color: 0x2e2a26, roughness: 0.9 }),
  blade: new THREE.MeshStandardMaterial({ color: 0xffe066, roughness: 0.45, metalness: 0.15 }),
  steel: new THREE.MeshStandardMaterial({ color: 0xc9d2d8, roughness: 0.25, metalness: 0.85 }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x6a7378, roughness: 0.4, metalness: 0.7 }),
  ghost: new THREE.MeshStandardMaterial({ color: 0x8a9298, roughness: 0.5, metalness: 0.5, transparent: true, opacity: 0.5 }),
  plank: new THREE.MeshStandardMaterial({ color: 0xb07a45, roughness: 0.85 }),
  plankDark: new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.9 }),
  frameWood: new THREE.MeshStandardMaterial({ color: 0x7a9e6e, roughness: 0.9 }),
  frameWoodDark: new THREE.MeshStandardMaterial({ color: 0x5d7d54, roughness: 0.9 }),
  pencil: new THREE.MeshStandardMaterial({ color: 0xf2a81d, roughness: 0.6 }),
  pencilTip: new THREE.MeshStandardMaterial({ color: 0xe8d9b0, roughness: 0.7 }),
  lead: new THREE.MeshStandardMaterial({ color: 0x2e2a26, roughness: 0.6 }),
  blockRed: new THREE.MeshStandardMaterial({ color: 0xd95f4b, roughness: 0.8 }),
  blockBlue: new THREE.MeshStandardMaterial({ color: 0x4b8fd9, roughness: 0.8 }),
  mug: new THREE.MeshStandardMaterial({ color: 0x2f7f7a, roughness: 0.6 }),
  peg: new THREE.MeshStandardMaterial({ color: 0xc9a06a, roughness: 1 }),
  hammerHead: new THREE.MeshStandardMaterial({ color: 0x6a7378, roughness: 0.4, metalness: 0.7 }),
  hammerHandle: new THREE.MeshStandardMaterial({ color: 0x8a5a30, roughness: 0.9 }),
  sawBlade: new THREE.MeshStandardMaterial({ color: 0xb9c4cc, roughness: 0.35, metalness: 0.7 }),
  sawHandle: new THREE.MeshStandardMaterial({ color: 0x2e2a26, roughness: 0.9 }),
  wrench: new THREE.MeshStandardMaterial({ color: 0x9aa5ad, roughness: 0.35, metalness: 0.75 }),
  screwHandle: new THREE.MeshStandardMaterial({ color: 0xd95f4b, roughness: 0.6 }),
  level: new THREE.MeshStandardMaterial({ color: 0xf2c230, roughness: 0.5 }),
  sparkle: new THREE.MeshBasicMaterial({ color: 0xffd23e, transparent: true, opacity: 0, depthWrite: false }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }
function cylZ(r, depth, mat, segN = 40) {
  const m = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(r, r, depth, segN), mat));
  m.rotation.x = Math.PI / 2;
  return m;
}

// ---------------------------------------------------------------- wall + bench (fixed)
{
  const wall = box(17.2, 28.92, 0.6, MAT.wall); wall.position.set(0, 3, -0.85); world.add(wall);
  const bench = box(17.2, 12.26, 1.0, MAT.bench); bench.position.set(0, -5.33, -0.3); world.add(bench);
  const edge = box(17.2, 0.28, 1.05, MAT.benchEdge); edge.position.set(0, 0.68, -0.3); world.add(edge);
  // Bench wood-grain strips.
  for (const y of [-2.5, -5.5, -8.5]) {
    const g = box(17.2, 0.1, 1.02, MAT.benchEdge);
    g.position.set(0, y, -0.3); world.add(g);
  }
}

// ---------------------------------------------------------------- pegboard + hanging tools (fills the wall above the tape)
{
  const peg = box(15, 6.0, 0.2, MAT.peg);
  peg.position.set(0, 9.8, -0.55); world.add(peg);
  // Pegboard dot rows.
  for (let r = 0; r < 4; r++) {
    for (let i = 0; i < 22; i++) {
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.06, 8),
        new THREE.MeshBasicMaterial({ color: 0x8a6a42 }));
      d.position.set(-7 + i * 0.66, 7.6 + r * 1.4, -0.44);
      world.add(d);
    }
  }
  // Hammer (left).
  const hHandle = box(0.28, 2.4, 0.2, MAT.hammerHandle); hHandle.position.set(-5.6, 9.6, -0.3); world.add(hHandle);
  const hHead = box(1.0, 0.5, 0.3, MAT.hammerHead); hHead.position.set(-5.6, 10.9, -0.3); world.add(hHead);
  // Hand saw.
  const sBlade = box(2.4, 1.0, 0.15, MAT.sawBlade); sBlade.position.set(-2.6, 9.8, -0.3); world.add(sBlade);
  const sHandle = box(0.5, 1.0, 0.25, MAT.sawHandle); sHandle.position.set(-1.3, 9.8, -0.3); world.add(sHandle);
  // Wrench.
  const wHandle = box(0.3, 2.6, 0.2, MAT.wrench); wHandle.position.set(0.6, 9.5, -0.3); world.add(wHandle);
  const wHead = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.16, 8, 16), MAT.wrench);
  wHead.position.set(0.6, 11.0, -0.3); world.add(wHead);
  // Screwdriver.
  const dHandle = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 1.1, 10), MAT.screwHandle));
  dHandle.position.set(3.0, 10.4, -0.3); world.add(dHandle);
  const dShaft = box(0.14, 1.6, 0.14, MAT.wrench); dShaft.position.set(3.0, 9.1, -0.3); world.add(dShaft);
  // Spirit level.
  const lvl = box(2.6, 0.55, 0.25, MAT.level); lvl.position.set(5.8, 9.6, -0.3); world.add(lvl);
  const bub = box(0.5, 0.3, 0.28, MAT.mug); bub.position.set(5.8, 9.6, -0.3); world.add(bub);
}

// ---------------------------------------------------------------- props on the bench (fixed, low, out of the tape's way)
{
  // Pencil, lower left.
  const pencil = new THREE.Group();
  const body = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 2.6, 8), MAT.pencil));
  body.rotation.z = Math.PI / 2; pencil.add(body);
  const tip = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.5, 8), MAT.pencilTip));
  tip.rotation.z = -Math.PI / 2; tip.position.x = 1.55; pencil.add(tip);
  const lead = shadowed(new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.18, 8), MAT.lead));
  lead.rotation.z = -Math.PI / 2; lead.position.x = 1.82; pencil.add(lead);
  pencil.position.set(-1.2, 1.0, 0.9);
  pencil.rotation.z = -0.12;
  world.add(pencil);
  // Two wood blocks, lower right.
  const b1 = box(1.5, 1.5, 1.5, MAT.blockRed); b1.position.set(5.6, 1.55, 0.4); b1.rotation.y = 0.2; world.add(b1);
  const b2 = box(1.2, 1.2, 1.2, MAT.blockBlue); b2.position.set(4.3, 1.4, 0.5); b2.rotation.y = -0.3; world.add(b2);
  // A flat spare plank lying on the shelf, lower middle-right.
  const spare = box(5.5, 0.35, 1.6, MAT.plank);
  spare.position.set(2.5, -4.17, 0.3); spare.rotation.z = -0.05; world.add(spare);
  // A mug on the shelf, lower left.
  const mug = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.5, 1.1, 16), MAT.mug));
  mug.position.set(-6.2, -3.8, 0.4); world.add(mug);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.09, 8, 16), MAT.mug);
  handle.position.set(-5.6, -3.8, 0.4); world.add(handle);
  // Shelf board under the mug + plank so they sit on something.
  const shelf = box(15.5, 0.3, 1.0, MAT.benchEdge);
  shelf.position.set(0, -4.5, 0.1); world.add(shelf);
}

// ---------------------------------------------------------------- the tape measure case (fixed)
{
  const body = box(5.0, 4.4, 1.6, MAT.caseYellow);
  body.position.set(CASE.cx, CASE.cy, 0.5); world.add(body);
  // Rubber bumpers left + right.
  const bl = box(0.45, 4.0, 1.7, MAT.rubber); bl.position.set(-6.95, 3.0, 0.5); world.add(bl);
  const br = box(0.45, 4.0, 1.7, MAT.rubber); br.position.set(-2.45, 3.0, 0.5); world.add(br);
  // Darker side band across the front.
  const band = box(5.0, 0.7, 0.1, MAT.caseDark); band.position.set(CASE.cx, 1.35, 1.32); world.add(band);
  // Lock button on top.
  const btn = box(1.0, 0.45, 0.7, MAT.rubber); btn.position.set(-3.6, 5.35, 0.5); world.add(btn);
  // Belt clip on the front face.
  const clip = box(0.9, 2.2, 0.12, MAT.steelDark); clip.position.set(-5.6, 3.4, 1.35); world.add(clip);
  // Blade exit slot on the right face.
  const slot = box(0.12, 1.1, 0.5, MAT.rubber); slot.position.set(-2.18, 4.0, 0.6); world.add(slot);
}

// ---------------------------------------------------------------- the blade (fixed length) + ruler face
const bladeGroup = new THREE.Group();
world.add(bladeGroup);
{
  const b = box(BLADE.x1 - BLADE.x0, BLADE.h, 0.3, MAT.blade);
  b.position.set((BLADE.x0 + BLADE.x1) / 2, BLADE.y, 0.6);
  bladeGroup.add(b);
  // Ruler face: canvas texture with ticks + numbers, on the front face.
  const cv = document.createElement('canvas');
  cv.width = 1024; cv.height = 110;
  const c = cv.getContext('2d');
  c.fillStyle = '#ffe066'; c.fillRect(0, 0, 1024, 110);
  c.fillStyle = '#2b2620';
  for (let i = 0; i <= 64; i++) {
    const x = (i / 64) * 1024;
    const long = i % 8 === 0, mid = i % 4 === 0;
    const h = long ? 52 : mid ? 36 : 22;
    c.fillRect(x - 1, 0, 2.5, h);
    if (long && i > 0 && i < 64) {
      c.font = '700 34px Inter, system-ui, sans-serif';
      c.textAlign = 'center';
      c.fillText(String(i / 8), x, 100);
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  const face = new THREE.Mesh(
    new THREE.PlaneGeometry(BLADE.x1 - BLADE.x0, BLADE.h),
    new THREE.MeshBasicMaterial({ map: tex }));
  face.position.set((BLADE.x0 + BLADE.x1) / 2, BLADE.y, 0.76);
  bladeGroup.add(face);
}

// ---------------------------------------------------------------- the hook (slides in x) + ghost at the "in" spot
const hookGroup = new THREE.Group();
world.add(hookGroup);
{
  // Vertical steel plate: thickness HOOK_THICK in x, 1.7 tall.
  const plate = box(HOOK_THICK, 1.7, 0.34, MAT.steel);
  plate.position.set(0, BLADE.y, 0.6);
  hookGroup.add(plate);
  // Two rivets on the plate face.
  for (const ry of [BLADE.y + 0.45, BLADE.y - 0.45]) {
    const r = cylZ(0.11, 0.1, MAT.steelDark, 16);
    r.position.set(0, ry, 0.8);
    hookGroup.add(r);
  }
  // Small lip at the bottom of the plate, bent toward the blade.
  const lip = box(0.55, 0.16, 0.34, MAT.steel);
  lip.position.set(-0.28, BLADE.y - 0.85, 0.6);
  hookGroup.add(lip);
}
// Ghost plate: where the hook sits when pushed fully in (beat 4 only).
const ghost = box(HOOK_THICK, 1.7, 0.34, MAT.ghost);
ghost.position.set(HOOK_X, BLADE.y, 0.6);
world.add(ghost);

// ---------------------------------------------------------------- plank (beats 2 + 5): slides in from the right
const plankGroup = new THREE.Group();
world.add(plankGroup);
{
  const p = box(PLANK_END - (-1.5), 2.75, 1.4, MAT.plank);
  p.position.set((PLANK_END + (-1.5)) / 2, 2.175, 0.2);
  plankGroup.add(p);
  // Grain strips on the plank face.
  for (const gy of [1.6, 2.5]) {
    const g = box(PLANK_END - (-1.5) - 0.4, 0.09, 0.06, MAT.plankDark);
    g.position.set((PLANK_END + (-1.5)) / 2, gy, 0.92);
    plankGroup.add(g);
  }
  // End-face cap so the right end reads as a cut face.
  const cap = box(0.1, 2.75, 1.42, MAT.plankDark);
  cap.position.set(PLANK_END - 0.05, 2.175, 0.2);
  plankGroup.add(cap);
}

// ---------------------------------------------------------------- corner frame (beat 3): walls slide down from the top
const frameGroup = new THREE.Group();
world.add(frameGroup);
{
  const wl = box(0.8, 9.2, 1.4, MAT.frameWood);
  wl.position.set(CASE.x0 - 0.4, 5.4, 0.2); frameGroup.add(wl);
  const wr = box(0.8, 9.2, 1.4, MAT.frameWood);
  wr.position.set(WALL_R + 0.4, 5.4, 0.2); frameGroup.add(wr);
  // Top caps so the walls read as a frame, not floating slabs.
  const cl = box(0.9, 0.5, 1.5, MAT.frameWoodDark);
  cl.position.set(CASE.x0 - 0.4, 10.25, 0.2); frameGroup.add(cl);
  const cr = box(0.9, 0.5, 1.5, MAT.frameWoodDark);
  cr.position.set(WALL_R + 0.4, 10.25, 0.2); frameGroup.add(cr);
  // Back panel behind the tape so the corner reads as an inside space.
  const back = box(WALL_R - CASE.x0, 6.4, 0.3, MAT.frameWood);
  back.position.set((WALL_R + CASE.x0) / 2, 6.75, -0.55); frameGroup.add(back);
  // Vertical seams on the back panel so it reads as planks, not a flat slab.
  for (const bx of [-3.5, 0, 3.5]) {
    const seam = box(0.09, 6.4, 0.06, MAT.frameWoodDark);
    seam.position.set(bx, 6.75, -0.38); frameGroup.add(seam);
  }
}

// Sparkles at the finish (52-56 s, above the hook).
const sparkles = [];
for (let i = 0; i < 5; i++) {
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.16, 8, 6), MAT.sparkle.clone());
  s.position.set(5.2 + (i % 3) * 0.7, 5.6 + (i % 2) * 0.5, 0.9);
  world.add(s); sparkles.push(s);
}

// ---------------------------------------------------------------- hook slide vs time (0 = pushed in, 0.5 = pulled out)
function hookSlide(t) {
  if (t < 10) return 0.25 - 0.25 * Math.cos(t * 2.4);            // beat 1: wiggle
  if (t < 11) return lerp(0.25 - 0.25 * Math.cos(10 * 2.4), HOOK_THICK, ss(seg(t, 10, 11)));
  if (t < 20) return HOOK_THICK;                                 // beat 2: out
  if (t < 21) return lerp(HOOK_THICK, 0, ss(seg(t, 20, 21)));    // beat 3: in
  if (t < 31) return 0;                                           // beat 3 hold
  if (t < 34) return lerp(0, HOOK_THICK, ss(seg(t, 31, 34)));    // beat 4: slide out
  if (t < 36) return HOOK_THICK;
  if (t < 39) return lerp(HOOK_THICK, 0, ss(seg(t, 36, 39)));    // beat 4: slide back in
  if (t < 40) return 0;
  if (t < 50) return HOOK_THICK;                                 // beat 5: out, grabbing
  return 0.25 + 0.15 * Math.sin((t - 50) * 1.5);                 // beat 6: gentle rest wiggle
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
  { t0: 0.3, t1: 10.2, text: 'THAT LOOSE END', sub: 'It looks broken. It is not.', accent: '#e5482f' },
  { t0: 10.4, t1: 20.2, text: 'OUTSIDE A BOX', sub: 'The hook slides out.', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'INSIDE A CORNER', sub: 'The hook slides in.', accent: TEAL },
  { t0: 30.4, t1: 40.2, text: 'THE WIGGLE = THE THICKNESS', sub: 'One slide, one true length.', accent: GREEN },
  { t0: 40.4, t1: 50.2, text: 'TWO MORE TRICKS', sub: 'The hook grabs. The case helps.', accent: ACCENT },
  { t0: 50.4, t1: 60, text: 'NOT A FLAW — THE DESIGN', sub: 'A tiny wiggle, true measures.', accent: GREEN },
];
// World -> screen px (camera fixed: half-width 8.13, y -11.46..17.46).
const sx = wx => (wx + 8.13) / 16.26 * 1080;
const sy = wy => (17.46 - wy) / 28.92 * 1920;
function dimLine(x0, x1, y, label, a, labelPos = 'center', labelY = null) {
  // Horizontal dimension line with end ticks + label. labelPos: 'center'
  // (pill centred above the line), 'left' (pill right-aligned, ending just
  // left of the line, above it), 'right' (pill right-aligned at the frame's
  // safe edge, below the line) — the last two keep short-span labels in
  // frame instead of centring a wide pill on a narrow span.
  ctx.globalAlpha = a;
  const X0 = sx(x0), X1 = sx(x1), Y = sy(y);
  ctx.strokeStyle = INK; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(X0, Y); ctx.lineTo(X1, Y); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(X0, Y - 14); ctx.lineTo(X0, Y + 14);
  ctx.moveTo(X1, Y - 14); ctx.lineTo(X1, Y + 14);
  ctx.stroke();
  // Arrowheads pointing outward at both ends.
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.moveTo(X0, Y); ctx.lineTo(X0 + 16, Y - 8); ctx.lineTo(X0 + 16, Y + 8); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(X1, Y); ctx.lineTo(X1 - 16, Y - 8); ctx.lineTo(X1 - 16, Y + 8); ctx.closePath(); ctx.fill();
  ctx.font = '700 30px Inter, system-ui, sans-serif';
  const w = ctx.measureText(label).width + 28;
  let px, py;
  if (labelPos === 'left') { px = X0 - 18 - w; py = Y - 52; }
  else if (labelPos === 'right') { px = Math.min(X1 + 18, 1060 - w); py = labelY !== null ? labelY : Y + 14; }
  else { px = (X0 + X1) / 2 - w / 2; py = Y - 52; }
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.beginPath(); ctx.roundRect(px, py, w, 40, 10); ctx.fill();
  ctx.fillStyle = INK;
  ctx.textAlign = 'left';
  ctx.fillText(label, px + 14, py + 30);
  ctx.globalAlpha = 1;
}
function tag(text, x, y, a, accent) {
  ctx.globalAlpha = a;
  ctx.font = '700 26px Inter, system-ui, sans-serif';
  const w = ctx.measureText(text).width + 26;
  ctx.fillStyle = accent;
  ctx.beginPath(); ctx.roundRect(x, y, w, 38, 10); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillText(text, x + 13, y + 28);
  ctx.globalAlpha = 1;
}
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.75)';
  ctx.fillText('W H Y  Y O U R  T A P E  M E A S U R E  W I G G L E S', W / 2, 92);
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
  // Beat 2: TRUE LENGTH dimension above the blade (case face -> hook inner face).
  const d2 = eio(seg(t, 11, 11.6)) * (1 - seg(t, 19.6, 20.2));
  if (d2 > 0.01) dimLine(CASE.x1, PLANK_END, 6.1, 'TRUE LENGTH', d2);
  // Beat 4: the slide arrow above the hook + the thickness bracket below it.
  const d4 = eio(seg(t, 31, 31.6)) * (1 - seg(t, 39.6, 40.2));
  if (d4 > 0.01) {
    dimLine(HOOK_X, HOOK_X + HOOK_THICK, 5.9, 'THE SLIDE', d4, 'left');
    dimLine(HOOK_X, HOOK_X + HOOK_THICK, 2.6, 'HOOK THICKNESS', d4, 'right');
    // "THEY MATCH" tag under the blade, clear of the blocks.
    tag('THEY MATCH!', sx(2.2), sy(1.2), d4, GREEN);
  }
  // Beat 5: CASE WIDTH dimension above the case + GRABS tag near the hook.
  const d5 = eio(seg(t, 41, 41.6)) * (1 - seg(t, 49.6, 50.2));
  if (d5 > 0.01) {
    dimLine(CASE.x0, CASE.x1, 6.1, 'CASE WIDTH', d5);
    tag('IT GRABS THE EDGE', sx(3.4), sy(7.0), d5, ACCENT);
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
  const slide = hookSlide(t);
  hookGroup.position.x = HOOK_X + slide;

  // Ghost plate shows the "in" spot during beat 4 only.
  ghost.visible = t > 30.4 && t < 40.2;

  // Plank: slides in from the right for beats 2 and 5.
  const plankIn2 = ss(seg(t, 10.4, 11.2)) * (1 - ss(seg(t, 19.4, 20.2)));
  const plankIn5 = ss(seg(t, 40.4, 41.2)) * (1 - ss(seg(t, 49.4, 50.2)));
  const plankIn = Math.max(plankIn2, plankIn5);
  plankGroup.visible = plankIn > 0.01;
  plankGroup.position.x = (1 - plankIn) * 5;

  // Corner frame: walls slide down from the top for beat 3.
  const frameIn = ss(seg(t, 20.4, 21.2)) * (1 - ss(seg(t, 29.4, 30.2)));
  frameGroup.visible = frameIn > 0.01;
  frameGroup.position.y = (1 - frameIn) * 7;

  // Sparkles at the finish.
  const sp = ss(seg(t, 52, 52.6)) * (1 - ss(seg(t, 55.4, 56.2)));
  sparkles.forEach((s, i) => {
    s.material.opacity = sp * (0.5 + 0.5 * Math.sin(t * 6 + i * 1.7));
    s.scale.setScalar(0.7 + 0.5 * Math.sin(t * 6 + i));
    s.visible = sp > 0.02;
  });

  // Camera: fixed on the tape measure, everything fully in frame.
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
