// The Weight You Carry Is Training You — film 44 (SERIES 2, batch 1, 14 Dec 2026)
// A hiker with a heavy backpack walking a dawn ridge, cold lavender sky,
// layered mountain silhouettes, sun rising as the climb goes on.
// HOOK RULE (series 2): scene COMPLETE at t=0 — hiker already mid-step on
// the ridge, pack already on the back. No fade-in from empty.
// Palette: cold lavender + dawn peach + deep indigo silhouettes.
// Notes/mono/end-card/subtitles: PALE ink over dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.155, 'That heavy backpack on your shoulders right now? It is not punishment. It is training.'],
  ['v02', 7.0, 4.283, 'Every hard season you have carried made your legs stronger than you even know.'],
  ['v03', 13.0, 4.765, 'You keep asking why life feels so heavy, why the load will not lighten for you.'],
  ['v04', 19.5, 5.141, 'Maybe the weight is the workout. Maybe this climb is quietly building the climber.'],
  ['v05', 26.5, 4.629, 'One day you will set this load down and feel how light and strong you have become.'],
  ['v06', 33.0, 4.646, 'And the mountain that once nearly crushed you will look like a simple warm-up hill.'],
  ['v07', 39.5, 5.0, 'So keep walking, step by step. Every step under this weight is strength you keep.'],
  ['v08', 52.0, 1.677, 'The weight you carry is training you.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 },
  { t: 3.0, type: 'step' },
  { t: 8.0, type: 'pencil' },
  { t: 11.0, type: 'step' },
  { t: 15.0, type: 'pencil' },
  { t: 19.0, type: 'step' },
  { t: 23.0, type: 'pencil' },
  { t: 27.0, type: 'step' },
  { t: 31.0, type: 'pencil' },
  { t: 35.0, type: 'step' },
  { t: 40.0, type: 'pencil' },
  { t: 44.0, type: 'birds' },
  { t: 47.0, type: 'step' },
  { t: 58.5, type: 'page' },
];

const PAL = {
  skyTop: '#6a5f9e', skyMid: '#9a86bd', skyLow: '#e8c9a8',
  sun: '#f7c873', sunGlow: '#f2b64a',
  farMtn: '#7a6ea6', midMtn: '#55497e', nearMtn: '#3a3160',
  ridge: '#2c2450', ridgeHi: '#443a72', path: '#8a7ab8',
  pine: '#241c44',
  hiker: '#1c1638', pack: '#b34a3a', packDark: '#8a3628', packHi: '#d96a52',
  skin: '#c99a6a', hat: '#e8b64a', boot: '#14102a',
  cairn: '#6a5f8e', cairnHi: '#8a7eb0',
  flagA: '#4a7ab8', flagB: '#e8e2d4', flagC: '#b34a3a', flagD: '#5da34a', flagE: '#e8b64a',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#f2ead8', halo: '#14102a',
};

const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));

const STARS = [], BIRDS = [];
function build() {
  withSeed(44, () => {
    for (let i = 0; i < 26; i++) STARS.push({ x: rnd(30, 1050), y: rnd(40, 520), r: rnd(1.4, 3) });
    for (let i = 0; i < 5; i++) BIRDS.push({ x: rnd(80, 900), y: rnd(240, 520), sp: rnd(14, 26), ph: rnd(0, 6.28), s: rnd(.8, 1.3) });
  });
  window.PL_COUNTS = { far: 8, mid: 6, main: 30, fg: 1, birds: 5, notes: 4, mono: 1, totalObjects: 55 };
}
// hiker walks slowly up-ridge (left -> right, rising) through the film
function hikerPos(t) {
  const g = eio(seg(t, 0, 54));
  return { x: lerp(400, 620, g), y: lerp(1218, 1136, g) };
}

