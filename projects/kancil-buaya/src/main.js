// Main program for "Kancil dan Buaya" (Paper Pop-up Book): scene setup + timeline + render(t)
// Engine reused from the library demo (book/paper/cutmesh/post/lib); story, characters, spreads, camera are new.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import * as L from './lib.js';
import { clamp, lerp, seg, ss, eio, eo, back, TAU, mulberry, track, env } from './lib.js';
import * as A from './art.js';
import * as K from './kancil-art.js';
import { cv } from './paper.js';
import { makeBook, coverCanvases, texOf, BW, BD, PG } from './book.js';
import { pages, buildSets, updatePops, RISE, FOLD } from './sets.js';
import { makeKancil, makeCroc } from './actors.js';
import { cutMesh, particles, blobShadow } from './cutmesh.js';
import { makePost } from './post.js';
import { VO, BUB, DUR, OPEN, TURNS, CLOSE, HOPS, FINAL_HOP, CROC_X } from './story.js';
import * as HUD from './hud.js';

const W = 1920, H = 1080;
const renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
renderer.setSize(W, H); renderer.setPixelRatio(1);
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.getElementById('stage').appendChild(renderer.domElement);
const ov = document.getElementById('ov'), OX = ov.getContext('2d');

const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(30, W / H, .004, 30);
const post = makePost(renderer, scene, cam, W, H);

// ---------- Assets ----------
const fontList = ['500 40px Fredoka', '600 40px Fredoka', '700 40px Fredoka', '40px "Lilita One"', '40px "IM Fell English"', 'italic 40px "IM Fell English"'];
await Promise.all(fontList.map(f => document.fonts.load(f, 'AaKancilBuaya')));

// Room: procedural warm wall backdrop + RoomEnvironment for reflections (no HDRI file available locally)
{
  const c = cv(1024, 512), x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#8a7a66'); g.addColorStop(.55, '#6b5a48'); g.addColorStop(1, '#453a2e');
  x.fillStyle = g; x.fillRect(0, 0, 1024, 512);
  const glow = x.createRadialGradient(300, 140, 0, 300, 140, 420); glow.addColorStop(0, 'rgba(255,238,200,.34)'); glow.addColorStop(1, 'rgba(255,238,200,0)');
  x.fillStyle = glow; x.fillRect(0, 0, 1024, 512);
  const bg = new THREE.CanvasTexture(c); bg.colorSpace = THREE.SRGBColorSpace;
  scene.background = bg;
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
}

// Walnut desk (procedural wood)
function woodTexture() {
  const c = cv(1024, 512), x = c.getContext('2d'), R = mulberry(11);
  x.fillStyle = '#a97c50'; x.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 90; i++) {
    const y = R() * 512, w = 2 + R() * 7;
    x.strokeStyle = `rgba(${90 + R() * 60 | 0},${55 + R() * 35 | 0},${25 + R() * 20 | 0},${.12 + R() * .25})`;
    x.lineWidth = w; x.beginPath(); x.moveTo(0, y);
    for (let px = 0; px <= 1024; px += 64) x.lineTo(px, y + Math.sin(px * .01 + i) * 6 + (R() - .5) * 4);
    x.stroke();
  }
  x.fillStyle = 'rgba(60,35,15,.35)';
  for (let i = 0; i < 5; i++) { const y = R() * 512; x.fillRect(0, y, 1024, 2); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.2, 1.4); t.anisotropy = 12; return t;
}
const desk = new THREE.Mesh(new THREE.BoxGeometry(2.6, .04, 1.7), new THREE.MeshStandardMaterial({ map: woodTexture(), roughness: .75, color: '#c9a88a', envMapIntensity: .6 }));
desk.position.set(0, -.02, .25); desk.receiveShadow = true; scene.add(desk);

