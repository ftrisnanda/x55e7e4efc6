// The Lighthouse Doesn't Chase Ships — film 42 (SERIES 2, batch 1, 14 Dec 2026)
// A lighthouse on a storm cliff: sea-grey sky, white rotating beam, waves
// breaking on rocks, one small ship steering toward the light.
// HOOK RULE (series 2): scene COMPLETE at t=0 — beam already cutting the
// dark, waves already breaking. No fade-in from empty.
// Palette: sea grey + slate + white beam, red/white tower stripes.
// DARK film: notes, mono, end card, subtitles PALE ink over dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.971, 'Look at the lighthouse. It never chases the ships. It stands still, and it shines.'],
  ['v02', 6.5, 4.88, 'But you keep running after people, begging them to notice you, to choose you, to stay.'],
  ['v03', 13.0, 5.34, 'Stop chasing. Build your light instead, and let the right people find their way to you.'],
  ['v04', 20.0, 4.892, 'The ships that truly need your light will change course across dark water to reach it.'],
  ['v05', 26.5, 5.385, 'Your job is not to be chosen by everyone. Your job is to stay lit through the storm.'],
  ['v06', 33.5, 5.675, 'Waves will hit the rocks. Wind will shake the tower. Shine anyway, steady and bright.'],
  ['v07', 41.0, 5.547, 'One day someone lost in the dark will steer by your light, and finally find their way home.'],
  ['v08', 52.0, 1.788, "The lighthouse does not chase ships."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 },
  { t: 4.0, type: 'wave' },
  { t: 8.0, type: 'pencil' },
  { t: 11.0, type: 'wave' },
  { t: 14.0, type: 'horn' },
  { t: 18.0, type: 'wave' },
  { t: 21.0, type: 'pencil' },
  { t: 25.0, type: 'wave' },
  { t: 28.0, type: 'pencil' },
  { t: 32.0, type: 'wave' },
  { t: 36.0, type: 'pencil' },
  { t: 39.0, type: 'wave' },
  { t: 44.0, type: 'horn' },
  { t: 46.0, type: 'wave' },
  { t: 58.5, type: 'page' },
];

const PAL = {
  skyTop: '#232c3a', skyLow: '#3d4c5e',
  cloud: '#2c3747', cloudHi: '#46586c',
  seaTop: '#2e4250', seaLow: '#16242f',
  waveLine: '#7d97a8', foam: '#e8f0f2',
  cliff: '#2a2f38', cliffHi: '#3d4450', cliffDark: '#1c2027',
  towerRed: '#b34a3a', towerWhite: '#e8e2d4', towerShade: '#c9c0aa',
  roof: '#1e242e', lampGlass: '#ffd98a', lampGlow: '#ffe9b8',
  beam: '#fff3d0',
  ship: '#141a22', shipHi: '#232d3a', shipLight: '#ffd98a',
  rock: '#232932', rockHi: '#39424e',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#f2ead8', halo: '#0a0c14',
};

const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));

const LAMP = { x: 310, y: 452 };   // lamp room centre
const RAIN = [], SPRAY = [];
function build() {
  withSeed(42, () => {
    for (let i = 0; i < 90; i++) RAIN.push({ x: rnd(-100, 1180), y: rnd(0, 1920), l: rnd(26, 52), sp: rnd(900, 1300) });
    for (let i = 0; i < 26; i++) SPRAY.push({ x: rnd(430, 640), ph: rnd(0, 6.28), r: rnd(2, 5) });
  });
  window.PL_COUNTS = { far: 9, mid: 0, main: 30, fg: 1, rain: 90, notes: 4, mono: 1, totalObjects: 56 };
}

