// Two spreads: page art + pop-up pieces (paper-pop-up grammar, new story)
import * as THREE from 'three';
import * as A from './art.js';
import * as K from './kancil-art.js';
import { cv, paperFill, INK, blob, sh, smoothOpen, GRAIN } from './paper.js';
import { mulberry, clamp, lerp, seg, back, ss, eio, TAU, spring } from './lib.js';
import { BW, BD, texOf } from './book.js';
import { cutMesh, thread, blobShadow } from './cutmesh.js';
import { OPEN, TURNS, CLOSE } from './story.js';

const PW = 2048, PH = Math.round(2048 * BD / BW);
const gx = xm => (xm / BW + .5) * PW, gz = zm => zm / BD * PH;

export const RISE = [OPEN[0] + 1.6, TURNS[0][1] - 0.9];
export const FOLD = [TURNS[0][0], CLOSE[0]];

function page(fn, seed) { const c = cv(PW, PH), x = c.getContext('2d'); fn(x); x.save(); x.globalAlpha = .7; x.fillStyle = x.createPattern(GRAIN, 'repeat'); x.fillRect(0, 0, PW, PH); x.restore(); return c; }
function grad(x, stops) { const g = x.createLinearGradient(0, 0, 0, PH); stops.forEach(([o, c]) => g.addColorStop(o, c)); x.fillStyle = g; x.fillRect(0, 0, PW, PH); }
function softClouds(x, seed, col = 'rgba(255,255,255,.55)', n = 7, y0 = .1, y1 = .55) {
  const R = mulberry(seed);
  for (let i = 0; i < n; i++) { const cx = R() * PW, cy = PH * (y0 + R() * (y1 - y0)), w = 180 + R() * 260; x.fillStyle = col; for (let k = 0; k < 5; k++) { x.beginPath(); x.ellipse(cx + (k - 2) * w * .22, cy - Math.sin(k / 4 * Math.PI) * w * .12, w * .2, w * .13, 0, 0, TAU); x.fill(); } }
}
function birds(x, seed, n = 5) {
  const R = mulberry(seed); x.strokeStyle = 'rgba(60,70,90,.55)'; x.lineWidth = 5; x.lineCap = 'round';
  for (let i = 0; i < n; i++) { const px = PW * (.2 + R() * .6), py = PH * (.15 + R() * .25), s = 14 + R() * 10; x.beginPath(); x.moveTo(px - s, py); x.quadraticCurveTo(px - s * .4, py - s * .6, px, py); x.quadraticCurveTo(px + s * .4, py - s * .6, px + s, py); x.stroke(); }
}
function dots(x, seed, n, cols, y0 = 0, y1 = PH, r0 = 5, r1 = 11) {
  const R = mulberry(seed);
  for (let i = 0; i < n; i++) { x.beginPath(); x.arc(R() * PW, y0 + R() * (y1 - y0), r0 + R() * (r1 - r0), 0, TAU); x.fillStyle = cols[(R() * cols.length) | 0]; x.fill(); }
}
function pathStroke(x, pts, w, col, edge) {
  x.lineCap = 'round'; x.lineJoin = 'round';
  if (edge) { x.beginPath(); smoothOpen(x, pts); x.lineWidth = w + 14; x.strokeStyle = edge; x.stroke(); }
  x.beginPath(); smoothOpen(x, pts); x.lineWidth = w; x.strokeStyle = col; x.stroke();
}
function stripes(x, col, n = 9, a = .1) { for (let i = 0; i < n; i++) { x.fillStyle = i % 2 ? `rgba(255,255,255,${a})` : `rgba(0,0,0,${a * .5})`; x.fillRect(0, PH * i / n, PW, PH / n); } }
function waveSquiggles(x, x0, x1, seed, n = 26, col = 'rgba(255,255,255,.35)') {
  const R = mulberry(seed); x.strokeStyle = col; x.lineWidth = 6; x.lineCap = 'round';
  for (let i = 0; i < n; i++) { const px = x0 + R() * (x1 - x0), py = R() * PH; x.beginPath(); x.moveTo(px, py); x.quadraticCurveTo(px + 30, py - 16, px + 60, py); x.stroke(); }
}