// Desk lamp (procedural): base + two arms + shade + warm bulb
const lampHead = new THREE.Vector3(-.28, .375, .44);
{
  const g = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: '#2e4a3a', roughness: .4, metalness: .6 });
  const base = new THREE.Mesh(new THREE.CylinderGeometry(.035, .045, .012, 24), metal); base.position.set(-.38, .006, .55);
  const arm1 = new THREE.Mesh(new THREE.CylinderGeometry(.006, .006, .3, 10), metal);
  arm1.position.set(-.36, .15, .53); arm1.rotation.set(.5, 0, .35);
  const arm2 = new THREE.Mesh(new THREE.CylinderGeometry(.005, .005, .28, 10), metal);
  arm2.position.set(-.31, .32, .48); arm2.rotation.set(.9, 0, -.3);
  const shade = new THREE.Mesh(new THREE.ConeGeometry(.055, .09, 24, 1, true), new THREE.MeshStandardMaterial({ color: '#2e4a3a', roughness: .4, metalness: .5, side: THREE.DoubleSide }));
  shade.position.copy(lampHead); shade.rotation.set(.5, 0, .3);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(.018, 16, 12), new THREE.MeshStandardMaterial({ color: '#fff2cf', emissive: '#ffd9a0', emissiveIntensity: 6 }));
  bulb.position.copy(lampHead).add(new THREE.Vector3(0, -.02, 0));
  g.add(base, arm1, arm2, shade, bulb); g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  scene.add(g);
}
// Terracotta mug
{
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ color: '#b8542e', roughness: .5 });
  const cup = new THREE.Mesh(new THREE.CylinderGeometry(.032, .028, .085, 24), m); cup.position.y = .0425;
  const handle = new THREE.Mesh(new THREE.TorusGeometry(.02, .006, 10, 20, Math.PI), m); handle.position.set(.033, .045, 0); handle.rotation.z = -Math.PI / 2;
  g.add(cup, handle); g.position.set(.40, 0, .42); g.traverse(o => { if (o.isMesh) { o.castShadow = o.receiveShadow = true; } });
  scene.add(g);
}
// Pencil (procedural, as in the demo)
{
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(.0038, .0038, .15, 6), new THREE.MeshStandardMaterial({ color: '#f2b632', roughness: .5 }));
  const wood = new THREE.Mesh(new THREE.CylinderGeometry(.0038, .0008, .018, 6), new THREE.MeshStandardMaterial({ color: '#e8c79a', roughness: .8 }));
  const lead = new THREE.Mesh(new THREE.CylinderGeometry(.0008, .0001, .004, 6), new THREE.MeshStandardMaterial({ color: '#333', roughness: .4 }));
  const ferr = new THREE.Mesh(new THREE.CylinderGeometry(.004, .004, .012, 12), new THREE.MeshStandardMaterial({ color: '#c9c2b0', metalness: 1, roughness: .3 }));
  const eras = new THREE.Mesh(new THREE.CylinderGeometry(.0039, .0039, .01, 12), new THREE.MeshStandardMaterial({ color: '#e88a8a', roughness: .9 }));
  wood.position.y = .084; lead.position.y = .095; ferr.position.y = -.081; eras.position.y = -.092;
  g.add(body, wood, lead, ferr, eras); g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; });
  g.rotation.set(0, .5, Math.PI / 2); g.position.set(-.08, .0038, .5); scene.add(g);
}

// ---------- Book ----------
const cover = coverCanvases((x, px, py, w, h) => { const c = cv(K.KAN_W, K.KAN_H); K.drawKancil(c.getContext('2d'), { eyes: 'happy', mouth: 'smile' }); x.drawImage(c, px, py, w, h); });
const book = makeBook(cover);
scene.add(book.root);
const P = pages(), PT = {}; for (const k in P) PT[k] = texOf(P[k]);
const SPREAD = [{ sky: PT.sky0, ground: PT.ground0 }, { sky: PT.sky1, ground: PT.ground1, skyLeaf: PT.sky1 }];
const { L: POPS, ex: EX } = buildSets(book);