// ---------- storm sky + clouds ----------
function drawSky(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 980);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(1, rgba(PAL.skyLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1000);
  // heavy cloud banks drifting slowly
  const clouds = [[180, 150, 300, 64], [640, 110, 380, 76], [950, 210, 300, 60], [420, 250, 340, 58], [820, 330, 320, 52]];
  clouds.forEach(([x, y, w, h], i) => {
    const dx = ((t * (6 + i * 2) + i * 220) % 1500) - 220;
    ctx.fillStyle = rgba(i % 2 ? PAL.cloudHi : PAL.cloud, .55);
    ctx.beginPath(); ctx.ellipse(x - 540 + dx - cx * .25, y + cy * .25, w / 2, h / 2, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x - 470 + dx - cx * .25, y + 18 + cy * .25, w / 3, h / 2.4, 0, 0, 7); ctx.fill();
  });
}
// ---------- sea + wave lines + foam ----------
function drawSea(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 980, 0, H);
  sg.addColorStop(0, rgba(PAL.seaTop, .97));
  sg.addColorStop(1, rgba(PAL.seaLow, .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 972 + cy, W, H - 972);
  // moving wave crest lines
  ctx.lineCap = 'round';
  for (let row = 0; row < 9; row++) {
    const y = 1030 + row * 104 + cy;
    ctx.strokeStyle = rgba(PAL.waveLine, .34 - row * .02);
    ctx.lineWidth = 4 + row * .7;
    ctx.beginPath();
    for (let x = -40; x <= W + 40; x += 36) {
      const yy = y + Math.sin(x * .012 + t * 1.6 + row * 1.7) * (7 + row);
      x === -40 ? ctx.moveTo(x - cx, yy) : ctx.lineTo(x - cx, yy);
    }
    ctx.stroke();
  }
  // beam reflection shimmer on the water, right of the cliff
  const ba = beamAngle(t);
  const refl = Math.max(0, Math.cos(ba - 0.32));
  if (refl > .05) {
    const rg = ctx.createRadialGradient(760 - cx, 1180 + cy, 10, 760 - cx, 1180 + cy, 330);
    rg.addColorStop(0, `rgba(255,233,184,${0.20 * refl})`);
    rg.addColorStop(1, 'rgba(255,233,184,0)');
    ctx.fillStyle = rg;
    ctx.beginPath(); ctx.ellipse(760 - cx, 1200 + cy, 330, 130, 0, 0, 7); ctx.fill();
  }
}
// beam angle: slow rotation, pointing right-down toward the ship at t=0.5
function beamAngle(t) { return 0.32 + t * (Math.PI * 2 / 14); }
function drawBeam(t, cx, cy) {
  const X = LAMP.x - cx, Y = LAMP.y + cy;
  for (const off of [0, Math.PI]) {
    const a = beamAngle(t) + off;
    const len = 980, spread = 0.115;
    const g = ctx.createRadialGradient(X, Y, 20, X, Y, len);
    g.addColorStop(0, 'rgba(255,243,208,0.55)');
    g.addColorStop(.5, 'rgba(255,243,208,0.20)');
    g.addColorStop(1, 'rgba(255,243,208,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(X, Y);
    ctx.lineTo(X + Math.cos(a - spread) * len, Y + Math.sin(a - spread) * len);
    ctx.lineTo(X + Math.cos(a + spread) * len, Y + Math.sin(a + spread) * len);
    ctx.closePath(); ctx.fill();
  }
  // lamp glow core
  const gg = ctx.createRadialGradient(X, Y, 4, X, Y, 150);
  gg.addColorStop(0, 'rgba(255,233,184,0.85)');
  gg.addColorStop(1, 'rgba(255,233,184,0)');
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.arc(X, Y, 150, 0, 7); ctx.fill();
}
// ---------- cliff + lighthouse ----------
function drawCliff(t, cx, cy) {
  // cliff mass, left side, top plateau y~1000 sloping into the sea
  ctx.fillStyle = rgba(PAL.cliff, .97);
  ctx.beginPath();
  ctx.moveTo(-20 - cx, 1920);
  ctx.lineTo(-20 - cx, 1010 + cy);
  ctx.lineTo(180 - cx, 985 + cy);
  ctx.lineTo(430 - cx, 1005 + cy);
  ctx.lineTo(560 - cx, 1160 + cy);
  ctx.lineTo(620 - cx, 1420 + cy);
  ctx.lineTo(660 - cx, 1920);
  ctx.closePath(); ctx.fill();
  // cliff facets
  ctx.fillStyle = rgba(PAL.cliffHi, .6);
  ctx.beginPath();
  ctx.moveTo(60 - cx, 1060 + cy); ctx.lineTo(300 - cx, 1030 + cy);
  ctx.lineTo(430 - cx, 1180 + cy); ctx.lineTo(240 - cx, 1300 + cy);
  ctx.lineTo(90 - cx, 1240 + cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.cliffDark, .7);
  ctx.beginPath();
  ctx.moveTo(330 - cx, 1330 + cy); ctx.lineTo(540 - cx, 1240 + cy);
  ctx.lineTo(600 - cx, 1500 + cy); ctx.lineTo(420 - cx, 1620 + cy);
  ctx.closePath(); ctx.fill();
  // keeper's cottage at the cliff top, one lit window
  const HX = 96 - cx, HY = 985 + cy;
  ctx.fillStyle = rgba('#e8e2d4', .97); ctx.fillRect(HX, HY - 92, 128, 92);
  ctx.fillStyle = rgba(PAL.roof, .97);
  ctx.beginPath(); ctx.moveTo(HX - 14, HY - 92); ctx.lineTo(HX + 64, HY - 148); ctx.lineTo(HX + 142, HY - 92); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.lampGlass, .97); ctx.fillRect(HX + 22, HY - 66, 30, 38);
  ctx.fillStyle = rgba(PAL.roof, .9); ctx.fillRect(HX + 78, HY - 62, 32, 62);
  // path of pale stones from cottage to tower
  ctx.fillStyle = 'rgba(232,226,212,0.5)';
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.ellipse(248 + i * 26 - cx, 992 + Math.sin(i * 2) * 4 + cy, 10, 4, 0, 0, 7); ctx.fill();
  }
}
function drawTower(t, cx, cy) {
  const X = LAMP.x - cx;
  // tapered tower, red/white bands, y 500 (gallery) to 1000 (base)
  const bands = 5, topY = 512 + cy, botY = 1002 + cy;
  for (let i = 0; i < bands; i++) {
    const y0 = topY + (botY - topY) * i / bands, y1 = topY + (botY - topY) * (i + 1) / bands;
    const w0 = lerp(58, 92, i / bands), w1 = lerp(58, 92, (i + 1) / bands);
    ctx.fillStyle = rgba(i % 2 ? PAL.towerWhite : PAL.towerRed, .97);
    ctx.beginPath();
    ctx.moveTo(X - w0, y0); ctx.lineTo(X + w0, y0);
    ctx.lineTo(X + w1, y1); ctx.lineTo(X - w1, y1);
    ctx.closePath(); ctx.fill();
    // shaded right edge
    ctx.fillStyle = 'rgba(20,26,34,0.22)';
    ctx.beginPath();
    ctx.moveTo(X + w0 * .45, y0); ctx.lineTo(X + w0, y0);
    ctx.lineTo(X + w1, y1); ctx.lineTo(X + w1 * .45, y1);
    ctx.closePath(); ctx.fill();
  }
  // two small windows + door
  ctx.fillStyle = rgba(PAL.roof, .95);
  ctx.beginPath(); ctx.roundRect(X - 15, 640 + cy, 30, 46, 12); ctx.fill();
  ctx.beginPath(); ctx.roundRect(X - 15, 800 + cy, 30, 46, 12); ctx.fill();
  ctx.fillStyle = rgba(PAL.lampGlass, .9);
  ctx.beginPath(); ctx.roundRect(X - 9, 646 + cy, 18, 34, 8); ctx.fill();
  ctx.fillStyle = rgba(PAL.roof, .97);
  ctx.beginPath(); ctx.roundRect(X - 24, 918 + cy, 48, 84, 16); ctx.fill();
  // gallery deck + railing
  ctx.fillStyle = rgba(PAL.roof, .97);
  ctx.fillRect(X - 78, 496 + cy, 156, 18);
  ctx.strokeStyle = rgba(PAL.roof, .9); ctx.lineWidth = 4;
  for (let i = 0; i <= 6; i++) {
    ctx.beginPath(); ctx.moveTo(X - 72 + i * 24, 496 + cy); ctx.lineTo(X - 72 + i * 24, 462 + cy); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(X - 76, 462 + cy); ctx.lineTo(X + 76, 462 + cy); ctx.stroke();
  // lamp room: glass, mullions, roof cone, finial
  ctx.fillStyle = rgba(PAL.lampGlass, .97);
  ctx.fillRect(X - 44, 404 + cy, 88, 60);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath(); ctx.arc(X, LAMP.y + cy - 18, 20, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.roof, .95); ctx.lineWidth = 6;
  ctx.strokeRect(X - 44, 404 + cy, 88, 60);
  ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(X - 15, 404 + cy); ctx.lineTo(X - 15, 464 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X + 15, 404 + cy); ctx.lineTo(X + 15, 464 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.roof, .97);
  ctx.beginPath(); ctx.moveTo(X - 62, 404 + cy); ctx.lineTo(X, 322 + cy); ctx.lineTo(X + 62, 404 + cy); ctx.closePath(); ctx.fill();
  ctx.fillRect(X - 3, 292 + cy, 6, 34);
  ctx.beginPath(); ctx.arc(X, 288 + cy, 8, 0, 7); ctx.fill();
}
// ---------- rocks + breaking foam + spray ----------
function drawRocks(t, cx, cy) {
  const rocks = [[560, 1300, 120, 66], [700, 1460, 96, 54], [500, 1560, 140, 70], [880, 1620, 110, 58]];
  rocks.forEach(([x, y, w, h], i) => {
    ctx.fillStyle = rgba(PAL.rock, .97);
    ctx.beginPath();
    ctx.moveTo(x - w / 2 - cx, y + cy);
    ctx.lineTo(x - w * .22 - cx, y - h + cy);
    ctx.lineTo(x + w * .18 - cx, y - h * .78 + cy);
    ctx.lineTo(x + w / 2 - cx, y + cy);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.rockHi, .65);
    ctx.beginPath();
    ctx.moveTo(x - w * .22 - cx, y - h + cy);
    ctx.lineTo(x + w * .18 - cx, y - h * .78 + cy);
    ctx.lineTo(x + w * .05 - cx, y - h * .3 + cy);
    ctx.closePath(); ctx.fill();
    // foam ring pulsing with the swell
    const fp = 0.5 + 0.5 * Math.sin(t * 1.5 + i * 1.9);
    ctx.strokeStyle = rgba(PAL.foam, .35 + .45 * fp);
    ctx.lineWidth = 5 + 4 * fp; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(x - cx, y + 8 + cy, w * (.62 + .16 * fp), 20 + 8 * fp, 0, 0.15, Math.PI - 0.15); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(x - cx, y + 22 + cy, w * (.8 + .2 * fp), 26 + 10 * fp, 0, 0.3, Math.PI - 0.3); ctx.stroke();
  });
  // spray dots where waves hit the cliff foot
  ctx.fillStyle = rgba(PAL.foam, .8);
  for (const s of SPRAY) {
    const cyc = (t * .45 + s.ph / 6.28) % 1;
    const x = s.x - cx + Math.sin(s.ph) * 30 * cyc;
    const y = 1330 + cy - Math.sin(cyc * Math.PI) * 130;
    ctx.globalAlpha = (1 - cyc) * .85;
    ctx.beginPath(); ctx.arc(x, y, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
// ---------- the small ship steering toward the light ----------
function drawShip(t, cx, cy) {
  const prog = eio(seg(t, 6, 50));
  const X = lerp(880, 700, prog) - cx;
  const Y = 1246 + Math.sin(t * 1.15) * 13 + cy;
  const tilt = Math.sin(t * 1.15 + .7) * .045;
  ctx.save(); ctx.translate(X, Y); ctx.rotate(tilt);
  // wake
  ctx.strokeStyle = rgba(PAL.foam, .4); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(96, 34); ctx.quadraticCurveTo(180, 44, 268, 36); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(96, 46); ctx.quadraticCurveTo(190, 60, 300, 54); ctx.stroke();
  // hull
  ctx.fillStyle = rgba(PAL.ship, .97);
  ctx.beginPath();
  ctx.moveTo(-118, 0); ctx.lineTo(118, 0); ctx.lineTo(88, 44); ctx.lineTo(-78, 44);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.towerRed, .9); ctx.fillRect(-118, -8, 236, 9);
  // cabin + funnel + mast
  ctx.fillStyle = rgba(PAL.shipHi, .97); ctx.fillRect(-58, -58, 104, 52);
  ctx.fillStyle = rgba(PAL.ship, .97); ctx.fillRect(58, -86, 30, 80);
  ctx.fillStyle = rgba(PAL.towerRed, .9); ctx.fillRect(58, -86, 30, 14);
  ctx.strokeStyle = rgba(PAL.ship, .97); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-84, -4); ctx.lineTo(-84, -128); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-84, -128); ctx.lineTo(66, -80); ctx.stroke();
  // lit portholes + cabin window: someone steering home
  ctx.fillStyle = rgba(PAL.shipLight, .97);
  for (const px of [-84, -44, -4, 36]) { ctx.beginPath(); ctx.arc(px, 20, 7, 0, 7); ctx.fill(); }
  ctx.fillRect(-40, -46, 26, 22);
  ctx.fillRect(2, -46, 26, 22);
  // masthead light answering the beam
  const ans = .55 + .45 * Math.sin(t * 2.4);
  ctx.fillStyle = `rgba(255,217,138,${ans})`;
  ctx.beginPath(); ctx.arc(-84, -134, 7, 0, 7); ctx.fill();
  ctx.restore();
}
// ---------- rain streaks (foreground) ----------
function drawRain(t, cx, cy) {
  ctx.save();
  ctx.strokeStyle = 'rgba(200,216,228,0.34)'; ctx.lineWidth = 2.4; ctx.lineCap = 'round';
  ctx.beginPath();
  for (const r of RAIN) {
    const y = ((r.y + t * r.sp) % 2100) - 90;
    const x = r.x + y * .16 - cx * 1.4;
    ctx.moveTo(x, y + cy);
    ctx.lineTo(x - r.l * .16, y + r.l + cy);
  }
  ctx.stroke();
  ctx.restore();
}
// ---------- mono label ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 27.0, 28.0)) * (1 - ss(seg(t, 32.0, 33.0))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('STAND STILL. SHINE.', 770 - cx, 560 + cy);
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
  note(t, 8.0, 14.0, 310 - cx, 700 + cy, 560, 640, 'it never runs after ships', { align: 'left', bend: 26, size: 30 });
  note(t, 21.0, 27.0, 800 - cx, 1200 + cy, 640, 920, 'the right ships change course', { align: 'left', bend: 26, size: 30 });
  note(t, 28.0, 34.0, 310 - cx, 452 + cy, 560, 760, 'your job: stay lit', { align: 'left', bend: 26, size: 30 });
  note(t, 36.0, 42.0, 560 - cx, 1280 + cy, 620, 1080, 'shine anyway', { align: 'left', bend: 26, size: 30 });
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
  ctx.fillStyle = 'rgba(10,12,20,0.72)';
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
  ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); arcToSafe(x, y, w, h, r);
  ctx.closePath();
}
function arcToSafe(x, y, w, h, r) {
  ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
}
window.TEXTS = t => {
  for (const [id, s, d, en] of VO) if (t >= s - .15 && t <= s + d + .45) return [{ id: 'sub-' + id, text: en, x0: 60, y0: 1640, x1: 1020, y1: 1820 }];
  return [];
};

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSky(t, cx, cy);
  drawSea(t, cx, cy);
  drawCliff(t, cx, cy);
  drawRocks(t, cx, cy);
  drawShip(t, cx, cy);
  drawBeam(t, cx, cy);
  drawTower(t, cx, cy);
  drawRain(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
