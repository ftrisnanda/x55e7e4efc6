// "How a Ballpoint Pen Works" v3 — 60 s film (Three.js / Lemo format, original code).
// Rework of v2: even more mechanism detail + THIN outlines (Fachri:
// "Lebih detail lg, dan tambah outline yg lebih jelas" / "Tipis aja
// outlinenya"):
//  - tip cross-section: ink channel inside the cone, socket grooves,
//    ink bead feeding the ball as it rolls
//  - click in TWO stages: press (cam teeth engage the ledge teeth) then
//    release (cam locks, tip slides out), with a gold lock flash
//  - ink reservoir level drops slightly while writing
//  - magnified inset of the tip while writing (22-30 s)
//  - thin 1px dark edge outlines on every major part (EdgesGeometry,
//    NOT thick cartoon outlines)
//  - spring coils thicker + darker so each coil reads; plunger rod has
//    shoulders. Part labels + exploded recap kept from v2.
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
// Second camera for the magnified tip inset while writing (22-30 s).
const insetCam = new THREE.PerspectiveCamera(38, 1, 0.1, 300);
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
  barrel: new THREE.MeshPhysicalMaterial({ color: 0x4aa3df, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.35 }),
  ink: new THREE.MeshStandardMaterial({ color: 0x1e4fd8, roughness: 0.4 }),
  silver: new THREE.MeshStandardMaterial({ color: 0xc8ccd2, roughness: 0.3, metalness: 0.8, flatShading: true }),
  steelDark: new THREE.MeshStandardMaterial({ color: 0x8a9098, roughness: 0.35, metalness: 0.85, flatShading: true }),
  ball: new THREE.MeshStandardMaterial({ color: 0xe8ecf0, roughness: 0.15, metalness: 0.9, emissive: 0xe8a91c, emissiveIntensity: 0 }),
  ballDot: new THREE.MeshBasicMaterial({ color: 0x333333 }),
  inkCoat: new THREE.MeshStandardMaterial({ color: 0x1e4fd8, roughness: 0.35, transparent: true, opacity: 0.85 }),
  tipGlass: new THREE.MeshPhysicalMaterial({ color: 0xdfe6ea, roughness: 0.15, metalness: 0, transparent: true, opacity: 0.42 }),
  paper: new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9 }),
  line: new THREE.MeshStandardMaterial({ color: 0x1e4fd8, roughness: 0.5, transparent: true }),
  wood: new THREE.MeshStandardMaterial({ color: 0xb98a56, roughness: 0.85, flatShading: true }),
  skin: new THREE.MeshStandardMaterial({ color: 0xf2c89b, roughness: 0.7, transparent: true }),
  holeDark: new THREE.MeshBasicMaterial({ color: 0x222222 }),
  ringGold: new THREE.MeshBasicMaterial({ color: 0xe8a91c, transparent: true, opacity: 0 }),
  arrow: new THREE.MeshBasicMaterial({ color: 0x2f7fc1, transparent: true, opacity: 0 }),
  arrowGold: new THREE.MeshBasicMaterial({ color: 0xe8a91c, transparent: true, opacity: 0 }),
  seal: new THREE.MeshBasicMaterial({ color: 0xe8a91c, transparent: true, opacity: 0 }),
  cap: new THREE.MeshPhysicalMaterial({ color: 0x2f7fc1, roughness: 0.2, metalness: 0, transparent: true, opacity: 0.55 }),
  mag: new THREE.MeshBasicMaterial({ color: 0xe8a91c, transparent: true, opacity: 0 }),
  coil: new THREE.MeshStandardMaterial({ color: 0x9aa0a8, roughness: 0.35, metalness: 0.85, flatShading: true }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }
function box(w, h, d, mat) { return shadowed(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat)); }