// ---------- Characters ----------
const kancil = makeKancil(.042); book.stage.add(kancil.root); book.stage.add(kancil.shadow);
const crocs = CROC_X.map(cx => { const c = makeCroc(.045); book.stage.add(c.root); book.stage.add(c.shadow); return { ...c, x: cx }; });

// ---------- Lights ----------
const spot = new THREE.SpotLight('#fff0dc', 0, 3, .75, .55, 2); spot.position.copy(lampHead); spot.target.position.set(.02, 0, .2);
spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -.00006; spot.shadow.normalBias = .0004; spot.shadow.radius = 5; spot.shadow.camera.near = .05; spot.shadow.camera.far = 2;
scene.add(spot, spot.target);
const bulb = new THREE.PointLight('#ffcf94', 0, .6, 2); bulb.position.copy(lampHead).add(new THREE.Vector3(0, -.02, 0)); scene.add(bulb);
const sun = new THREE.DirectionalLight('#fff3e0', 0); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.00008; sun.shadow.normalBias = .0003; sun.shadow.radius = 4;
Object.assign(sun.shadow.camera, { left: -.3, right: .3, top: .3, bottom: -.3, near: .1, far: 3 }); sun.target.position.set(0, .05, .12); scene.add(sun, sun.target);
const hemi = new THREE.HemisphereLight('#cfe6ff', '#caa27a', 0); scene.add(hemi);