export function pages() {
  const P = {};
  // Spread 0 sky: meadow morning
  P.sky0 = page(x => { grad(x, [[0, '#7cc6ef'], [.7, '#c9ecf7'], [1, '#e8f7ee']]); softClouds(x, 3); birds(x, 4); }, 1);
  // Spread 0 ground: green meadow, path, river band at the right edge
  P.ground0 = page(x => {
    grad(x, [[0, '#86c763'], [1, '#9fd57a']]); stripes(x, '#fff', 10, .06);
    // river band at the right edge (x 0.16..0.22)
    x.fillStyle = '#5fb2e8'; x.fillRect(gx(.16), 0, gx(.22) - gx(.16), PH);
    waveSquiggles(x, gx(.165), gx(.215), 31, 30);
    x.fillStyle = '#f2e3c8'; x.fillRect(gx(.155), 0, 14, PH);   // sandy bank edge
    pathStroke(x, [[gx(-.2), gz(.09)], [gx(-.12), gz(.15)], [gx(-.02), gz(.17)], [gx(.06), gz(.22)], [gx(.12), gz(.28)]], 120, '#ecd49a', '#d6b877');
    dots(x, 5, 160, ['#ffffff', '#ffe066', '#ff9ec1'], 0, PH, 5, 10);
  }, 2);
  // Spread 1 sky: river blue, sun glow
  P.sky1 = page(x => {
    grad(x, [[0, '#4fb3ea'], [.8, '#bfe9fa'], [1, '#e6f8fb']]);
    const g = x.createRadialGradient(PW * .75, PH * .3, 0, PW * .75, PH * .3, 500); g.addColorStop(0, 'rgba(255,250,210,.9)'); g.addColorStop(1, 'rgba(255,250,210,0)'); x.fillStyle = g; x.fillRect(0, 0, PW, PH);
    x.beginPath(); x.arc(PW * .75, PH * .3, 90, 0, TAU); x.fillStyle = '#fff4c2'; x.fill();
    softClouds(x, 12, 'rgba(255,255,255,.7)', 6, .12, .5); birds(x, 13, 4);
  }, 5);
  // Spread 1 ground: left bank green, river band blue (x -0.11..0.11), right bank green
  P.ground1 = page(x => {
    grad(x, [[0, '#7cc06a'], [1, '#93cf7c']]); stripes(x, '#fff', 10, .05);
    x.fillStyle = '#4a9fd8'; x.fillRect(gx(-.11), 0, gx(.11) - gx(-.11), PH);
    const g2 = x.createLinearGradient(gx(-.11), 0, gx(.11), 0); g2.addColorStop(0, 'rgba(255,255,255,.25)'); g2.addColorStop(.5, 'rgba(255,255,255,0)'); g2.addColorStop(1, 'rgba(255,255,255,.25)'); x.fillStyle = g2; x.fillRect(gx(-.11), 0, gx(.11) - gx(-.11), PH);
    waveSquiggles(x, gx(-.105), gx(.105), 32, 40);
    // sandy edges of both banks
    x.fillStyle = '#f2e3c8'; x.fillRect(gx(-.115), 0, 12, PH); x.fillRect(gx(.105), 0, 12, PH);
    dots(x, 6, 90, ['#ffffff', '#ffe066'], 0, PH, 4, 8);
  }, 6);
  return P;
}

function popper(list, spread, parent, item, x, y, z, o = {}) {
  const g = new THREE.Group(); g.position.set(x, y, z);
  const m = cutMesh(item, o); if (o.flip) m.scale.x = -1; if (o.ry) m.rotation.y = o.ry;
  if (o.rz) { m.rotation.z = o.rz; m.userData.rz0 = o.rz; }
  g.add(m); parent.add(g);
  const rec = { g, m, spread, d: o.d ?? 0, dir: o.dir ?? (z > .15 ? -1 : 1), sway: o.sway || 0, ph: o.ph ?? x * 40, pop: o.pop !== false, upd: o.upd };
  list.push(rec); return rec;
}
function riseOf(r, t) {
  const t0 = RISE[r.spread] + r.d, tf = FOLD[r.spread] + (.3 - r.g.position.z) * .6;
  const up = r.pop ? back(seg(t, t0, t0 + .55), 1.7) : (t >= t0 ? 1 : 0);
  const dn = 1 - ss(seg(t, tf, tf + .4));
  return Math.min(up, dn);
}

