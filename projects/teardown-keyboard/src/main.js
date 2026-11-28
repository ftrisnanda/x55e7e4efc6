// "What happens inside a mechanical keyboard when you press a key?"
// Exploded Teardown — smoke test. Original code for this film.
// Geometry helpers (lofted keycap / switch) follow the technique in
// STYLE.md §10 / demo/src/parts.js; the layout, story, shots and timeline
// are original: a generic single-piece 65% (68-key) board, NOT the demo's
// split 21-key Corne. Units: 1 model unit = 1 key unit (19.05 mm).
// Geometry is built in mm, then scaled by K = 1/19.05.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';

// ---------------------------------------------------------------- helpers
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, t) => a + (b - a) * t;
const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const ss = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const eio = x => { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
const D2R = Math.PI / 180;
const K = 1 / 19.05; // mm -> model units

const W = 1080, H = 1920;
const INK = '#f1efe9', INK60 = 'rgba(241,239,233,0.6)', ACCENT = '#ff6b3d';

const QS = new URLSearchParams(location.search);
const TEST = true; // POC ADAPTER: forced on — render-shard.js loads without ?test=1 (5 s test timeline, DURATION=5)

// ---------------------------------------------------------------- loft geometry (mm units, scaled to model units)
function rrect(w, d, r, segN = 6) {
  r = Math.min(r, w / 2 - 1e-3, d / 2 - 1e-3);
  const pts = [], cs = [[w / 2 - r, d / 2 - r, 0], [-w / 2 + r, d / 2 - r, 1], [-w / 2 + r, -d / 2 + r, 2], [w / 2 - r, -d / 2 + r, 3]];
  for (const [cx, cz, q] of cs) for (let i = 0; i <= segN; i++) {
    const a = (q + i / segN) * Math.PI / 2; pts.push([cx + r * Math.cos(a), cz + r * Math.sin(a)]);
  }
  return pts;
}
function loft(rings, segN = 6, flip = false) {
  const R = rings.map(g => rrect(g.w, g.d, g.r, segN).map(([x, z]) => [x + (g.ox || 0), g.y, z + (g.oz || 0)]));
  const n = R[0].length, pos = [], idx = [];
  for (const ring of R) for (const p of ring) pos.push(...p);
  for (let j = 0; j < R.length - 1; j++) for (let i = 0; i < n; i++) {
    const a = j * n + i, b = j * n + (i + 1) % n, c = (j + 1) * n + i, e = (j + 1) * n + (i + 1) % n;
    if (!flip) idx.push(a, c, b, b, c, e); else idx.push(a, b, c, b, e, c);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function dishedCap(top, dish, segN = 6, rings = 8) {
  const base = rrect(top.w, top.d, top.r, segN), n = base.length, pos = [], idx = [];
  for (let k = 0; k <= rings; k++) {
    const s = 1 - k / rings;
    for (const [x, z] of base) {
      const px = x * s, pz = z * s;
      const rr = Math.min(1, (px * px) / (top.w * top.w / 4) + (pz * pz) / (top.d * top.d / 4));
      pos.push(px + (top.ox || 0), top.y - dish * (1 - rr), pz + (top.oz || 0));
    }
  }
  for (let k = 0; k < rings; k++) for (let i = 0; i < n; i++) {
    const a = k * n + i, b = k * n + (i + 1) % n, c = (k + 1) * n + i, e = (k + 1) * n + (i + 1) % n;
    idx.push(a, c, b, b, c, e);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
function flatCap(r, flipUp = true) {
  const pts = rrect(r.w, r.d, r.r, 6), pos = [r.ox || 0, r.y, r.oz || 0], idx = [];
  for (const [x, z] of pts) pos.push(x + (r.ox || 0), r.y, z + (r.oz || 0));
  const n = pts.length;
  for (let i = 0; i < n; i++) flipUp ? idx.push(0, 1 + (i + 1) % n, 1 + i) : idx.push(0, 1 + i, 1 + (i + 1) % n);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
  return g;
}
const strip = g => { const o = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(o.attributes)) if (k !== 'position' && k !== 'normal') o.deleteAttribute(k); return o; };
const merge = gs => mergeGeometries(gs.map(strip));
function keycapGeometry(W = 18.0, D = 18.0, H = 7.6) {
  const tw = W - 5.6, td = D - 5.2, wall = 1.2;
  const outer = [
    { w: W, d: D, r: 1.1, y: 0 },
    { w: W - .25, d: D - .25, r: 1.3, y: .9 },
    { w: (W + tw) / 2 + .35, d: (D + td) / 2 + .35, r: 2.0, y: H * .55 },
    { w: tw + .55, d: td + .55, r: 2.6, y: H - .32 },
    { w: tw, d: td, r: 2.5, y: H - .02 },
  ];
  const side = loft(outer, 6);
  const cap = dishedCap({ w: tw, d: td, r: 2.5, y: H - .02 }, .65, 6, 9);
  const rim = loft([{ w: W, d: D, r: 1.1, y: 0 }, { w: W - 2 * wall, d: D - 2 * wall, r: .6, y: 0 }], 6, true);
  const inner = loft([{ w: W - 2 * wall, d: D - 2 * wall, r: .6, y: 0 }, { w: tw - .6, d: td - .6, r: 1.2, y: H - 1.4 }], 6, true);
  const ceil = flatCap({ w: tw - .6, d: td - .6, r: 1.2, y: H - 1.4 }, false);
  const stem = new THREE.CylinderGeometry(2.75, 2.75, H - 1.4 - .8, 24, 1, false); stem.translate(0, (H - 1.4 + .8) / 2, 0);
  const g = merge([side, cap, rim, inner, ceil, stem]);
  return mergeVertices(g, 1e-4);
}
function switchGeometries() {
  const bottom = merge([
    loft([{ w: 13.9, d: 13.9, r: .6, y: 0 }, { w: 13.9, d: 13.9, r: .6, y: 5.0 }], 3),
    flatCap({ w: 13.9, d: 13.9, r: .6, y: 0 }, false),
    (() => { const c = new THREE.CylinderGeometry(1.95, 1.95, 2.0, 20); c.translate(0, -1.0, 0); return c; })(),
  ]);
  const top = merge([
    loft([
      { w: 15.6, d: 15.6, r: .9, y: 5.0 }, { w: 15.6, d: 15.6, r: .9, y: 6.2 },
      { w: 15.0, d: 15.0, r: 1.2, y: 6.9 }, { w: 11.4, d: 13.4, r: 1.5, y: 11.3 }, { w: 11.0, d: 13.0, r: 1.3, y: 11.6 },
    ], 5),
    flatCap({ w: 11.0, d: 13.0, r: 1.3, y: 11.6 }, true),
    flatCap({ w: 15.6, d: 15.6, r: .9, y: 5.0 }, false),
  ]);
  const a = new THREE.BoxGeometry(4.1, 3.6, 1.17); a.translate(0, 11.6 + 1.8, 0);
  const b = new THREE.BoxGeometry(1.31, 3.6, 4.1); b.translate(0, 11.6 + 1.8, 0);
  const base = new THREE.BoxGeometry(6.4, .5, 5.6); base.translate(0, 11.6 + .25, 0);
  const stem = merge([a, b, base]);
  const pin = new THREE.CylinderGeometry(.75, .75, 3.3, 12); pin.translate(0, -1.65, 0);
  return { bottom: mergeVertices(bottom, 1e-4), top: mergeVertices(top, 1e-4), stem, pin };
}
function scaleGeo(g) { g.scale(K, K, K); return g; } // mm -> model units (1u)

// ---------------------------------------------------------------- layout: generic 65%, 68 keys, 5 rows x 16u
// Rows sum to 16u each; total keys 15+15+14+14+10 = 68. No F-row, arrows kept.
const ROWS = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2],
  [1.5, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.5, 1],
  [1.75, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2.25, 1],
  [2.25, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.75, 1, 1],
  [1.25, 1.25, 1.25, 6.25, 1, 1, 1, 1, 1, 1],
];
const KEYS = []; // {x, z, w, row, idx}
ROWS.forEach((row, r) => {
  let x = -8;
  row.forEach((w, i) => { KEYS.push({ x: x + w / 2, z: -2 + r, w, row: r, idx: i }); x += w; });
});
const HERO = KEYS.find(k => k.row === 2 && k.idx === 6); // the H key
const HERO_POS = new THREE.Vector3(HERO.x, 0, HERO.z);

// ---------------------------------------------------------------- renderer
const glCanvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, antialias: true, alpha: true, preserveDrawingBuffer: true }); // POC ADAPTER: preserveDrawingBuffer added
renderer.setSize(W, H, false);
renderer.setPixelRatio(1);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(35, W / H, 0.1, 300);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.5;