// ---- thin outlines (v3, Fachri: "Tipis aja outlinenya") ----
// 1px dark edge lines on the crisp edges of the major parts. WebGL
// linewidth is always 1, so these read as clean definition, NOT thick
// cartoon outlines. EdgesGeometry with a 35-degree threshold only picks
// up real corners (rims, box edges), never smooth curves.
const OUTLINE_MAT = new THREE.LineBasicMaterial({ color: 0x2b2620, transparent: true, opacity: 0.45 });
function outline(mesh, threshold = 35) {
  const lines = new THREE.LineSegments(new THREE.EdgesGeometry(mesh.geometry, threshold), OUTLINE_MAT);
  lines.raycast = () => {};
  mesh.add(lines);
  return lines;
}

// ---------------------------------------------------------------- timeline helpers (hold-then-ease keys)
function keysAt(keys, t) {
  let i = 0;
  while (i < keys.length - 2 && t > keys[i + 1][0]) i++;
  const a = keys[i], b = keys[i + 1];
  return lerp(a[1], b[1], ss(seg(t, a[0], b[0])));
}
// Camera: push in to the tip (beat 1), orbit during the click (10-20 s),
// writing framing, wide pull-back for the exploded recap (50-60 s).
const CAMZ_KEYS = [[0, 16], [8, 12.5], [12, 13.5], [18, 14.5], [22, 15], [38, 15], [42, 16], [48, 16], [52, 19], [60, 19]];
const CAMX_KEYS = [[0, 0], [10, 0], [13, 1.4], [20, 1.4], [24, 0], [60, 0]];
const LOOKX_KEYS = [[0, 0], [8, -1.2], [12, -1.2], [18, 0], [60, 0]];
const LOOKY_KEYS = [[0, 0.5], [8, -2.0], [12, -2.0], [18, -1.5], [48, -1.0], [52, 1.7], [60, 1.7]];
const PENX_KEYS = [[0, 0], [20, 0], [23, 0.69], [30, 4.69], [34, 0], [60, 0]];
const PENY_KEYS = [[0, 0.8], [20, 0.8], [23, -0.89], [30, -0.89], [34, 0.8], [48, 0.8], [52, 2.4], [60, 2.4]];
const PENR_KEYS = [[0, -0.5], [20, -0.5], [23, -0.8], [30, -0.8], [34, -0.5], [48, -0.5], [52, -0.15], [60, -0.15]];
const PENZ_KEYS = [[0, 0], [20, 0], [23, -0.9], [30, -0.9], [34, 0], [60, 0]];

// ---------------------------------------------------------------- the table + paper sheet
const table = shadowed(new THREE.Mesh(new THREE.PlaneGeometry(40, 24), MAT.wood));
table.rotation.x = -Math.PI / 2;
table.position.set(0, -4.5, -4);
table.receiveShadow = true;
world.add(table);
const paper = shadowed(new THREE.Mesh(new THREE.PlaneGeometry(8.5, 5), MAT.paper));
paper.position.set(0, -2.0, -1.2);
outline(paper);
world.add(paper);

// The blue line the pen writes (grows left -> right on the paper, y=-3.5,
// from x=-2.0 to x=+2.0 — the tip's world x at rot -0.8 is
// pen.x + 3.75*sin(rot) = pen.x - 2.69, so the pen centre sweeps 0.69..4.69).
const drawnLine = new THREE.Mesh(new THREE.BoxGeometry(1, 0.09, 0.05), MAT.line);
drawnLine.position.set(-2.0, -3.5, -1.05);
drawnLine.scale.set(0.001, 1, 1);
world.add(drawnLine);