// ---------- cold lavender dawn sky + rising sun + fading stars ----------
function drawSky(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1180);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(.55, rgba(PAL.skyMid, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1180);
  const dawn = ss(seg(t, 20, 54));
  for (const s of STARS) {
    const tw = 0.5 + 0.35 * Math.sin(t * 1.2 + s.x);
    ctx.globalAlpha = Math.max(0, (1 - dawn) * tw);
    ctx.fillStyle = '#f2ead8';
    ctx.beginPath(); ctx.arc(s.x - cx * .25, s.y + cy * .25, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // sun rising right of centre
  const SX = 868 - cx * .25, SY = lerp(985, 688, dawn) + cy * .25;
  const gg = ctx.createRadialGradient(SX, SY, 10, SX, SY, 380);
  gg.addColorStop(0, `rgba(242,182,74,${0.35 + 0.4 * dawn})`);
  gg.addColorStop(1, 'rgba(242,182,74,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(SX, SY, 380, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sun, .97);
  ctx.beginPath(); ctx.arc(SX, SY, 64, 0, 7); ctx.fill();
  // thin dawn cloud bands
  ctx.fillStyle = 'rgba(232,201,168,0.32)';
  for (const [x, y, w] of [[260, 700, 420], [700, 640, 520], [420, 800, 460], [860, 760, 380]]) {
    ctx.beginPath(); ctx.ellipse(x - cx * .25, y + cy * .25, w / 2, 11, 0, 0, 7); ctx.fill();
  }
}
// ---------- layered mountain silhouettes ----------
function mtnLayer(baseY, peaks, col, cx, cy, par) {
  ctx.fillStyle = rgba(col, .97);
  ctx.beginPath();
  ctx.moveTo(-40, 1920);
  ctx.lineTo(-40, baseY + cy * par);
  for (const [x, y] of peaks) ctx.lineTo(x - cx * par, y + cy * par);
  ctx.lineTo(1120, baseY + cy * par);
  ctx.lineTo(1120, 1920);
  ctx.closePath(); ctx.fill();
}
function drawMountains(t, cx, cy) {
  mtnLayer(1080, [[60, 880], [240, 700], [400, 860], [580, 660], [760, 850], [930, 720], [1080, 880]], PAL.farMtn, cx, cy, .25);
  // snow caps on far peaks
  ctx.fillStyle = 'rgba(242,234,216,0.85)';
  for (const [x, y] of [[240, 700], [580, 660], [930, 720]]) {
    ctx.beginPath();
    ctx.moveTo(x - 44 - cx * .25, y + 52 + cy * .25);
    ctx.lineTo(x - cx * .25, y + cy * .25);
    ctx.lineTo(x + 44 - cx * .25, y + 52 + cy * .25);
    ctx.lineTo(x + 16 - cx * .25, y + 38 + cy * .25);
    ctx.lineTo(x - 8 - cx * .25, y + 48 + cy * .25);
    ctx.closePath(); ctx.fill();
  }
  mtnLayer(1240, [[0, 1030], [200, 900], [420, 1060], [660, 920], [880, 1080], [1080, 980]], PAL.midMtn, cx, cy, .55);
  mtnLayer(1420, [[0, 1240], [260, 1120], [540, 1280], [820, 1140], [1080, 1260]], PAL.nearMtn, cx, cy, .8);
}
// ---------- foreground ridge + path + pines + cairn + prayer flags ----------
function ridgeY(x) { return 1330 - (x / 1080) * 300; }   // ridge crest line
function drawRidge(t, cx, cy) {
  ctx.fillStyle = rgba(PAL.ridge, .97);
  ctx.beginPath();
  ctx.moveTo(-40, 1920);
  ctx.lineTo(-40, ridgeY(0) + cy);
  for (let x = 0; x <= 1080; x += 90) ctx.lineTo(x - cx, ridgeY(x) + Math.sin(x * .01) * 12 + cy);
  ctx.lineTo(1120, ridgeY(1080) + cy);
  ctx.lineTo(1120, 1920);
  ctx.closePath(); ctx.fill();
  // crest highlight + winding path the hiker follows
  ctx.strokeStyle = rgba(PAL.ridgeHi, .8); ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath();
  for (let x = 0; x <= 1080; x += 60) {
    const y = ridgeY(x) + Math.sin(x * .01) * 12 + cy;
    x === 0 ? ctx.moveTo(x - cx, y) : ctx.lineTo(x - cx, y);
  }
  ctx.stroke();
  ctx.strokeStyle = rgba(PAL.path, .55); ctx.lineWidth = 15;
  ctx.setLineDash([4, 26]);
  ctx.beginPath();
  for (let x = 40; x <= 1040; x += 50) {
    const y = ridgeY(x) + 44 + Math.sin(x * .012) * 10 + cy;
    x === 40 ? ctx.moveTo(x - cx, y) : ctx.lineTo(x - cx, y);
  }
  ctx.stroke(); ctx.setLineDash([]);
  // slope shading bands + scattered rocks/tufts so the foreground breathes
  ctx.fillStyle = 'rgba(68,58,114,0.35)';
  ctx.beginPath(); ctx.moveTo(-40, 1560 + cy); ctx.quadraticCurveTo(540, 1460 + cy, 1120, 1330 + cy);
  ctx.lineTo(1120, 1420 + cy); ctx.quadraticCurveTo(540, 1550 + cy, -40, 1660 + cy); ctx.closePath(); ctx.fill();
  withSeed(441, () => {
    for (let i = 0; i < 16; i++) {
      const x = rnd(40, 1040), y = ridgeY(x) + rnd(90, 420);
      ctx.fillStyle = `rgba(138,122,184,${rnd(.25, .5)})`;
      ctx.beginPath(); ctx.ellipse(x - cx, y + cy, rnd(10, 30), rnd(5, 11), 0, 0, 7); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(106,95,142,0.8)'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    for (let i = 0; i < 14; i++) {
      const x = rnd(40, 1040), y = ridgeY(x) + rnd(60, 330);
      for (let k = -1; k <= 1; k++) {
        ctx.beginPath(); ctx.moveTo(x - cx, y + cy);
        ctx.quadraticCurveTo(x + k * 7 - cx, y - 16 + cy, x + k * 13 - cx, y - 28 + cy); ctx.stroke();
      }
    }
  });
  // sparse pine silhouettes on the ridge
  const pine = (x, s) => {
    const y = ridgeY(x) + cy;
    ctx.fillStyle = rgba(PAL.pine, .97);
    ctx.fillRect(x - 4 * s - cx, y - 44 * s, 8 * s, 46 * s);
    for (let i = 0; i < 3; i++) {
      const w = (56 - i * 14) * s, yy = y - (40 + i * 42) * s;
      ctx.beginPath();
      ctx.moveTo(x - w / 2 - cx, yy);
      ctx.lineTo(x - cx, yy - 62 * s);
      ctx.lineTo(x + w / 2 - cx, yy);
      ctx.closePath(); ctx.fill();
    }
  };
  pine(120, 1.15); pine(210, .85); pine(905, 1.0); pine(985, 1.3); pine(60, .8);
  // stone cairn marking the way, right of the hiker's path
  const CX2 = 800 - cx, CY2 = ridgeY(800) + 6 + cy;
  const stones = [[0, 0, 58, 26], [-6, -34, 48, 24], [4, -64, 38, 22], [-3, -90, 28, 20], [2, -112, 18, 16]];
  stones.forEach(([dx, dy, w, h], i) => {
    ctx.fillStyle = rgba(i % 2 ? PAL.cairnHi : PAL.cairn, .97);
    ctx.beginPath(); ctx.ellipse(CX2 + dx, CY2 + dy, w / 2, h / 2, 0, 0, 7); ctx.fill();
  });
  // prayer flags strung from cairn to a pole, fluttering
  const PX = 972 - cx, PY = ridgeY(972) - 150 + cy;
  ctx.strokeStyle = rgba(PAL.pine, .95); ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(PX, ridgeY(972) + cy); ctx.lineTo(PX, PY); ctx.stroke();
  const cols = [PAL.flagA, PAL.flagB, PAL.flagC, PAL.flagD, PAL.flagE];
  const fx0 = CX2 + 4, fy0 = CY2 - 118;
  ctx.strokeStyle = 'rgba(242,234,216,0.7)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(fx0, fy0);
  ctx.quadraticCurveTo((fx0 + PX) / 2, Math.max(fy0, PY) + 52, PX, PY + 6);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const u = (i + .5) / 9;
    const x = lerp(fx0, PX, u);
    const y = (1 - u) * (1 - u) * fy0 + 2 * (1 - u) * u * (Math.max(fy0, PY) + 52) + u * u * (PY + 6);
    const fl = Math.sin(t * 5 + i * 1.4) * 5;
    ctx.fillStyle = rgba(cols[i % 5], .95);
    ctx.beginPath();
    ctx.moveTo(x - 13, y);
    ctx.lineTo(x + 13, y + fl * .4);
    ctx.lineTo(x + 11 + fl, y + 34);
    ctx.lineTo(x - 11 + fl, y + 34);
    ctx.closePath(); ctx.fill();
  }
}
// ---------- the hiker: heavy pack, walking poles, breath puffs ----------
function drawHiker(t, cx, cy) {
  const hp = hikerPos(t);
  const step = Math.sin(t * 2 * Math.PI * 0.85);
  const bob = Math.abs(Math.cos(t * 2 * Math.PI * 0.85)) * 9;
  const X = hp.x - cx, Y = hp.y + cy - bob;   // Y = hip height
  // soft shadow
  ctx.fillStyle = 'rgba(10,6,26,0.45)';
  ctx.beginPath(); ctx.ellipse(X + 6, hp.y + 168 + cy, 92, 14, 0, 0, 7); ctx.fill();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // legs: thigh + shin, alternating swing, boots
  const leg = (ph, col) => {
    const sw = Math.sin(ph), lift = Math.max(0, Math.cos(ph)) * 26;
    const kx = X + sw * 52, ky = Y + 82 - lift * .5;
    const fx = X + sw * 88, fy = Y + 164 - lift;
    ctx.strokeStyle = rgba(col, .97); ctx.lineWidth = 27;
    ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(kx, ky); ctx.stroke();
    ctx.lineWidth = 21;
    ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
    ctx.fillStyle = rgba(PAL.boot, .97);
    ctx.beginPath(); ctx.roundRect(fx - 8, fy - 6, 46, 17, 7); ctx.fill();
  };
  leg(t * 2 * Math.PI * 0.85 + Math.PI, '#241c44');
  // torso leaning into the climb
  const lean = .16;
  const SX = X + Math.sin(lean) * 128, SY = Y - Math.cos(lean) * 128;   // shoulder
  ctx.strokeStyle = rgba(PAL.hiker, .97); ctx.lineWidth = 46;
  ctx.beginPath(); ctx.moveTo(X, Y); ctx.lineTo(SX, SY); ctx.stroke();
  // THE PACK: big, high, heavy — the focus
  ctx.save(); ctx.translate(SX - 34, SY + 6); ctx.rotate(lean + Math.sin(t * 2 * Math.PI * 0.85) * .02);
  ctx.fillStyle = rgba(PAL.pack, .97);
  ctx.beginPath(); ctx.roundRect(-86, -118, 118, 196, 30); ctx.fill();
  ctx.fillStyle = rgba(PAL.packDark, .9);
  ctx.beginPath(); ctx.roundRect(-86, 34, 118, 44, 18); ctx.fill();
  ctx.fillStyle = rgba(PAL.packHi, .95);
  ctx.beginPath(); ctx.roundRect(-78, -140, 102, 44, 20); ctx.fill();   // top lid
  // rolled sleeping mat on top + straps + side bottle
  ctx.fillStyle = rgba('#3a6e8a', .97);
  ctx.beginPath(); ctx.roundRect(-84, -176, 106, 38, 18); ctx.fill();
  ctx.fillStyle = 'rgba(20,16,42,0.85)';
  ctx.fillRect(-60, -176, 12, 254); ctx.fillRect(-6, -176, 12, 254);
  ctx.fillStyle = rgba('#8ab8d9', .95);
  ctx.beginPath(); ctx.roundRect(-104, -30, 24, 62, 9); ctx.fill();
  ctx.restore();
  // head + beanie + breath puffs in the cold air
  const HX = SX + 26, HY = SY - 42;
  ctx.fillStyle = rgba(PAL.skin, .97);
  ctx.beginPath(); ctx.arc(HX, HY, 31, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.hat, .97);
  ctx.beginPath(); ctx.arc(HX, HY - 8, 32, Math.PI * 1.02, Math.PI * 2.02); ctx.fill();
  ctx.fillRect(HX - 33, HY - 14, 66, 13);
  ctx.beginPath(); ctx.arc(HX - 4, HY - 44, 11, 0, 7); ctx.fill();
  for (let k = 0; k < 3; k++) {
    const cyc = (t * .55 + k / 3) % 1;
    ctx.globalAlpha = (1 - cyc) * .5;
    ctx.fillStyle = '#f2ead8';
    ctx.beginPath();
    ctx.ellipse(HX + 38 + cyc * 66, HY + 12 - cyc * 26, 9 + cyc * 17, 6 + cyc * 11, 0, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  // arms swinging opposite the legs + walking poles planting
  const arm = (ph, col) => {
    const sw = Math.sin(ph);
    const ex = SX + sw * 40, ey = SY + 74;
    const hx = SX + sw * 72 + 16, hy = SY + 138;
    ctx.strokeStyle = rgba(col, .97); ctx.lineWidth = 22;
    ctx.beginPath(); ctx.moveTo(SX, SY + 8); ctx.lineTo(ex, ey); ctx.stroke();
    ctx.lineWidth = 18;
    ctx.beginPath(); ctx.moveTo(ex, ey); ctx.lineTo(hx, hy); ctx.stroke();
    ctx.fillStyle = rgba(PAL.skin, .97);
    ctx.beginPath(); ctx.arc(hx, hy, 13, 0, 7); ctx.fill();
    // pole from hand to the ground ahead/behind
    ctx.strokeStyle = 'rgba(20,16,42,0.9)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(hx + sw * 44, Y + 166); ctx.stroke();
  };
  arm(t * 2 * Math.PI * 0.85, '#241c44');
  leg(t * 2 * Math.PI * 0.85, PAL.hiker);
  arm(t * 2 * Math.PI * 0.85 + Math.PI, PAL.hiker);
}
// ---------- birds crossing the dawn ----------
function drawBirds(t, cx, cy) {
  ctx.strokeStyle = 'rgba(36,28,68,0.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const b of BIRDS) {
    const x = ((b.x + t * b.sp) % 1250) - 90 - cx * .55;
    const y = b.y + Math.sin(t * .9 + b.ph) * 16 + cy * .55;
    const flap = Math.sin(t * 6 + b.ph) * 11 * b.s;
    ctx.beginPath();
    ctx.moveTo(x - 20 * b.s, y + flap);
    ctx.quadraticCurveTo(x - 7 * b.s, y - 8 * b.s, x, y);
    ctx.quadraticCurveTo(x + 7 * b.s, y - 8 * b.s, x + 20 * b.s, y + flap);
    ctx.stroke();
  }
}
// ---------- mono label ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 20.5, 21.5)) * (1 - ss(seg(t, 25.5, 26.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('THE WEIGHT IS THE WORKOUT.', 540 - cx, 560 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE ink, max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
  ctx.restore();
}
function leader(x0, y0, x1, y1, p, bend = 20, a = .7) {
  if (p <= 0) return;
  const pts = qcurve(x0, y0, x1, y1, bend, 16), m = Math.max(1, Math.round(16 * clamp(p)));
  ctx.beginPath(); for (let i = 0; i <= m; i++) i ? ctx.lineTo(pts[i][0], pts[i][1]) : ctx.moveTo(pts[i][0], pts[i][1]);
  ctx.strokeStyle = rgba(PAL.note, a); ctx.lineWidth = 1.6; ctx.lineCap = 'round'; ctx.stroke();
  if (p >= 1) { ctx.beginPath(); ctx.arc(x1, y1, 3, 0, 7); ctx.fillStyle = rgba(PAL.note, a); ctx.fill(); }
}
function note(t, t0, t1, ax, ay, lx_, ly_, txt, o = {}) {
  const f = 1 - ss(seg(t, t1 - .5, t1)); if (t < t0 || f <= 0) return;
  ctx.globalAlpha = f;
  leader(lx_ + (o.lead ?? 0), ly_ + 18, ax, ay, seg(t, t0, t0 + .6), o.bend ?? 18);
  hand(txt, lx_, ly_, seg(t, t0 + .3, t0 + 1.3), o);
  ctx.globalAlpha = 1;
}
function drawNotes(t, cx, cy) {
  const hp = hikerPos(t);
  note(t, 8.0, 14.0, hp.x - 90 - cx, hp.y - 190 + cy, 90, 700, 'not punishment — training', { align: 'left', bend: 26, size: 30 });
  note(t, 15.0, 21.0, hp.x + 40 - cx, hp.y + 150 + cy, 640, 820, 'stronger than you know', { align: 'left', bend: 26, size: 30 });
  note(t, 23.0, 29.0, 800 - cx, ridgeY(800) - 90 + cy, 620, 700, 'the climb builds the climber', { align: 'left', bend: 26, size: 30 });
  note(t, 40.0, 46.0, hp.x - cx, hp.y - 60 + cy, 90, 760, 'strength you get to keep', { align: 'left', bend: 26, size: 30 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
function wrapWords(words, maxW) {
  const lines = []; let cur = []; let w = 0;
  for (const wd of words) {
    const ww = ctx.measureText(wd[0] + ' ').width;
    if (cur.length && w + ww > maxW) { lines.push(cur); cur = []; w = 0; }
    cur.push(wd); w += ww;
  }
  if (cur.length) lines.push(cur);
  return lines;
}
function drawSubs(t) {
  let active = null;
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) { active = [id, s, d, en]; break; }
  if (!active) return;
  const [id, s, d] = active, words = WORDS[id];
  ctx.save(); ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
  ctx.font = 'italic 500 46px "Cormorant Garamond"';
  const lines = wrapWords(words, 920);
  const lh = 58, y0 = 1700;
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(16,12,38,0.74)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 10;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? PAL.subInk : spoken ? rgba(PAL.subInk, .9) : rgba(PAL.subInk, .45);
      ctx.fillText(wd[0], x, y0 + li * lh); ctx.fillText(wd[0], x, y0 + li * lh);
      x += ctx.measureText(wd[0] + ' ').width;
    }
  });
  ctx.restore();
}
function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1640, x1: 1020, y1: 1820 }];
  return [];
};

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSky(t, cx, cy);
  drawMountains(t, cx, cy);
  drawBirds(t, cx, cy);
  drawRidge(t, cx, cy);
  drawHiker(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