// ---------------------------------------------------------------- lights
const key = new THREE.DirectionalLight(0xfff0dd, 2.4);
key.position.set(8, 14, 6);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.left = -14; key.shadow.camera.right = 14;
key.shadow.camera.top = 14; key.shadow.camera.bottom = -14;
key.shadow.camera.near = 1; key.shadow.camera.far = 60;
key.shadow.bias = -0.0004;
scene.add(key);

const rim = new THREE.DirectionalLight(0xbcd2ff, 1.3);
rim.position.set(-6, 8, -10);
scene.add(rim);

const top = new THREE.DirectionalLight(0xffffff, 0.5);
top.position.set(0, 16, 0);
scene.add(top);

const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(80, 80),
  new THREE.ShadowMaterial({ opacity: 0.42 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -0.28;
floor.receiveShadow = true;
scene.add(floor);

// ---------------------------------------------------------------- materials
const MAT = {
  cap: new THREE.MeshStandardMaterial({ color: 0xe9e2d4, roughness: 0.6, metalness: 0 }),
  capHero: new THREE.MeshStandardMaterial({ color: 0xff6b3d, roughness: 0.55, metalness: 0 }),
  switchBody: new THREE.MeshStandardMaterial({ color: 0x2a2c2e, roughness: 0.45, metalness: 0.2 }),
  stem: new THREE.MeshStandardMaterial({ color: 0xd8d2c4, roughness: 0.5, metalness: 0 }),
  spring: new THREE.MeshStandardMaterial({ color: 0xc8ccd2, roughness: 0.25, metalness: 1.0 }),
  leaf: new THREE.MeshStandardMaterial({ color: 0xc9a227, roughness: 0.3, metalness: 1.0 }),
  plate: new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 1.0, roughness: 0.35 }),
  pcb: new THREE.MeshStandardMaterial({ color: 0x0d3b2e, roughness: 0.5, metalness: 0.1 }),
  case: new THREE.MeshStandardMaterial({ color: 0x3a3d42, metalness: 1.0, roughness: 0.4 }),
  chip: new THREE.MeshStandardMaterial({ color: 0x0c0d0f, roughness: 0.4, metalness: 0.3 }),
  wire: new THREE.MeshStandardMaterial({ color: 0xb9bec6, roughness: 0.3, metalness: 1.0 }),
};
function shadowed(m) { m.castShadow = true; m.receiveShadow = true; return m; }