// ---------------------------------------------------------------- the pen (group: position + rotation + z animated)
const pen = new THREE.Group();
world.add(pen);
{
  const barrel = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.45, 5.5, 20), MAT.barrel));
  outline(barrel);
  pen.add(barrel);
  pen.userData.barrel = barrel;
  const ink = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 5.0, 12), MAT.ink));
  outline(ink);
  ink.position.set(0, -1.0, 0); pen.add(ink);
  pen.userData.ink = ink;
  ink.userData.baseY = -1.0;
  // Barrel hole (faces the camera, +Z side) + gold highlight ring.
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.08, 12), MAT.holeDark);
  hole.position.set(0, 1.0, 0.46); pen.add(hole);
  const holeRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.04, 8, 20), MAT.ringGold.clone());
  holeRing.position.set(0, 1.0, 0.48); pen.add(holeRing);
  pen.userData.holeRing = holeRing;
  pen.userData.hole = hole;
  const arrows = [];
  const arrowStarts = [[0.5, 1.45, 1.0], [-0.45, 0.6, 1.0], [0.0, 1.55, 0.9]];
  for (let i = 0; i < 3; i++) {
    const a = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 8), MAT.arrowGold.clone());
    a.position.set(...arrowStarts[i]);
    a.userData.start = new THREE.Vector3(...arrowStarts[i]);
    a.userData.phase = i * 0.33;
    pen.add(a); arrows.push(a);
  }
  pen.userData.arrows = arrows;
}
// --- Click mechanism: plunger rod + toothed cam + ledge ring + coil spring.
// The cam (toothed rotor) turns a fraction of a circle on the click and
// catches on the ledge to hold the tip out; the coil spring does the
// pulling-back. All sit inside the transparent barrel near the top.
// Ledge ring (fixed to the barrel): the cam catches on this.
const ledge = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.05, 8, 20), MAT.steelDark));
ledge.rotation.x = Math.PI / 2;
ledge.position.set(0, 2.62, 0);
pen.add(ledge);
// Fixed stator teeth on the ledge ring (v3): the cam teeth mesh against
// these when the click engages — the two stages of the click read.
for (let i = 0; i < 6; i++) {
  const pivot = new THREE.Group();
  pivot.rotation.y = (i / 6) * Math.PI * 2 + Math.PI / 6;
  const tooth = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.18), MAT.steelDark));
  tooth.position.set(0.30, 2.62, 0);
  tooth.rotation.z = -0.5; // opposite tilt to the cam teeth
  outline(tooth);
  pivot.add(tooth);
  pen.add(pivot);
}
// Gold flash ring on the ledge: pulses when the cam locks (13.5-15 s).
const lockRing = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.04, 8, 20), MAT.ringGold.clone());
lockRing.rotation.x = Math.PI / 2;
lockRing.position.set(0, 2.62, 0);
pen.add(lockRing);
// Cam group: cylinder + 6 tilted teeth around its top rim.
const cam = new THREE.Group();
cam.position.set(0, 2.35, 0);
pen.add(cam);
cam.userData.baseY = 2.35;
{
  const body = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.42, 16), MAT.steelDark));
  outline(body);
  cam.add(body);
  const hub = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.55, 10), MAT.silver));
  outline(hub);
  cam.add(hub);
  for (let i = 0; i < 6; i++) {
    const pivot = new THREE.Group();
    pivot.rotation.y = (i / 6) * Math.PI * 2;
    const tooth = shadowed(new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.16, 0.2), MAT.silver));
    tooth.position.set(0.27, 0.24, 0);
    tooth.rotation.z = 0.5; // ratchet tilt
    outline(tooth);
    pivot.add(tooth);
    cam.add(pivot);
  }
}
// Plunger rod (connects the click button to the cam), with shoulders (v3).
const rod = new THREE.Group();
rod.position.set(0, 2.88, 0);
pen.add(rod);
rod.userData.baseY = 2.88;
{
  const shaft = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.6, 10), MAT.silver));
  outline(shaft);
  rod.add(shaft);
  const collarTop = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 12), MAT.steelDark));
  collarTop.position.set(0, 0.2, 0);
  outline(collarTop);
  rod.add(collarTop);
  const collarBot = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 12), MAT.steelDark));
  collarBot.position.set(0, -0.22, 0);
  outline(collarBot);
  rod.add(collarBot);
}
// Coil spring: real helix tube (7 turns), thicker + darker in v3 so each
// coil reads; squeezes on the click.
function helixCurve(radius, y0, y1, turns, segments) {
  const pts = [];
  for (let i = 0; i <= segments; i++) {
    const f = i / segments;
    const a = f * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(radius * Math.cos(a), y0 + (y1 - y0) * f, radius * Math.sin(a)));
  }
  return new THREE.CatmullRomCurve3(pts);
}
const coil = shadowed(new THREE.Mesh(
  new THREE.TubeGeometry(helixCurve(0.28, -0.28, 0.28, 7, 140), 220, 0.055, 8),
  MAT.coil));