// ---------- Particles ----------
function spriteTex(fn, n = 64) { const c = cv(n, n), x = c.getContext('2d'); fn(x, n); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const glowTex = spriteTex((x, n) => { const g = x.createRadialGradient(n / 2, n / 2, 0, n / 2, n / 2, n / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.3, 'rgba(255,255,255,.5)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); });
const starTex = spriteTex((x, n) => { x.translate(n / 2, n / 2); x.fillStyle = '#fff'; x.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU, r = i % 2 ? n * .1 : n * .48; x.lineTo(Math.cos(a) * r, Math.sin(a) * r); } x.closePath(); x.fill(); }, 128);
const puffTex = spriteTex((x, n) => { for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, g = x.createRadialGradient(n / 2 + Math.cos(a) * n * .15, n / 2 + Math.sin(a) * n * .15, 0, n / 2 + Math.cos(a) * n * .15, n / 2 + Math.sin(a) * n * .15, n * .3); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, n, n); } }, 128);
const quad = new THREE.PlaneGeometry(1, 1);
const addMat = (map, col) => new THREE.MeshBasicMaterial({ map, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, toneMapped: true });
const camQ = new THREE.Quaternion();
function billboard(fn) { return (i, t) => { const p = fn(i, t); if (p) { const e = new THREE.Euler().setFromQuaternion(camQ); p.rx = e.x; p.ry = e.y; p.rz = e.z + (p.spin || 0); } return p; }; }
const PS = [];
PS.push(particles(quad, addMat(glowTex, new THREE.Color(1.2, 1.0, .75)), 90, billboard((i, t) => {
  const on = Math.max(seg(t, 0, 2) * (1 - seg(t, CLOSE[0], CLOSE[1])), seg(t, CLOSE[1], CLOSE[1] + 1)); if (on <= 0) return null;
  const R = mulberry(i * 7 + 1), u = R(), v = R(), w = R(), sp = .004 + R() * .006;
  const x = lerp(-.34, .1, u) + Math.sin(t * .3 + i) * .02, y = .02 + ((v * .38 + t * sp) % .38), z = lerp(.1, .6, w) + Math.cos(t * .23 + i) * .02;
  return { x, y, z, s: (.0016 + R() * .0022) * on * (.5 + .5 * Math.sin(t * 1.3 + i * 2)) };
})));
const sparkle = particles(quad, addMat(starTex, new THREE.Color(2.4, 1.9, .9)), 120, billboard((i, t) => {
  const R = mulberry(i * 13 + 5), t0 = OPEN[0] + .5 + R() * 2.6, life = 1.2 + R() * 1.2, k = (t - t0) / life; if (k < 0 || k > 1) return null;
  const x = lerp(-.2, .2, R()), z = lerp(.02, .28, R());
  return { x: x + Math.sin(k * 6 + i) * .01, y: k * (.08 + R() * .1), z, s: .006 * Math.sin(k * Math.PI) * (.5 + R()), spin: t * 2 + i };
}));
book.stage.add(sparkle); PS.push(sparkle);
// Paper puffs on every hop landing + the hop out + the far-bank landing
const PUFFS = [
  [8.6, -.15, 0, .18, .5],
  ...HOPS.map(h => [h[2], h[4], 0, .17, .55]),
  [FINAL_HOP[1], FINAL_HOP[3], 0, .17, .7],
];
const puffs = particles(quad, new THREE.MeshBasicMaterial({ map: puffTex, transparent: true, depthWrite: false, color: '#fffaf0' }), PUFFS.length * 7, billboard((i, t) => {
  const P0 = PUFFS[(i / 7) | 0], j = i % 7, k = (t - P0[0]) / .55; if (k < 0 || k > 1) return null;
  const a = j / 7 * TAU, r = .012 * P0[4] * eo(k);
  return { x: P0[1] + Math.cos(a) * r, y: P0[2] + .004 * P0[4] + Math.abs(Math.sin(a)) * r * .6, z: P0[3] + Math.sin(a) * r * .3, s: .012 * P0[4] * (.6 + k) * (1 - k * k) };
}));
book.stage.add(puffs); PS.push(puffs);

// ---------- Kancil's choreography ----------
function walk(t, t0, t1, a, b) {
  const k = seg(t, t0, t1), kk = k;
  const x = lerp(a[0], b[0], kk), z = lerp(a[1], b[1], kk), dist = Math.hypot(b[0] - a[0], b[1] - a[1]) * kk;
  return { x, z, ph: dist / .018 * TAU, moving: t > t0 && t < t1 };
}
function arc(t, t0, t1, a, b, h) { const k = seg(t, t0, t1); return { x: lerp(a[0], b[0], k), y: lerp(a[1], b[1], k) + 4 * h * k * (1 - k), z: lerp(a[2], b[2], k) }; }
const blinkAt = t => { const p = t % 3.7; return p < .12 ? Math.sin(p / .12 * Math.PI) : 0; };

function kancilState(t) {
  const S = { vis: true, x: 0, y: 0, z: .18, face: 1, sy: 1, sx: 1, pose: { armL: .25, armR: .25, mouth: 'smile', blink: blinkAt(t) }, gy: 0, scale: 1 };
  const P = S.pose, bob = (amp = .0006) => { S.y += Math.abs(Math.sin(t * 2.2)) * amp; };
  const land = (t0, d = .18, amt = .25) => { const k = seg(t, t0, t0 + d); if (k > 0 && k < 1) { const s = Math.sin(k * Math.PI) * amt; S.sy *= 1 - s; S.sx *= 1 + s * .7; } };
  const walking = w => { if (w.moving) { P.walk = w.ph; P.stride = 1; S.y += Math.abs(Math.sin(w.ph)) * .0012; P.earWig = Math.sin(w.ph * .5) * .12; P.tailWag = t * 2; } };
  if (t < 7.6) { S.vis = false; return S; }
  if (t < TURNS[0][0]) {
    // hops out from behind the home bush
    if (t < 8.6) {
      const a = arc(t, 7.6, 8.6, [-.16, .004, .10], [-.15, 0, .18], .03); S.x = a.x; S.y = a.y; S.z = a.z;
      S.scale = lerp(.55, 1, eo(seg(t, 7.6, 7.9))); P.eyes = 'happy'; P.mouth = 'open'; P.earWig = .2;
      return S;
    }
    S.x = -.15; S.z = .18; land(8.6);
    if (t < 13.5) { const w = walk(t, 8.8, 13.2, [-.15, .18], [.10, .18]); S.x = w.x; S.z = w.z; walking(w); if (!w.moving) bob(); }
    else if (t < 19) { S.x = .10; S.z = .18; P.look = [.9, .1]; P.eyes = 'open'; P.earWig = Math.sin(t * 3) * .08; bob(.0003); }
    else if (t < 22.5) { // the idea! two excited hops
      S.x = .10; S.z = .18; P.mouth = 'open'; P.eyes = 'happy'; P.earWig = .25;
      for (const h0 of [19.4, 20.4]) { const k = seg(t, h0, h0 + .4); if (k > 0 && k < 1) S.y += 4 * .009 * k * (1 - k); land(h0 + .4, .15, .15); }
      P.look = [.9, -.2];
    }
    else { S.x = .10; S.z = .18; P.mouth = 'grin'; P.eyes = 'happy'; }
    S.scale = 1 - ss(seg(t, TURNS[0][0] - .3, TURNS[0][0]));
    return S;
  }
  if (t < TURNS[0][1]) { S.vis = false; return S; }
  // ---- Spread 2: the crossing ----
  if (t < CLOSE[0]) {
    S.scale = eo(seg(t, TURNS[0][1], TURNS[0][1] + .4)) * (1 - ss(seg(t, CLOSE[0] - .3, CLOSE[0])));
    if (t < 29) { const w = walk(t, 27.2, 28.8, [-.16, .17], [-.15, .17]); S.x = w.x; S.z = .17; walking(w); if (!w.moving) bob(); }
    else if (t < 33) { S.x = -.15; S.z = .17; P.look = [.9, 0]; P.mouth = 'smile'; bob(); }
    else if (t < 45.1) {
      // counting hops across the crocodile backs: feet on the backs (y .010),
      // Kancil one card-thickness in front of the crocs (z .175 vs .17) so the
      // later-drawn croc cards cannot paint over him (LEQUAL depth test)
      let done = false;
      for (let i = 0; i < HOPS.length; i++) {
        const [nt, t0, t1, ax, bx] = HOPS[i];
        if (t >= t0 && t < t1) {
          const a = arc(t, t0, t1, [ax, .010, .175], [bx, .010, .175], .02); S.x = a.x; S.y = a.y; S.z = a.z;
          P.mouth = 'open'; P.eyes = 'happy'; P.earWig = -.15; P.stride = 0; done = true; break;
        }
        if (t >= t1) { S.x = bx; S.y = .010; S.z = .175; land(t1, .15, .18); }
      }
      if (!done && t < HOPS[0][1]) { S.x = -.15; S.z = .17; }
      if (t >= HOPS[5][2]) { S.x = CROC_X[5]; S.y = .010; S.z = .175; }
    }
    else if (t < FINAL_HOP[1]) { // final hop to the far bank
      const a = arc(t, FINAL_HOP[0], FINAL_HOP[1], [FINAL_HOP[2], .010, .175], [FINAL_HOP[3], 0, .17], .025);
      S.x = a.x; S.y = a.y; S.z = a.z; P.mouth = 'open'; P.eyes = 'happy'; P.earWig = -.15;
    }
    else if (t < 49.3) { S.x = .15; S.z = .17; land(FINAL_HOP[1], .2, .25); P.look = [.9, -.1]; P.mouth = 'smile'; bob(); }
    else if (t < 50.5) { // bite! head dips to the cucumber
      S.x = .15; S.z = .17; P.mouth = 'open'; P.eyes = 'happy'; P.lean = .06 * Math.sin(seg(t, 49.3, 49.7) * Math.PI);
    }
    else { // turns to the crocs, waves with ears + head bobs
      S.x = .15; S.z = .17; P.mouth = t > 51.2 && t < 54.2 ? 'grin' : 'smile'; P.eyes = 'happy';
      S.face = Math.cos(seg(t, 50.5, 50.9) * Math.PI); // 1 -> -1 (turn around)
      P.earWig = Math.sin(t * 9) * .2; P.look = [-.4, -.2];
      const k = seg(t, 52.0, 52.4); if (k > 0 && k < 1) S.y += 4 * .006 * k * (1 - k);
    }
    return S;
  }
  S.vis = false; return S;
}

// ---------- Crocodile states ----------
// rise: back-to-front after the turn; dip when Kancil lands; hero snaps at 51.2; all sink from 52.5
function crocK(i, t) {
  const rise = back(seg(t, RISE[1] + i * .12, RISE[1] + i * .12 + .55), 1.7);
  const sink = 1 - ss(seg(t, 52.5 + i * .15, 53.1 + i * .15));
  return Math.min(rise, sink);
}
function crocDip(i, t) {
  let d = 0;
  for (const [nt, t0, t1, ax, bx] of HOPS) if (Math.abs(bx - CROC_X[i]) < .001) d += Math.sin(seg(t, t1, t1 + .3) * Math.PI) * .0025;
  return d;
}

// ---------- Camera ----------
const SH = [
  [
    [0.0, .55, .25, 1.15, -.05, .10, .20, 34, 3.0],
    [4.5, .34, .30, .98, -.04, .08, .18, 32, 3.0],
    [7.0, .12, .30, .80, 0, .03, .15, 30, 3.0],
    [8.0, -.12, .10, .50, -.12, .04, .15, 30, 2.4],
    [11.0, -.06, .07, .42, -.04, .03, .17, 30, 2.3],
    [14.0, .0, .06, .40, .03, .03, .17, 30, 2.3],
    [18.0, .04, .055, .38, .06, .03, .17, 30, 2.3],
    [22.0, .06, .06, .40, .08, .03, .17, 30, 2.3],
    [24.0, .02, .10, .52, 0, .07, .12, 30, 2.0],
    [26.8, -.08, .07, .42, -.08, .04, .14, 30, 2.2],
  ],
  [
    [26.8, -.08, .07, .42, -.08, .04, .14, 30, 2.2],
    [30.0, -.10, .06, .40, -.09, .03, .16, 30, 2.3],
    [33.0, -.09, .055, .38, -.09, .025, .17, 30, 2.0],
    [37.0, -.04, .055, .38, -.04, .025, .17, 30, 2.0],
    [41.0, .02, .055, .38, .02, .025, .17, 30, 2.0],
    [44.5, .07, .055, .38, .09, .025, .17, 30, 2.0],
    [47.0, .10, .06, .40, .12, .03, .16, 30, 2.3],
    [50.0, .08, .06, .40, .10, .03, .16, 30, 2.3],
    [53.0, .10, .07, .42, .12, .03, .16, 30, 2.4],
    [55.5, .05, .12, .55, .02, .06, .15, 30, 2.2],
  ],
  [
    [55.5, .05, .12, .55, .02, .06, .15, 30, 2.2],
    [58.0, .25, .20, .85, .0, .05, .2, 32, 3.0],
    [60.0, .30, .25, .95, .0, .05, .2, 32, 3.0],
  ],
];
const SHOTS = SH.map(keys => ({ t0: keys[0][0], t1: keys[keys.length - 1][0], f: track(keys.map(k => [k[0], [...k.slice(1, 9), k[9] || 0]])) }));
function camAt(t) {
  let s = SHOTS[0]; for (const S of SHOTS) if (t >= S.t0) s = S;
  const v = s.f(t);
  return { pos: new THREE.Vector3(v[0], v[1], v[2]), tgt: new THREE.Vector3(v[3], v[4], v[5]), fov: v[6], aper: v[7], focus: v[8] };
}

// ---------- Lighting timeline ----------
function lightsAt(t) {
  const inStory = seg(t, OPEN[0] + .4, OPEN[1] + 1.5) * (1 - seg(t, CLOSE[0], CLOSE[1] + .5));
  const real = 1 - inStory;
  return { sunI: inStory * 2.2, lampI: real * 1.0 + inStory * .9, hemiI: .12 + inStory * .35, envI: .42 * real + inStory * .22, exposure: 1 };
}

// ---------- Sound-effect events (for the mix) ----------
const EV = [];
EV.push({ t: OPEN[0], type: 'page', d: 2 }, { t: OPEN[1] - .2, type: 'pop' });
for (const r of POPS) { const t0 = RISE[r.spread] + r.d; EV.push({ t: t0 + .1, type: 'pop', s: r.spread }); }
EV.push({ t: TURNS[0][0] + .45, type: 'pageflip', d: 2.3 });
for (let i = 0; i < 6; i++) EV.push({ t: RISE[1] + i * .12 + .15, type: 'droplet' });
for (const [nt] of HOPS) EV.push({ t: nt, type: 'bell' }, { t: nt - .1, type: 'whoosh' });
EV.push({ t: 49.3, type: 'pop' }, { t: 51.2, type: 'pop' }, { t: 51.2, type: 'bell' });
EV.push({ t: CLOSE[0], type: 'page', d: 2 });
for (const e of HUD.blipTimes()) EV.push(e);
EV.sort((a, b) => a.t - b.t);
window.EV = EV; window.DUR = DUR;

// ---------- Render ----------
let Tnow = 0;
const tmpV = new THREE.Vector3();
function toScreen(v) { const p = v.clone().project(cam); if (p.z > 1) return null; return [(p.x * .5 + .5) * W, (-p.y * .5 + .5) * H]; }

function render(t) {
  Tnow = t;
  // book open / close
  const op = eio(seg(t, OPEN[0], OPEN[1])) * (1 - eio(seg(t, CLOSE[0], CLOSE[1])));
  const wob = t > OPEN[0] - .8 && t < OPEN[0] ? Math.sin(t * 60) * .004 * seg(t, OPEN[0] - .8, OPEN[0]) : 0;
  book.setOpen(Math.PI / 2 * op + wob + Math.sin(seg(t, OPEN[1] - .2, OPEN[1] + .5) * Math.PI) * -.03);
  let spread = 0; if (t >= TURNS[0][0] + .45) spread = 1;
  let turning = -1; if (t >= TURNS[0][0] + .45 && t < TURNS[0][1] - .3) turning = 0;
  book.groundMat.map = SPREAD[spread].ground; book.groundMat.needsUpdate = true;
  const skyIdx = turning >= 0 ? turning : spread; book.backMat.map = SPREAD[skyIdx].sky; book.backMat.needsUpdate = true;
  if (turning >= 0) {
    const a = TURNS[0][0] + .45, b = TURNS[0][1] - .3;
    book.leafFront.material.map = SPREAD[0].ground; book.leafBack.material.map = SPREAD[1].skyLeaf || SPREAD[1].sky;
    book.leafFront.material.emissiveMap = book.leafFront.material.map; book.leafBack.material.emissiveMap = book.leafBack.material.map;
    book.leafFront.material.needsUpdate = book.leafBack.material.needsUpdate = true;
    book.setLeaf(eio(seg(t, a, b)));
  } else book.setLeaf(0);
  updatePops(POPS, t);
  // croc eyes bob in spread 0
  for (const r of EX.eyes) { const k = r.g.visible ? 1 : 0; r.g.position.y = Math.sin(t * 2 + r.ph) * .0012 * k; }
  // clouds sway + fold with spread 0
  const s0vis = t > RISE[0] && t < FOLD[0] + 1;
  for (const c of EX.clouds) { c.g.visible = s0vis && t > 14; c.g.position.y = c.y + (1 - L.spring(t - 15.6 - c.ph * .01, 4, .4)) * .16 + Math.sin(t * .8 + c.ph) * .002; c.g.position.y += ss(seg(t, FOLD[0], FOLD[0] + .5)) * .2; c.g.rotation.z = Math.sin(t * .9 + c.ph) * .02; }
  // river wave strips slide
  EX.waves.forEach((r, k) => { r.g.position.z = .15 + Math.sin(t * 1.7 + k * 1.3) * .006; });

  // Crocs
  for (let i = 0; i < crocs.length; i++) {
    const c = crocs[i], k = crocK(i, t);
    c.root.visible = c.shadow.visible = k > .002 && t > TURNS[0][1] - .5;
    if (!c.root.visible) continue;
    const dip = crocDip(i, t);
    c.root.position.set(c.x, -dip, .17);
    c.root.rotation.x = -(Math.PI / 2) * (1 - k);
    c.root.scale.set(1, 1 - dip * 30, 1);
    c.shadow.position.set(c.x, .0004, .17); c.shadow.scale.setScalar(clamp(1 - dip * 40, .7, 1));
    // hero croc snaps at 51.2
    if (i === 5) c.setJaw(t > 51.2 && t < 51.45);
  }

  // Kancil
  const ks = kancilState(t);
  kancil.root.visible = kancil.shadow.visible = ks.vis;
  if (ks.vis) {
    kancil.pose(ks.pose);
    kancil.root.position.set(ks.x, ks.y, ks.z);
    kancil.body.scale.set(ks.sx * ks.face * ks.scale, ks.sy * ks.scale, ks.scale);
    kancil.root.rotation.z = 0;
    kancil.shadow.position.set(ks.x, .0004, ks.z);
    kancil.shadow.scale.setScalar(ks.scale * clamp(1 - ks.y * 12, .3, 1));
  }

  // lights
  const Lt = lightsAt(t);
  sun.intensity = Lt.sunI; sun.position.set(-.35, .55, .75);
  spot.intensity = Lt.lampI * 2.2; bulb.intensity = Lt.lampI * .35; hemi.intensity = Lt.hemiI;
  scene.environmentIntensity = Lt.envI; scene.backgroundIntensity = .6 + Lt.envI * .4;
  renderer.toneMappingExposure = Lt.exposure;
  // camera
  const C = camAt(t);
  cam.position.copy(C.pos); cam.fov = C.fov; cam.lookAt(C.tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  camQ.copy(cam.quaternion);
  post.dof.focus = C.focus > .001 ? C.focus : C.pos.distanceTo(C.tgt); post.dof.aper = C.aper; post.dof.maxCoc = 14;
  post.vig.uniforms.fade.value = 1;
  post.vig.uniforms.warm.value = .12;
  post.bloom.strength = .22 + seg(t, OPEN[0], OPEN[0] + 1) * (1 - seg(t, OPEN[1] + .5, OPEN[1] + 2)) * .15;
  for (const p of PS) p.userData.update(t);
  scene.updateMatrixWorld(true);
  post.composer.render();
  // 2D overlay
  OX.clearRect(0, 0, W, H);
  const an = {};
  if (ks.vis) an.kancil = toScreen(kancil.head(tmpV));
  HUD.drawChapter(OX, t);
  const numList = HOPS.map(([nt], i) => ({ t0: nt, text: String(i + 1), p: an.kancil }));
  HUD.drawNumbers(OX, t, numList);
  HUD.drawAction(OX, t, [{ t0: 49.3, text: 'Krek!', p: an.kancil, col: ['#fff35a', '#ff9a2e'] }]);
  const heroTop = toScreen(new THREE.Vector3(CROC_X[5], .03, .17));
  HUD.drawBang(OX, t, 51.2, heroTop);
  HUD.drawBubbles(OX, t, an);
  HUD.drawEnd(OX, t);
  if (t < 1.4 || t > DUR - 1.0) { OX.fillStyle = `rgba(0,0,0,${1 - seg(t, 0, 1.4) * (1 - seg(t, DUR - 1.0, DUR))})`; OX.fillRect(0, 0, W, H); }
}
window.render = render;
window.renderAt = render;   // POC ADAPTER: shard contract
window.DURATION = DUR;
window.DBG = { kancil, crocs, book, cam };
window.render(0);
window.READY = true;