// Stack heights (model units): case top 0.28, PCB 0.42, plate 0.62, switch base 0.67,
// switch top 1.28, stem top 1.47, keycap base 1.28, keycap top 1.68.
const Y = { case: 0, pcb: 0.42, plate: 0.62, sw: 0.67, cap: 1.28 };
const GAP = 1.0;
const LIFT = { caps: 4 * GAP, switches: 3 * GAP, plate: 2 * GAP, pcb: 1 * GAP };

// ---------------------------------------------------------------- 05 CASE
const caseGroup = new THREE.Group();
scene.add(caseGroup);
const caseBody = shadowed(new THREE.Mesh(
  new RoundedBoxGeometry(16.4, 0.55, 5.4, 4, 0.18),
  MAT.case
));
caseBody.position.y = 0;
caseGroup.add(caseBody);

// ---------------------------------------------------------------- 04 PCB (+ controller, USB-C, traces)
const pcbGroup = new THREE.Group();
scene.add(pcbGroup);
const pcb = shadowed(new THREE.Mesh(new THREE.BoxGeometry(16.0, 0.12, 5.0), MAT.pcb));
pcb.position.y = Y.pcb;
pcbGroup.add(pcb);

const CTRL_POS = new THREE.Vector3(6.0, Y.pcb + 0.15, 1.6);
const chip = shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.18, 1.0), MAT.chip));
chip.position.copy(CTRL_POS);
pcbGroup.add(chip);
const usb = shadowed(new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.22, 0.5), MAT.chip));
usb.position.set(4.0, Y.pcb + 0.08, -2.55);
pcbGroup.add(usb);