export function buildSets(book) {
  const L = [];
  const S = book.stage, SKY = book.sky;
  const ex = {};

  // ===== Spread 0: Tepi Sungai (green meadow) =====
  const s0 = 0, dz = z => (.3 - z) * 1.2;
  popper(L, s0, S, A.hill(.24, .075, '#b5e39a', '#93cc78', 11, { bumps: 2 }), -.12, 0, .014, { d: dz(.014) });
  popper(L, s0, S, A.hill(.26, .085, '#a9dd8c', '#88c46c', 12, { bumps: 3 }), .06, 0, .016, { d: dz(.016) + .05 });
  popper(L, s0, S, A.hill(.2, .05, '#8fd06e', '#6fb553', 13, { bumps: 2, dots: ['#fff', '#ffe066'] }), -.16, 0, .045, { d: dz(.045) });
  popper(L, s0, S, A.lolliTree(.065, '#5cbf4a', '#3f9934', 21), -.03, 0, .058, { d: dz(.058), sway: .03 });
  popper(L, s0, S, A.lolliTree(.05, '#6fcc55', '#4ea93e', 22), .13, 0, .06, { d: dz(.06), sway: .03 });
  popper(L, s0, S, A.pine(.07, '#3f9f5a', '#2e7c45', 23), -.205, 0, .07, { d: dz(.07), sway: .02 });
  ex.bush = popper(L, s0, S, A.bush(.07, .03, '#4fae4c', '#3a8a3a', 31, '#e8413a'), -.16, 0, .10, { d: dz(.10) });
  popper(L, s0, S, A.sign(.042, 'Kebun Timun'), .10, 0, .12, { d: dz(.12) });
  popper(L, s0, S, A.fence(.06, .016), -.055, 0, .1, { d: dz(.1) });
  // croc eyes peeking in the river strip (right edge)
  ex.eyes = [];
  for (const [ez] of [[.08], [.15], [.22]]) {
    ex.eyes.push(popper(L, s0, S, K.crocEyes(.045), .188, 0, ez, { d: dz(ez), dir: 1, sway: .02 }));
  }
  // foreground flowers (kept small and to the sides: near-lens pop-ups fill the frame with blur)
  const R0 = mulberry(90);
  for (let i = 0; i < 5; i++) { const x = -.2 + i * .09 + (R0() - .5) * .02; popper(L, s0, S, A.flower(.012 + R0() * .005, ['#ff7aa8', '#ffd23f', '#ffffff', '#b58cff'][i % 4], i), x, 0, .24 + R0() * .03, { d: dz(.25), sway: .08 }); }
  popper(L, s0, S, A.bush(.06, .026, '#5cbb52', '#44953e', 32), .02, 0, .03, { d: dz(.03) });
  // clouds on strings (backdrop)
  ex.clouds = [];
  for (const [x, y, w, sd] of [[-.12, .205, .06, 1], [.13, .225, .05, 2], [-.01, .25, .04, 3]]) {
    const g = new THREE.Group(), it = A.cloud(w, sd); const m = cutMesh(it); g.add(m);
    const th = thread(.2); th.position.set(-w * .15, 0, -.0004); g.add(th); const th2 = thread(.2); th2.position.set(w * .2, 0, -.0004); g.add(th2);
    g.position.set(x, y, .03); SKY.add(g); ex.clouds.push({ g, y, ph: x * 30 });
  }

  // ===== Spread 1: Jembatan Buaya (the river crossing) =====
  const s1 = 1;
  popper(L, s1, S, A.hill(.16, .05, '#8fd06e', '#6fb553', 51, { bumps: 2 }), -.17, 0, .02, { d: dz(.02) });
  popper(L, s1, S, A.lolliTree(.055, '#5cbf4a', '#3f9934', 52), -.185, 0, .07, { d: dz(.07), sway: .03 });
  popper(L, s1, S, A.hill(.15, .045, '#a9dd8c', '#88c46c', 53, { bumps: 2 }), .17, 0, .02, { d: dz(.02) + .05 });
  // cucumber vines on the far (right) bank
  popper(L, s1, S, K.cucumberVine(.09, .07), .155, 0, .10, { d: dz(.10) });
  popper(L, s1, S, K.cucumberVine(.07, .055), .185, 0, .22, { d: dz(.22) });
  // (vertical wave strips removed: they read as blue banners hanging from the sky,
  //  not water — the painted river band + squiggles already say "river")
  ex.waves = [];
  for (let i = 0; i < 6; i++) { const x = -.19 + i * .045 + (R0() - .5) * .015; popper(L, s1, S, A.flower(.010 + R0() * .004, ['#ff7aa8', '#ffd23f', '#ffffff'][i % 3], 60 + i), x, 0, .22 + R0() * .02, { d: dz(.22), sway: .07 }); }

  return { L, ex };
}

export function updatePops(L, t) {
  for (const r of L) {
    const k = riseOf(r, t);
    r.g.visible = k > .002;
    if (!r.g.visible) continue;
    r.g.rotation.x = r.dir * (Math.PI / 2) * (1 - k);
    if (r.sway) r.m.rotation.z = Math.sin(t * 1.6 + r.ph) * r.sway * k + (r.m.userData.rz0 || 0);
    if (r.upd) r.upd(t, k);
  }
}
export { riseOf };