coil.position.set(0, 1.82, 0);
pen.add(coil);
coil.userData.baseY = 1.82;
// Click button (depresses on click).
const button = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.5, 16), MAT.silver));
outline(button);
button.position.set(0, 3.0, 0);
pen.add(button);
button.userData.baseY = 3.0;
// Tip group (slides out on click): transparent cone + socket cup + ball +
// ink feed tube + magnifier ring. The cone is glass so the channel reads.
const tip = new THREE.Group();
pen.add(tip);
{
  const cone = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.12, 1.0, 16), MAT.tipGlass));
  outline(cone);
  cone.position.set(0, -3.25, 0); tip.add(cone);
  tip.userData.cone = cone;
  // Socket cup: machined cup holding the ball (ball peeks out below it).
  const cup = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.16, 0.24, 16, 1, true), MAT.steelDark));
  outline(cup);
  cup.position.set(0, -3.62, 0); tip.add(cup);
  tip.userData.cup = cup;
  // Machined grooves on the socket cup (v3 detail).
  for (let i = 0; i < 3; i++) {
    const g = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.014, 6, 20), MAT.steelDark);
    g.position.set(0, -3.56 - i * 0.06, 0);
    tip.add(g);
  }
  const socket = shadowed(new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.05, 8, 16), MAT.silver));
  socket.position.set(0, -3.70, 0); tip.add(socket);
  tip.userData.socket = socket;
  // Ink feed tube: from the reservoir down to the back of the ball (v3:
  // longer, so the ink channel reads all the way through the glass cone).
  const feed = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.55, 10), MAT.ink));
  feed.position.set(0, -3.5, 0); tip.add(feed);
  tip.userData.feed = feed;
  // Ink bead at the back of the ball: grows while writing (20-30 s).
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), MAT.ink);
  bead.position.set(0, -3.64, 0); tip.add(bead);
  tip.userData.bead = bead;
  const seal = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.05, 8, 16), MAT.seal.clone());
  seal.position.set(0, -3.70, 0); tip.add(seal);
  tip.userData.seal = seal;
  const mag = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 8, 24), MAT.mag.clone());
  mag.position.set(0, -3.75, 0); tip.add(mag);
  tip.userData.mag = mag;
}
const ball = shadowed(new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 16), MAT.ball));
ball.position.set(0, -3.75, 0);
tip.add(ball);
ball.userData.baseY = -3.75;
{
  // Spin dot (shows the roll) on the front equator.
  const dot = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), MAT.ballDot);
  dot.position.set(0.14, 0, 0.07);
  ball.add(dot);
  // Ink coat on the back (top) half of the ball: ink picked up from the
  // channel, carried around as the ball rolls.
  const coat = new THREE.Mesh(new THREE.SphereGeometry(0.165, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), MAT.inkCoat);
  ball.add(coat);
}
// Finger (presses the click button, beat 2 only).
const finger = shadowed(new THREE.Mesh(new THREE.CapsuleGeometry(0.25, 1.0, 6, 10), MAT.skin));
finger.position.set(0, 3.9, 0.4);
pen.add(finger);