// Gold traces on the PCB: the hero switch's signal runs to the controller.
const traceMat = new THREE.LineBasicMaterial({ color: 0xc9a227, transparent: true, opacity: 0.85 });
const traceCurves = [];
function addTrace(pts) {
  const v = pts.map(([x, z]) => new THREE.Vector3(x, Y.pcb + 0.08, z));
  const curve = new THREE.CatmullRomCurve3(v);
  const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(40)), traceMat);
  pcbGroup.add(line);
  traceCurves.push({ curve, line });
  return curve;
}
const heroTrace = addTrace([[HERO_POS.x, HERO_POS.z], [1.5, 0.3], [4.5, 1.0], [CTRL_POS.x, CTRL_POS.z]]);
addTrace([[-4.0, -1.0], [-1.0, -0.5], [2.0, 0.8], [CTRL_POS.x, CTRL_POS.z]]);
addTrace([[3.0, -2.0], [4.0, -1.0], [5.0, 0.2], [CTRL_POS.x, CTRL_POS.z]]);
// Signal pulse: a glowing dot that travels the hero trace after actuation.
const pulse = new THREE.Mesh(
  new THREE.SphereGeometry(0.14, 16, 12),
  new THREE.MeshBasicMaterial({ color: 0xff6b3d, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
);
pcbGroup.add(pulse);

// ---------------------------------------------------------------- 03 PLATE
const plateGroup = new THREE.Group();
scene.add(plateGroup);
const plate = shadowed(new THREE.Mesh(new THREE.BoxGeometry(16.2, 0.12, 5.2), MAT.plate));
plate.position.y = Y.plate;
plateGroup.add(plate);

// ---------------------------------------------------------------- 02 SWITCHES (instanced, except the hero)
const swGeo = switchGeometries();
const swMerged = merge([swGeo.bottom, swGeo.top]);
scaleGeo(swMerged);
const swInst = new THREE.InstancedMesh(swMerged, MAT.switchBody, KEYS.length - 1);
swInst.castShadow = true; swInst.receiveShadow = true;
scene.add(swInst);
const NON_HERO = KEYS.filter(k => !(k.row === HERO.row && k.idx === HERO.idx));

// ---------------------------------------------------------------- 01 KEYCAPS (instanced, except the hero)
const capGeo = scaleGeo(keycapGeometry(18, 18, 7.6));
const capInst = new THREE.InstancedMesh(capGeo, MAT.cap, KEYS.length - 1);
capInst.castShadow = true; capInst.receiveShadow = true;
scene.add(capInst);

// ---------------------------------------------------------------- hero switch (detailed, openable)
const heroGroup = new THREE.Group();
scene.add(heroGroup);
const heroBottom = shadowed(new THREE.Mesh(scaleGeo(swGeo.bottom.clone()), MAT.switchBody));
heroBottom.position.set(HERO_POS.x, Y.sw, HERO_POS.z);
heroGroup.add(heroBottom);
const heroTopMat = MAT.switchBody.clone();
heroTopMat.transparent = true;
const heroTop = shadowed(new THREE.Mesh(scaleGeo(swGeo.top.clone()), heroTopMat));
heroTop.position.set(HERO_POS.x, Y.sw, HERO_POS.z);
heroGroup.add(heroTop);
const heroStem = new THREE.Mesh(scaleGeo(swGeo.stem.clone()), MAT.stem);
heroStem.castShadow = true;
heroStem.position.set(HERO_POS.x, Y.sw, HERO_POS.z);
heroGroup.add(heroStem);
// Spring: steel helix inside the housing.
const springPts = [];
for (let i = 0; i <= 60; i++) {
  const a = (i / 60) * Math.PI * 2 * 5;
  springPts.push(new THREE.Vector3(HERO_POS.x + Math.cos(a) * 0.13, Y.sw + 0.08 + (i / 60) * 0.42, HERO_POS.z + Math.sin(a) * 0.13));
}
const springCurve = new THREE.CatmullRomCurve3(springPts);
const spring = new THREE.Mesh(new THREE.TubeGeometry(springCurve, 120, 0.018, 6, false), MAT.spring);
spring.castShadow = true;
heroGroup.add(spring);
// Contact leaves: gold, inside the housing. The moving leaf leans away at rest
// and snaps shut onto the fixed leaf at the actuation point.
const leafGeo = new THREE.BoxGeometry(0.03, 0.34, 0.14);
const fixedLeaf = new THREE.Mesh(leafGeo, MAT.leaf);
fixedLeaf.position.set(HERO_POS.x + 0.16, Y.sw + 0.28, HERO_POS.z);
heroGroup.add(fixedLeaf);
const movingLeafPivot = new THREE.Group();
movingLeafPivot.position.set(HERO_POS.x - 0.16, Y.sw + 0.12, HERO_POS.z);
const movingLeaf = new THREE.Mesh(leafGeo, MAT.leaf);
movingLeaf.position.y = 0.17;
movingLeafPivot.add(movingLeaf);
heroGroup.add(movingLeafPivot);
// Glow where the contacts meet.
const contactGlow = new THREE.Mesh(
  new THREE.SphereGeometry(0.09, 12, 10),
  new THREE.MeshBasicMaterial({ color: 0xffb37a, transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false })
);
contactGlow.position.set(HERO_POS.x, Y.sw + 0.32, HERO_POS.z);
heroGroup.add(contactGlow);
// Hero keycap (accent orange) + its "H" legend. It hovers 0.5 above the switch
// when exploded and travels its real stroke when pressed.
const heroCap = shadowed(new THREE.Mesh(capGeo, MAT.capHero));
heroGroup.add(heroCap);
function legendTexture() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  g.fillStyle = 'rgba(255,255,255,0.92)';
  g.font = '600 72px Inter, system-ui, sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('H', 64, 70);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const legend = new THREE.Mesh(
  new THREE.PlaneGeometry(0.5, 0.5),
  new THREE.MeshBasicMaterial({ map: legendTexture(), transparent: true, depthWrite: false })
);
legend.rotation.x = -Math.PI / 2;
heroGroup.add(legend);
// Spacebar stabilizer wire (steel bar under the long spacebar).
const spaceKey = KEYS.find(k => k.row === 4 && k.w === 6.25);
const stab = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.03, 0.05), MAT.wire);
stab.position.set(spaceKey.x, Y.sw + 0.55, spaceKey.z);
scene.add(stab);

// Finger: simplified matte fingertip, descends only for the macro.
const finger = new THREE.Group();
{
  const cap = new THREE.Mesh(
    new THREE.CapsuleGeometry(0.68, 1.7, 6, 16),
    new THREE.MeshStandardMaterial({ color: 0xd9a184, roughness: 0.75, metalness: 0 })
  );
  cap.castShadow = true;
  finger.add(cap);
}
finger.rotation.set(0.35, 0, -0.5);
finger.scale.setScalar(0.7); // smaller than the touchscreen finger: the macro camera is closer here
finger.visible = false;
scene.add(finger);

// ---------------------------------------------------------------- timeline
const CAM_KEYS_FILM = [
  { t: 0, az: -18, el: 48, d: 48, tgt: [0, 0.8, 0], off: 0 },
  { t: 8, az: 8, el: 48, d: 48, tgt: [0, 0.8, 0], off: 0 },
  { t: 20, az: 50, el: 26, d: 62, tgt: [0, 2.8, 0], off: -140 },
  { t: 30, az: 50, el: 26, d: 62, tgt: [0, 2.8, 0], off: -140 },
  { t: 38, az: 30, el: 32, d: 8.5, tgt: [HERO_POS.x, 6.5, HERO_POS.z], off: 0 },
  { t: 50, az: 30, el: 32, d: 8.5, tgt: [HERO_POS.x, 6.5, HERO_POS.z], off: 0 },
  { t: 60, az: -10, el: 48, d: 48, tgt: [0, 0.8, 0], off: 0 },
];
const CAM_KEYS_TEST = [
  { t: 0, az: -12, el: 52, d: 50, tgt: [0, 0.8, 0], off: 0 },
  { t: 1, az: 0, el: 50, d: 50, tgt: [0, 0.8, 0], off: 0 },
  { t: 2.5, az: 45, el: 30, d: 58, tgt: [0, 2.8, 0], off: 0 },
  { t: 4, az: 30, el: 32, d: 8.5, tgt: [HERO_POS.x, 6.5, HERO_POS.z], off: 0 },
  { t: 5, az: 30, el: 32, d: 8.5, tgt: [HERO_POS.x, 6.5, HERO_POS.z], off: 0 },
];
// Wave lift: repeated parts fan out in a wave ordered by distance from the
// top-left corner (STYLE.md §5).
const staggerOf = k => (((k.x + 8) / 16) + ((k.z + 2) / 5)) / 2; // 0..1, wave from the top-left corner
const HERO_STAG = staggerOf(HERO);
const SPACE_STAG = staggerOf(spaceKey);
const P = TEST ? {
  dur: 5,
  camKeys: CAM_KEYS_TEST,
  sep: { caps: [1.0, 2.0], switches: [1.2, 2.2], plate: [1.4, 2.4], pcb: [1.3, 2.3] },
  stag: { caps: 0.3, switches: 0.15 },
  close: null,
  fingerIn: [2.5, 3.8], fingerOut: [99, 100],
  pressIn: [2.6, 3.6], pressOut: [99, 100],
  macroIn: [3.2, 3.6], macroOut: [99, 100],
  signalIn: [3.8, 4.6], signalOut: [99, 100],
} : {
  dur: 60,
  camKeys: CAM_KEYS_FILM,
  sep: { caps: [8.0, 9.5], switches: [8.2, 9.7], plate: [8.4, 9.9], pcb: [8.6, 10.1] },
  stag: { caps: 1.2, switches: 0.6 },
  close: { pcb: [50, 51], plate: [50.5, 51.5], switches: [51, 52], caps: [52, 53] },
  fingerIn: [38, 40], fingerOut: [50, 52],
  pressIn: [38.5, 40.5], pressOut: [48, 50],
  macroIn: [36, 38], macroOut: [50, 52],
  signalIn: [40.5, 42], signalOut: [49, 50],
};
function camAt(t) {
  const KEYS = P.camKeys;
  let i = 0;
  while (i < KEYS.length - 2 && t > KEYS[i + 1].t) i++;
  const a = KEYS[i], b = KEYS[i + 1];
  const u = ss(seg(t, a.t, b.t));
  return {
    az: lerp(a.az, b.az, u), el: lerp(a.el, b.el, u), d: lerp(a.d, b.d, u),
    tgt: [lerp(a.tgt[0], b.tgt[0], u), lerp(a.tgt[1], b.tgt[1], u), lerp(a.tgt[2], b.tgt[2], u)],
    off: lerp(a.off, b.off, u),
  };
}
function liftAt(t, win, stag) {
  return eio(seg(t, win[0] + stag, win[1] + stag));
}
// Macro window: the hero switch is pulled out of the board (like a switch
// puller in a repair teardown) so its insides can be seen.
function macroAt(t) {
  return eio(seg(t, P.macroIn[0], P.macroIn[1])) * (1 - seg(t, P.macroOut[0], P.macroOut[1]));
}
function explodeAt(t) {
  const open = {
    caps: liftAt(t, P.sep.caps, 0), switches: liftAt(t, P.sep.switches, 0),
    plate: liftAt(t, P.sep.plate, 0), pcb: liftAt(t, P.sep.pcb, 0),
  };
  const c = P.close;
  const close = c ? {
    caps: 1 - seg(t, c.caps[0], c.caps[1]), switches: 1 - seg(t, c.switches[0], c.switches[1]),
    plate: 1 - seg(t, c.plate[0], c.plate[1]), pcb: 1 - seg(t, c.pcb[0], c.pcb[1]),
  } : { caps: 1, switches: 1, plate: 1, pcb: 1 };
  return {
    caps: open.caps * close.caps, switches: open.switches * close.switches,
    plate: open.plate * close.plate, pcb: open.pcb * close.pcb,
  };
}