// ---------------------------------------------------------------- the cap (lies on the table, hole at its end)
const cap = new THREE.Group();
cap.position.set(2.2, -4.0, 0.5); // fully in frame (spans x 1.2..3.2)
cap.rotation.z = Math.PI / 2;
world.add(cap);
{
  const body = shadowed(new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 2.0, 20), MAT.cap));
  outline(body);
  cap.add(body);
  const hole = new THREE.Mesh(new THREE.CircleGeometry(0.12, 12), MAT.holeDark);
  hole.rotation.x = -Math.PI / 2; // face +Y (the cap's end, world +X after rotation)
  hole.position.set(0, 1.01, 0); cap.add(hole);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.045, 8, 20), MAT.ringGold.clone());
  ring.rotation.x = Math.PI / 2;
  ring.position.set(0, 1.02, 0); cap.add(ring);
  cap.userData.ring = ring;
  cap.userData.hole = hole;
}
const capArrows = [];
for (let i = 0; i < 2; i++) {
  const a = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.3, 8), MAT.arrowGold.clone());
  a.rotation.z = -Math.PI / 2; // point +X, into the cap hole
  a.position.set(0.2 + i * 0.35, -4.0, 0.5);
  world.add(a); capArrows.push(a);
}
// The cap only appears for beat 5 (40-60 s) — before that it would be cut
// off at the frame edge in the pushed-in shots anyway.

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
  { t0: 0.3, t1: 10.2, text: 'ONE TINY BALL', sub: 'That little ball is the secret!', accent: ACCENT },
  { t0: 10.4, t1: 20.2, text: 'CLICK!', sub: 'A cam turns, a spring is ready!', accent: BLUE },
  { t0: 20.4, t1: 30.2, text: 'THE BALL ROLLS', sub: 'Ink on, line down!', accent: TEAL },
  { t0: 30.4, t1: 40.2, text: 'A LID, TOO', sub: 'Ink only moves when the ball moves!', accent: BLUE },
  { t0: 40.4, t1: 50.2, text: 'TWO LITTLE HOLES', sub: 'Air in, and air to breathe!', accent: GOLD },
  { t0: 50.4, t1: 60, text: 'EVERY PART, WORKING TOGETHER', sub: 'One ball, one click!', accent: TEAL },
];
// Part labels: small pills with leader lines, projected from 3D anchors.
// anchor(): world position (Vector3). side: 'L' pill on the left of the
// anchor, 'R' on the right. Shown 2-3 per beat, all 6 in the recap.
const _v = new THREE.Vector3();
function anchorOf(obj) { return obj.getWorldPosition(_v).clone(); }
const PART_LABELS = [
  { text: 'BALL', t0: 0.5, t1: 10.0, side: 'R', color: ACCENT, anchor: () => anchorOf(ball) },
  { text: 'SOCKET', t0: 2.0, t1: 10.0, side: 'L', color: ACCENT, anchor: () => anchorOf(tip.userData.socket) },
  { text: 'CAM', t0: 10.5, t1: 20.0, side: 'L', color: BLUE, anchor: () => anchorOf(cam) },
  { text: 'SPRING', t0: 11.5, t1: 20.0, side: 'R', color: BLUE, anchor: () => anchorOf(coil) },
  { text: 'TIP', t0: 13.0, t1: 20.0, side: 'L', color: BLUE, anchor: () => anchorOf(tip.userData.cone) },
  { text: 'BALL', t0: 20.5, t1: 30.0, side: 'R', color: TEAL, anchor: () => anchorOf(ball) },
  { text: 'INK', t0: 22.0, t1: 30.0, side: 'L', color: TEAL, anchor: () => anchorOf(pen.userData.ink) },
  { text: 'BALL', t0: 30.5, t1: 40.0, side: 'R', color: BLUE, anchor: () => anchorOf(ball) },
  { text: 'BARREL VENT', t0: 40.5, t1: 50.0, side: 'R', color: GOLD, anchor: () => anchorOf(pen.userData.hole) },
  { text: 'CAP VENT', t0: 44.0, t1: 50.0, side: 'L', color: GOLD, anchor: () => anchorOf(cap.userData.hole) },
  { text: 'CAM', t0: 51.0, t1: 59.5, side: 'L', color: TEAL, anchor: () => anchorOf(cam) },
  { text: 'SPRING', t0: 51.5, t1: 59.5, side: 'R', color: TEAL, anchor: () => anchorOf(coil) },
  { text: 'INK', t0: 52.0, t1: 59.5, side: 'L', color: TEAL, anchor: () => anchorOf(pen.userData.ink) },
  { text: 'TIP', t0: 52.5, t1: 59.5, side: 'R', color: TEAL, anchor: () => anchorOf(tip.userData.cone) },
  { text: 'SOCKET', t0: 53.0, t1: 59.5, side: 'L', color: TEAL, anchor: () => anchorOf(tip.userData.socket) },
  { text: 'BALL', t0: 53.5, t1: 59.5, side: 'R', color: TEAL, anchor: () => anchorOf(ball) },
];
function project(p) {
  const v = p.clone().project(camera);
  return { x: (v.x * 0.5 + 0.5) * W, y: (-v.y * 0.5 + 0.5) * H, behind: v.z > 1 };
}
function drawPartLabel(L, t) {
  const a = eio(seg(t, L.t0, L.t0 + 0.5)) * (1 - seg(t, L.t1 - 0.5, L.t1));
  if (a <= 0.01) return;
  const p = project(L.anchor());
  if (p.behind) return;
  ctx.globalAlpha = a;
  ctx.font = '700 30px Inter, system-ui, sans-serif';
  const tw = ctx.measureText(L.text).width;
  const pw = tw + 44, ph = 52;
  let px, py = clamp(p.y - ph / 2, 300, 1800);
  if (L.side === 'L') px = clamp(p.x - 90 - pw, 20, W - pw - 20);
  else px = clamp(p.x + 90, 20, W - pw - 20);
  // Leader line from the pill's inner edge to the anchor dot.
  const ex = L.side === 'L' ? px + pw : px;
  ctx.strokeStyle = '#e8a91c';
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(ex, py + ph / 2); ctx.lineTo(p.x, p.y); ctx.stroke();
  ctx.fillStyle = '#e8a91c';
  ctx.beginPath(); ctx.arc(p.x, p.y, 7, 0, Math.PI * 2); ctx.fill();
  // Pill.
  ctx.fillStyle = 'rgba(255,255,255,0.94)';
  ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 14); ctx.fill();
  ctx.fillStyle = L.color;
  ctx.beginPath(); ctx.roundRect(px, py, 10, ph, 5); ctx.fill();
  ctx.fillStyle = INK;
  ctx.fillText(L.text, px + 26, py + 36);
  ctx.globalAlpha = 1;
}
function drawMarks(t) {
  ctx.clearRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.font = '700 27px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = 'rgba(43,38,32,0.8)';
  ctx.fillText('HOW DOES A BALLPOINT PEN WORK?', W / 2, 92);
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
  for (const L of PART_LABELS) drawPartLabel(L, t);
  // Magnified inset frame (22-30 s): gold border + label around the inset
  // rect (GL viewport 660,1400,380,380 = marks rect x 660..1040, y 140..520).
  const insetA2 = eio(seg(t, 22, 23)) * (1 - ss(seg(t, 29, 30)));
  if (insetA2 > 0.01) {
    ctx.globalAlpha = insetA2;
    ctx.strokeStyle = '#e8a91c';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.roundRect(660, 140, 380, 380, 18); ctx.stroke();
    ctx.fillStyle = 'rgba(232,169,28,0.95)';
    ctx.beginPath(); ctx.roundRect(676, 468, 150, 40, 12); ctx.fill();
    ctx.fillStyle = '#2b2620';
    ctx.font = '700 26px Inter, system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('×3 ZOOM', 690, 496);
    ctx.globalAlpha = 1;
  }
  // Recap green check (top-right), fades in 50-52 s.
  const ca = eio(seg(t, 50, 52));
  if (ca > 0.01) {
    ctx.globalAlpha = ca;
    ctx.fillStyle = '#27ae60';
    ctx.beginPath(); ctx.arc(930, 300, 52, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(906, 300); ctx.lineTo(924, 320); ctx.lineTo(956, 282); ctx.stroke();
    ctx.globalAlpha = 1;
  }
}

// ---------------------------------------------------------------- render(t)
function render(t) {
  // Pen pose (hold-then-ease keys).
  pen.position.set(keysAt(PENX_KEYS, t), keysAt(PENY_KEYS, t), keysAt(PENZ_KEYS, t));
  pen.rotation.z = keysAt(PENR_KEYS, t);

  // Exploded view (recap, 50-60 s): parts separate along the pen axis.
  const ex = ss(seg(t, 50, 52));
  button.position.y = button.userData.baseY - 0.3 * ss(seg(t, 11, 12)) * (1 - ss(seg(t, 13, 14))) + 2.2 * ex;
  rod.position.y = rod.userData.baseY - 0.3 * ss(seg(t, 11, 12)) * (1 - ss(seg(t, 13, 14))) + 1.8 * ex;
  cam.position.y = cam.userData.baseY + 1.4 * ex;
  coil.position.y = coil.userData.baseY + 0.7 * ex;
  pen.userData.ink.position.y = pen.userData.ink.userData.baseY - 0.7 * ex;
  tip.position.y = -0.3 * ss(seg(t, 12.5, 14)) - 1.8 * ex;
  ball.position.y = ball.userData.baseY - 0.8 * ex;

  // Click in two stages (v3): press 11-12 s (button down, cam dips and
  // turns 18 deg as its teeth engage the ledge teeth), release 12.5-14 s
  // (cam turns another 18 deg and locks on the ledge, tip slides out and
  // stays out). The coil spring stays squeezed while the tip is out.
  const pressDown = ss(seg(t, 11, 12));
  const release = ss(seg(t, 12.5, 14));
  const click = release;
  cam.rotation.y = (Math.PI / 10) * pressDown + (Math.PI / 10) * release;
  cam.position.y = cam.userData.baseY - 0.08 * pressDown * (1 - release) + 1.4 * ex;
  const squeeze = click;
  // The spring stays squeezed while the tip is out, but relaxes back to a
  // full helix in the exploded recap (it is free there, not loaded).
  coil.scale.y = 1 - 0.45 * squeeze * (1 - ex);
  // Ink level in the reservoir drops slightly as the pen writes (22-30 s).
  const inkS = 1 - 0.06 * ss(seg(t, 22, 30));
  pen.userData.ink.scale.y = inkS;
  pen.userData.ink.position.y = pen.userData.ink.userData.baseY + (1 - inkS) * 2.5 - 0.7 * ex;
  // Ink bead at the back of the ball grows while writing.
  const beadS = ss(seg(t, 22, 24)) * (1 - ss(seg(t, 29, 30)));
  tip.userData.bead.scale.setScalar(Math.max(0.001, beadS));
  tip.userData.bead.visible = beadS > 0.02;
  // Gold flash when the cam locks on the ledge (13.5-15 s).
  const lockA = ss(seg(t, 13.5, 14)) * (1 - ss(seg(t, 15, 16)));
  lockRing.material.opacity = 0.9 * lockA;
  lockRing.visible = lockA > 0.02;
  // Finger presses the button (10-15 s only).
  const press = ss(seg(t, 11, 12)) * (1 - ss(seg(t, 13, 14)));
  const fingerA = ss(seg(t, 10, 10.5)) * (1 - ss(seg(t, 14, 15)));
  finger.visible = fingerA > 0.02;
  finger.position.y = 3.9 - 0.35 * press;
  MAT.skin.opacity = fingerA;

  // Magnifier ring around the ball (beat 1 only).
  const magA = eio(seg(t, 2, 4)) * (1 - ss(seg(t, 9, 10)));
  tip.userData.mag.material.opacity = 0.9 * magA;
  tip.userData.mag.visible = magA > 0.02;

  // The written line grows with the tip (22-30 s) and STAYS drawn after
  // the pen lifts.
  const tipWorldX = pen.position.x + 3.75 * Math.sin(pen.rotation.z);
  const rawLen = t < 30 ? clamp(tipWorldX - (-2.0), 0, 4) : 4;
  const lineLen = rawLen * ss(seg(t, 22, 23));
  drawnLine.scale.x = Math.max(0.001, lineLen);
  drawnLine.position.x = -2.0 + lineLen / 2;
  drawnLine.visible = t > 22;

  // Ball spins while writing (20-30 s); glows gold in the recap (50-60 s).
  ball.rotation.y = t * 5 * ss(seg(t, 20, 21)) * (1 - ss(seg(t, 30, 31)));
  MAT.ball.emissiveIntensity = (0.6 + 0.4 * Math.sin(t * 4)) * ss(seg(t, 50, 51));

  // Seal ring: the ball plugs the tip (31-33 s, fades 38-40 s).
  tip.userData.seal.material.opacity = 0.9 * ss(seg(t, 31, 33)) * (1 - ss(seg(t, 38, 40)));
  tip.userData.seal.visible = tip.userData.seal.material.opacity > 0.02;

  // Barrel hole highlight + air arrows streaming into it (40-50 s).
  const holeA = ss(seg(t, 40, 42)) * (1 - ss(seg(t, 49, 50)));
  pen.userData.holeRing.material.opacity = 0.95 * holeA;
  pen.userData.holeRing.visible = holeA > 0.02;
  const holePos = new THREE.Vector3(0, 1.0, 0.5);
  pen.userData.arrows.forEach((a) => {
    a.material.opacity = 0.9 * holeA;
    a.visible = holeA > 0.02;
    const p = ((t - 40) * 0.25 + a.userData.phase) % 1;
    a.position.lerpVectors(a.userData.start, holePos, p);
    const dir = holePos.clone().sub(a.position).normalize();
    a.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  });

  // Cap hole highlight + air arrows through it (44-50 s). The cap itself
  // fades in for beat 5 only (40-42 s).
  const capA = ss(seg(t, 44, 46)) * (1 - ss(seg(t, 49, 50)));
  const capBodyA = ss(seg(t, 40, 42));
  cap.visible = capBodyA > 0.02;
  MAT.cap.opacity = 0.55 * capBodyA;
  cap.userData.ring.material.opacity = 0.95 * capA;
  cap.userData.ring.visible = capA > 0.02;
  capArrows.forEach((a, i) => {
    a.material.opacity = 0.9 * capA;
    a.visible = capA > 0.02;
    // Stream left-to-right into the cap hole (hole is at world x ≈ 1.19,
    // the cap's left end) — v1 had them at x 3.0-3.8, off the cap's
    // right end and half off-frame.
    a.position.x = 0.2 + ((t - 44) * 0.4 + i * 0.35) % 0.8;
  });

  // Camera: push in to the tip (beat 1), orbit during the click,
  // writing framing, wide pull-back for the exploded recap.
  const cz = keysAt(CAMZ_KEYS, t);
  camera.position.set(keysAt(CAMX_KEYS, t), 0, cz);
  camera.lookAt(keysAt(LOOKX_KEYS, t), keysAt(LOOKY_KEYS, t), 0);
  camera.updateProjectionMatrix();

  renderer.render(scene, camera);

  // Magnified inset of the tip while writing (22-30 s, v3): a second
  // render from a close camera into a small scissored rect (top-right).
  const insetA = eio(seg(t, 22, 23)) * (1 - ss(seg(t, 29, 30)));
  if (insetA > 0.02) {
    const bp = new THREE.Vector3();
    ball.getWorldPosition(bp);
    insetCam.position.set(bp.x + 0.7, bp.y + 0.35, bp.z + 1.6);
    insetCam.lookAt(bp);
    renderer.setScissorTest(true);
    renderer.setViewport(660, 1400, 380, 380);
    renderer.setScissor(660, 1400, 380, 380);
    renderer.render(scene, insetCam);
    renderer.setScissorTest(false);
    renderer.setViewport(0, 0, W, H);
  }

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