// Labels: [start, end] windows in seconds; anchors in world space.
// NOTE: layerY-style anchors take per-layer factors (numbers), never the ex
// object — passing the object makes the anchor NaN and the leader vanishes
// (the touchscreen bug).
const LABELS = [
  { id: '01', name: 'KEYCAPS', spec: '68 keys · 19.05 mm pitch', win: [20, 30], slot: 0, anchor: (t, ex) => new THREE.Vector3(-7.5, Y.cap + LIFT.caps * liftAt(t, P.sep.caps, 0) * (P.close ? 1 - seg(t, P.close.caps[0], P.close.caps[1]) : 1) + 0.4, -2) },
  { id: '02', name: 'SWITCH', spec: 'linear · 45 cN at 2.0 mm', win: [20.5, 30], slot: 1, anchor: (t, ex) => new THREE.Vector3(-7.5, Y.sw + LIFT.switches * liftAt(t, P.sep.switches, 0) + 0.3, -1) },
  { id: '03', name: 'PLATE', spec: 'aluminium · holds the switches', win: [21, 30], slot: 2, anchor: (t, ex) => new THREE.Vector3(-8.1, Y.plate + LIFT.plate * ex.plate + 0.06, 0.5) },
  { id: '04', name: 'PCB', spec: 'matrix scan 125–1000 Hz', win: [21.5, 30], slot: 3, anchor: (t, ex) => new THREE.Vector3(-8.0, Y.pcb + LIFT.pcb * ex.pcb + 0.06, 1.5) },
  { id: '05', name: 'CASE', spec: 'aluminium · bottom tray', win: [22, 30], slot: 4, anchor: () => new THREE.Vector3(-8.2, 0.28, 2.6) },
  { id: '06', name: 'CONTACT LEAVES', spec: 'gold · close at 2.0 mm', win: [42, 50], slot: 0, macro: true, anchor: (t, ex) => new THREE.Vector3(HERO_POS.x, Y.sw + LIFT.switches * liftAt(t, P.sep.switches, HERO_STAG * P.stag.switches) + 0.35 + 2.2 * macroAt(t), HERO_POS.z) },
];
const SUBS = [
  { text: 'Under every key, its own tiny machine.', win: [20, 30] },
  { text: 'At two millimetres, two pieces of gold touch — and the letter is born.', win: [40, 50] },
];

// ---------------------------------------------------------------- 2D marks
const marks = document.getElementById('marks');
marks.width = W; marks.height = H;
const ctx = marks.getContext('2d');
let vignette = null;
function getVignette() {
  if (vignette) return vignette;
  const g = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.72);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.34)');
  vignette = g; return g;
}
const proj = new THREE.Vector3();
function toScreen(v) {
  proj.copy(v).project(camera);
  return { x: (proj.x + 1) / 2 * W, y: (1 - proj.y) / 2 * H, behind: proj.z > 1 };
}
function wrapText(text, maxW) {
  const words = text.split(' '); const lines = []; let line = '';
  for (const w of words) {
    const test = line ? line + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}
function drawLabel(l, t, ex) {
  const [a, b] = l.win;
  const pIn = eio(seg(t, a, a + 1.2));
  const pOut = 1 - seg(t, b - 1, b);
  const p = pIn * pOut;
  if (p <= 0.01) return null;
  const anchor = l.anchor(t, ex);
  const s = toScreen(anchor);
  if (s.behind) return null;
  const slotY = l.macro ? 470 : 620 + l.slot * 128;
  const boxX = 64, boxW = 380, boxH = 96;
  const boxY = slotY + (1 - pIn) * 10;
  ctx.globalAlpha = p;
  ctx.fillStyle = 'rgba(8,9,11,0.68)';
  ctx.beginPath(); ctx.roundRect(boxX - 12, boxY - 8, boxW + 24, boxH + 16, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.55)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(boxX + boxW, boxY + boxH / 2); ctx.stroke();
  ctx.strokeStyle = INK; ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(s.x, s.y); ctx.lineTo(boxX + boxW, boxY + boxH / 2); ctx.stroke();
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath(); ctx.arc(s.x, s.y, 8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK;
  ctx.beginPath(); ctx.arc(s.x, s.y, 7, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = ACCENT;
  ctx.beginPath(); ctx.arc(s.x, s.y, 5, 0, Math.PI * 2); ctx.fill();
  ctx.textBaseline = 'alphabetic';
  ctx.font = '700 34px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = ACCENT;
  ctx.fillText(l.id, boxX, boxY + 40);
  const idW = ctx.measureText(l.id + '  ').width;
  ctx.font = '600 34px Inter, system-ui, sans-serif';
  ctx.fillStyle = INK;
  ctx.fillText(l.name, boxX + idW, boxY + 40);
  ctx.font = '23px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = INK60;
  ctx.fillText(l.spec, boxX, boxY + 76);
  ctx.globalAlpha = 1;
  return { id: l.id, text: l.id + ' ' + l.name + ' — ' + l.spec, x0: boxX, y0: boxY, x1: boxX + boxW, y1: boxY + boxH };
}
function drawSubtitle(t) {
  for (const s of SUBS) {
    const [a, b] = s.win;
    const p = eio(seg(t, a, a + 0.8)) * (1 - seg(t, b - 0.8, b));
    if (p <= 0.01) continue;
    ctx.globalAlpha = p;
    ctx.font = '38px Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    const lines = wrapText(s.text, 920);
    const baseY = H * 0.875;
    const maxW = Math.max(...lines.map(ln => ctx.measureText(ln).width));
    ctx.fillStyle = 'rgba(8,9,11,0.4)';
    ctx.beginPath(); ctx.roundRect(W / 2 - maxW / 2 - 18, baseY - 46, maxW + 36, lines.length * 50 + 24, 12); ctx.fill();
    ctx.fillStyle = INK;
    ctx.shadowColor = 'rgba(0,0,0,0.75)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 2;
    lines.forEach((ln, i) => ctx.fillText(ln, W / 2, baseY + i * 50));
    ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
    ctx.textAlign = 'left';
    ctx.globalAlpha = 1;
    return { id: 'sub', text: s.text, x0: 80, y0: baseY - 46, x1: W - 80, y1: baseY + lines.length * 50 };
  }
  return null;
}
function drawTitle(t) {
  const p = eio(seg(t, 0.5, 1.5)) * (1 - seg(t, 6, 8));
  if (p <= 0.01) return null;
  ctx.globalAlpha = p;
  ctx.textAlign = 'center';
  ctx.font = '600 24px "JetBrains Mono", ui-monospace, monospace';
  ctx.fillStyle = ACCENT;
  try { ctx.letterSpacing = '6px'; } catch (e) { /* older canvas */ }
  ctx.fillText('EXPLODED TEARDOWN', W / 2, 380);
  try { ctx.letterSpacing = '0px'; } catch (e) { /* older canvas */ }
  ctx.font = '600 46px Inter, system-ui, sans-serif';
  ctx.fillStyle = INK;
  ctx.shadowColor = 'rgba(0,0,0,0.7)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 3;
  const lines = wrapText('What happens inside a mechanical keyboard when you press a key?', 880);
  lines.forEach((ln, i) => ctx.fillText(ln, W / 2, 440 + i * 58));
  ctx.shadowColor = 'transparent'; ctx.shadowBlur = 0; ctx.shadowOffsetY = 0;
  ctx.textAlign = 'left';
  ctx.globalAlpha = 1;
  return { id: 'title', text: 'What happens inside a mechanical keyboard when you press a key?', x0: 100, y0: 380, x1: W - 100, y1: 440 + lines.length * 58 };
}

// ---------------------------------------------------------------- render(t)
const dummy = new THREE.Object3D();
function render(t) {
  const ex = explodeAt(t);

  // Keycaps: wave lift per key.
  for (let i = 0; i < NON_HERO.length; i++) {
    const k = NON_HERO[i];
    const lift = liftAt(t, P.sep.caps, staggerOf(k) * P.stag.caps) * (P.close ? 1 - seg(t, P.close.caps[0], P.close.caps[1]) : 1);
    dummy.position.set(k.x, Y.cap + LIFT.caps * lift, k.z);
    dummy.scale.set(k.w, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    capInst.setMatrixAt(i, dummy.matrix);
  }
  capInst.instanceMatrix.needsUpdate = true;
  // Switches: smaller wave.
  for (let i = 0; i < NON_HERO.length; i++) {
    const k = NON_HERO[i];
    const lift = liftAt(t, P.sep.switches, staggerOf(k) * P.stag.switches) * (P.close ? 1 - seg(t, P.close.switches[0], P.close.switches[1]) : 1);
    dummy.position.set(k.x, Y.sw + LIFT.switches * lift, k.z);
    dummy.scale.set(1, 1, 1);
    dummy.rotation.set(0, 0, 0);
    dummy.updateMatrix();
    swInst.setMatrixAt(i, dummy.matrix);
  }
  swInst.instanceMatrix.needsUpdate = true;

  plateGroup.position.y = LIFT.plate * ex.plate;
  pcbGroup.position.y = LIFT.pcb * ex.pcb;

  // Hero switch: lifts with the switch layer; its keycap hovers 0.5 above it
  // when exploded, then travels its real stroke (0.35 units, actuation at
  // half-stroke) when pressed.
  const swHeroLift = liftAt(t, P.sep.switches, HERO_STAG * P.stag.switches) * (P.close ? 1 - seg(t, P.close.switches[0], P.close.switches[1]) : 1);
  const pressP = eio(seg(t, P.pressIn[0], P.pressIn[1])) * (1 - seg(t, P.pressOut[0], P.pressOut[1]));
  const pressTravel = 0.35 * pressP;
  const swY = Y.sw + LIFT.switches * swHeroLift;
  heroBottom.position.set(HERO_POS.x, swY, HERO_POS.z);
  // Macro window: the whole hero switch is pulled out of the board and its
  // top housing lifts up and aside, so the stem, spring and contact leaves
  // read in clear space. (heroGroup.position.y shifts every child of the
  // hero assembly by the same amount; the finger target adds heroLift too.)
  const macroP = macroAt(t);
  const heroLift = 2.2 * macroP;
  heroGroup.position.y = heroLift;
  heroTop.position.set(HERO_POS.x + 1.3 * macroP, swY + 1.0 * macroP, HERO_POS.z);
  heroStem.position.set(HERO_POS.x, swY - pressTravel, HERO_POS.z);
  const heroCapY = Y.cap + LIFT.switches * swHeroLift + 0.5 * swHeroLift - pressTravel;
  heroCap.position.set(HERO_POS.x, heroCapY, HERO_POS.z);
  legend.position.set(HERO_POS.x, heroCapY + 0.41, HERO_POS.z);
  // Spring compresses as the stem descends. Geometry y is absolute
  // (base0 + h); scale about the origin then translate so the base lands on
  // the lifted switch: Ty = lift + base0 * (1 - s).
  // Spring: the heroGroup offset already adds heroLift, so the local
  // translate must NOT add it again (that floated the spring in mid-air in v1).
  const springS = 1 - 0.4 * pressP;
  spring.scale.y = springS;
  spring.position.y = LIFT.switches * swHeroLift + (Y.sw + 0.08) * (1 - springS);
  // Contact leaves: the moving leaf snaps shut at the actuation point
  // (half-stroke), the contact glows, and the signal runs to the controller.
  const closeF = seg(pressP, 0.45, 0.55);
  movingLeafPivot.rotation.z = -(1 - closeF) * 0.28;
  movingLeafPivot.position.set(HERO_POS.x - 0.16, swY + 0.12, HERO_POS.z);
  fixedLeaf.position.set(HERO_POS.x + 0.16, swY + 0.28, HERO_POS.z);
  contactGlow.position.set(HERO_POS.x, swY + 0.32, HERO_POS.z + 0.12); // nudged toward the camera so the stem does not hide it
  contactGlow.material.opacity = 0.95 * closeF;
  // Internals read once the top housing has lifted (macro window).
  const internalsVisible = macroP > 0.01;
  heroStem.visible = spring.visible = fixedLeaf.visible = movingLeafPivot.visible = contactGlow.visible = internalsVisible;
  // Spacebar stabilizer wire rides with the switch layer.
  stab.position.y = Y.sw + 0.55 + LIFT.switches * liftAt(t, P.sep.switches, SPACE_STAG * P.stag.switches);

  // PCB internals only read once the board is open (leak guard, cf. touchscreen).
  chip.visible = usb.visible = ex.pcb > 0.25;
  traceCurves.forEach(tc => { tc.line.visible = ex.pcb > 0.05; });
  const sigP = eio(seg(t, P.signalIn[0], P.signalIn[1])) * (1 - seg(t, P.signalOut[0], P.signalOut[1]));
  traceMat.opacity = 0.25 + 0.6 * sigP;
  pulse.visible = sigP > 0.01 && ex.pcb > 0.05;
  if (pulse.visible) {
    const pt = heroTrace.getPoint(sigP);
    pulse.position.copy(pt);
    pulse.material.opacity = 0.95;
  }

  // Camera: orbit while separating, dive to the hero switch, pull back to close.
  const c = camAt(t);
  const az = c.az * D2R, el = c.el * D2R;
  camera.position.set(
    c.tgt[0] + c.d * Math.sin(az) * Math.cos(el),
    c.tgt[1] + c.d * Math.sin(el),
    c.tgt[2] + c.d * Math.cos(az) * Math.cos(el)
  );
  camera.lookAt(c.tgt[0], c.tgt[1], c.tgt[2]);
  camera.setViewOffset(W, H, c.off, 0, W, H);
  camera.updateProjectionMatrix();

  // Finger descends onto the hero keycap, holds, lifts.
  const fIn = eio(seg(t, P.fingerIn[0], P.fingerIn[1])), fOut = 1 - seg(t, P.fingerOut[0], P.fingerOut[1]);
  const fVis = fIn * fOut;
  finger.visible = fVis > 0.01;
  const capTopY = heroCapY + 0.40 + heroLift;
  if (finger.visible) {
    const tipY = lerp(capTopY + 4.5, capTopY + 0.02, fIn);
    const up = new THREE.Vector3(0, 1, 0).applyEuler(finger.rotation);
    finger.position.set(HERO_POS.x + up.x * 1.07, tipY + up.y * 1.07, HERO_POS.z + up.z * 1.07);
  }

  renderer.render(scene, camera);

  // 2D marks: vignette, labels, subtitles, title. The motion test has no text.
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = getVignette();
  ctx.fillRect(0, 0, W, H);
  const texts = [];
  if (!TEST) {
    for (const l of LABELS) { const r = drawLabel(l, t, ex); if (r) texts.push(r); }
    const sub = drawSubtitle(t); if (sub) texts.push(sub);
    const title = drawTitle(t); if (title) texts.push(title);
  }
  render._texts = texts;
}

function TEXTS(t) {
  if (TEST) return [];
  const out = [];
  for (const l of LABELS) {
    const [a, b] = l.win;
    if (t >= a && t <= b) out.push({ id: l.id, text: l.id + ' ' + l.name + ' — ' + l.spec, x0: 64, y0: l.macro ? 470 : 620 + l.slot * 128, x1: 444, y1: (l.macro ? 470 : 620 + l.slot * 128) + 96 });
  }
  for (const s of SUBS) if (t >= s.win[0] && t <= s.win[1]) out.push({ id: 'sub', text: s.text, x0: 80, y0: H * 0.875 - 46, x1: W - 80, y1: H * 0.875 + 50 });
  if (t >= 0.5 && t <= 8) out.push({ id: 'title', text: 'What happens inside a mechanical keyboard when you press a key?', x0: 100, y0: 380, x1: W - 100, y1: 560 });
  return out;
}

window.DUR = P.dur;
window.render = render;
window.renderAt = render; // POC ADAPTER: GitHub render-shard.js contract
window.DURATION = P.dur; // POC ADAPTER: 5 (TEST timeline)
window.TEXTS = TEXTS;
window.EV = [];

// First frame, then signal ready.
render(0);
window.READY = true;
