// Detours Are Still Roads — film 58 (SERIES 2, batch 4, 15 Dec 2026)
// Country road at dusk through a windshield, dusty rose + asphalt: the road
// ahead is the focus, detour sign at the shoulder. HOOK: road already
// stretching ahead at t=0, car already moving.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.397, "The road you planned is closed, and the detour sign is pointing somewhere unfamiliar tonight."],
  ['v02', 6.5, 4.574, "Take a breath, friend. A detour is not a dead end. It is still a road."],
  ['v03', 13.0, 4.026, "Some of the best views of your life are hiding on streets you never chose."],
  ['v04', 19.5, 4.203, "You are not lost. You are learning a new way to reach the same sunrise."],
  ['v05', 25.0, 4.18, "So loosen your grip on the wheel and let the long way teach you something."],
  ['v06', 31.0, 4.722, "Every mile still counts, even the miles that were never on your original map."],
  ['v07', 37.0, 4.814, "Drive on with hope, because this winding road is carrying you somewhere good tonight."],
  ['v08', 52.0, 1.93, "Detours are still roads, my friend."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#8a6a9a', skyMid: '#d98a7e', skyBot: '#f2c184', sun: '#ffd9a0',
  hillFar: '#9a6a72', hillNear: '#6e4a52', field: '#7a5a4a', fieldDark: '#5f4438',
  road: '#4a4048', roadDark: '#3a323c', line: '#f2e2b8', edge: '#e8dcc8',
  sign: '#e8873a', signDark: '#c46a26', pole: '#4a3a34', dash: '#2e2430',
  wheel: '#241c26', mirror: '#3a2e3c', glass: '#c8d4e2',
  ink: '#4a3040', note: '#4a3040', mono: '#7a4030', subInk: '#fdf3e0', halo: '#f2cfae',
  subBand: 'rgba(58,38,44,0.82)',
};
const MONO_TXT = 'STILL A ROAD', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const STARS = [], TUFTS = [];
function build() {
  withSeed(58, () => {
    for (let i = 0; i < 40; i++) STARS.push({ x: rnd(20, 1060), y: rnd(60, 560), r: rnd(1, 2.6), ph: rnd(0, 6.28) });
    for (let i = 0; i < 36; i++) TUFTS.push({ side: i % 2 ? 1 : -1, p: rnd(0, 1), off: rnd(30, 200) });
  });
  window.PL_COUNTS = { sky: 8, hills: 4, road: 6, poles: 6, sign: 3, car: 8, stars: 40, notes: 4, mono: 1, totalObjects: 58 };
}
const HORIZON = 940;
function roadHalf(y) { // half-width of road at screen y
  const p = clamp((y - HORIZON) / (1920 - HORIZON));
  return lerp(26, 560, Math.pow(p, 1.35));
}
function roadCenter(y, t) {
  const p = clamp((y - HORIZON) / (1920 - HORIZON));
  return 540 + Math.sin(p * 2.6 - t * .55) * 130 * p * p + Math.sin(t * .55) * 26 * (1 - p);
}
function drawRoad(t, cx, cy) {
  const dusk = ss(seg(t, 30, 58));
  const g = ctx.createLinearGradient(0, 0, 0, HORIZON + 200);
  g.addColorStop(0, rgba(mixc(PAL.skyTop, '#5a4a7e', dusk), .99));
  g.addColorStop(.55, rgba(mixc(PAL.skyMid, '#b86a72', dusk), .99));
  g.addColorStop(1, rgba(mixc(PAL.skyBot, '#e8a878', dusk), .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // stars fading in late
  for (const s of STARS) {
    ctx.globalAlpha = dusk * (.35 + .6 * Math.abs(Math.sin(t * 1.4 + s.ph)));
    ctx.fillStyle = '#fdf6e8'; ctx.beginPath(); ctx.arc(s.x - cx, s.y + cy, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // sun low ahead, sinking slowly
  const sunX = 540 - cx, sunY = lerp(880, 928, dusk) + cy;
  const sg = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 420);
  sg.addColorStop(0, 'rgba(255,217,160,0.85)'); sg.addColorStop(1, 'rgba(255,217,160,0)');
  ctx.fillStyle = sg; ctx.fillRect(sunX - 420, sunY - 420, 840, 840);
  ctx.fillStyle = rgba(PAL.sun, .97); ctx.beginPath(); ctx.arc(sunX, sunY, 74, 0, 7); ctx.fill();
  // clouds bands
  ctx.fillStyle = 'rgba(250,205,170,0.55)';
  for (const [clx, cly, clw] of [[240, 420, 330], [780, 540, 380], [420, 660, 280], [860, 330, 240]]) {
    const drift = Math.sin(t * .07 + clx) * 24;
    ctx.beginPath(); ctx.ellipse(clx + drift - cx, cly + cy, clw, 30, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(clx + 60 + drift - cx, cly - 26 + cy, clw * .55, 24, 0, 0, 7); ctx.fill();
  }
  // hills
  ctx.fillStyle = rgba(PAL.hillFar, .97);
  ctx.beginPath(); ctx.moveTo(0, HORIZON + cy);
  ctx.quadraticCurveTo(240 - cx, 800 + cy, 520 - cx, 905 + cy);
  ctx.quadraticCurveTo(800 - cx, 790 + cy, 1080, HORIZON + cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.hillNear, .98);
  ctx.beginPath(); ctx.moveTo(0, HORIZON + 60 + cy);
  ctx.quadraticCurveTo(180 - cx, 880 + cy, 420 - cx, HORIZON + 30 + cy);
  ctx.lineTo(0, HORIZON + 30 + cy); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1080, HORIZON + 60 + cy);
  ctx.quadraticCurveTo(900 - cx, 870 + cy, 660 - cx, HORIZON + 30 + cy);
  ctx.lineTo(1080, HORIZON + 30 + cy); ctx.closePath(); ctx.fill();
  // fields
  const fg = ctx.createLinearGradient(0, HORIZON, 0, 1920);
  fg.addColorStop(0, rgba(PAL.field, .99)); fg.addColorStop(1, rgba(PAL.fieldDark, .99));
  ctx.fillStyle = fg; ctx.fillRect(0, HORIZON + 26 + cy, W, 1920 - HORIZON);
  // THE ROAD (focus): winding asphalt to the horizon
  ctx.fillStyle = rgba(PAL.road, .99);
  ctx.beginPath();
  for (let y = HORIZON; y <= 1920; y += 40) {
    const x = roadCenter(y, t) - roadHalf(y) - cx;
    y === HORIZON ? ctx.moveTo(x, y + cy) : ctx.lineTo(x, y + cy);
  }
  for (let y = 1920; y >= HORIZON; y -= 40) ctx.lineTo(roadCenter(y, t) + roadHalf(y) - cx, y + cy);
  ctx.closePath(); ctx.fill();
  // headlight glow on asphalt
  const hg = ctx.createRadialGradient(540 - cx, 1780 + cy, 40, 540 - cx, 1780 + cy, 620);
  hg.addColorStop(0, `rgba(255,224,170,${.16 + dusk * .22})`); hg.addColorStop(1, 'rgba(255,224,170,0)');
  ctx.fillStyle = hg; ctx.fillRect(0, 1100, W, 820);
  // edge lines
  for (const sgn of [-1, 1]) {
    ctx.strokeStyle = rgba(PAL.edge, .85); ctx.lineCap = 'round';
    for (let y = HORIZON + 30; y < 1920; y += 46) {
      const p = (y - HORIZON) / (1920 - HORIZON);
      ctx.lineWidth = lerp(2, 13, p);
      ctx.beginPath();
      ctx.moveTo(roadCenter(y, t) + sgn * (roadHalf(y) - 8) - cx, y + cy);
      ctx.lineTo(roadCenter(y + 46, t) + sgn * (roadHalf(y + 46) - 8) - cx, y + 46 + cy);
      ctx.stroke();
    }
  }
  // centre dashes rushing toward viewer
  for (let i = 0; i < 9; i++) {
    const ph = ((i / 9 + t * .30) % 1);
    const y = HORIZON + Math.pow(ph, 2.1) * (1980 - HORIZON);
    const p = clamp((y - HORIZON) / (1920 - HORIZON));
    ctx.strokeStyle = rgba(PAL.line, .92); ctx.lineCap = 'round';
    ctx.lineWidth = lerp(3, 26, p);
    const y2 = y + lerp(8, 120, p);
    ctx.beginPath();
    ctx.moveTo(roadCenter(y, t) - cx, y + cy);
    ctx.lineTo(roadCenter(Math.min(y2, 1940), t) - cx, y2 + cy);
    ctx.stroke();
  }
  // telephone poles passing on the right
  for (let i = 0; i < 6; i++) {
    const ph = ((i / 6 + t * .11) % 1);
    const y = HORIZON + Math.pow(ph, 2.4) * 1080;
    const p = clamp((y - HORIZON) / 1080);
    const x = roadCenter(y, t) + roadHalf(y) + lerp(24, 210, p) - cx;
    const h = lerp(46, 560, Math.pow(p, 1.2));
    ctx.strokeStyle = rgba(PAL.pole, .95); ctx.lineCap = 'round';
    ctx.lineWidth = lerp(3, 17, p);
    ctx.beginPath(); ctx.moveTo(x, y + cy); ctx.lineTo(x, y - h + cy); ctx.stroke();
    ctx.lineWidth = lerp(2, 11, p);
    const cw = lerp(20, 150, p);
    ctx.beginPath(); ctx.moveTo(x - cw / 2, y - h + 26 * p + cy); ctx.lineTo(x + cw / 2, y - h + 26 * p + cy); ctx.stroke();
  }
  // grass tufts rushing past
  ctx.strokeStyle = 'rgba(90,64,52,0.8)'; ctx.lineCap = 'round';
  for (const tu of TUFTS) {
    const ph = ((tu.p + t * .22) % 1);
    const y = HORIZON + 60 + Math.pow(ph, 2.2) * 960;
    const p = clamp((y - HORIZON) / 960);
    const x = roadCenter(y, t) + tu.side * (roadHalf(y) + tu.off * p + 16) - cx;
    ctx.lineWidth = lerp(2, 7, p);
    const th = lerp(8, 66, p);
    for (const dx of [-.5, 0, .5]) {
      ctx.beginPath(); ctx.moveTo(x, y + cy);
      ctx.quadraticCurveTo(x + dx * th * .5, y - th * .6 + cy, x + dx * th, y - th + cy); ctx.stroke();
    }
  }
  // DETOUR sign at the shoulder, foreground right
  const sx = 796 - cx, sy = 1180 + cy, bob = Math.sin(t * 2.2) * 3;
  ctx.fillStyle = rgba(PAL.pole, .99); ctx.fillRect(sx - 9, sy + 96 + bob, 18, 250);
  ctx.save(); ctx.translate(sx, sy + bob); ctx.rotate(.03);
  ctx.fillStyle = rgba(PAL.sign, .99);
  ctx.beginPath(); ctx.roundRect(-138, -96, 276, 196, 18); ctx.fill();
  ctx.strokeStyle = rgba(PAL.signDark, .99); ctx.lineWidth = 9; ctx.stroke();
  ctx.fillStyle = '#3a2418'; ctx.textAlign = 'center';
  ctx.font = '700 54px "IBM Plex Mono"'; ctx.fillText('DETOUR', 0, -18);
  ctx.font = '700 74px "IBM Plex Mono"'; ctx.fillText('→', 0, 72);
  ctx.restore(); ctx.textAlign = 'left';
  // small mile marker left
  const mx = 252 - cx, my = 1330 + cy;
  ctx.fillStyle = rgba(PAL.edge, .96); ctx.fillRect(mx - 8, my, 16, 150);
  ctx.beginPath(); ctx.roundRect(mx - 52, my - 84, 104, 92, 12); ctx.fill();
  ctx.fillStyle = '#4a3a34'; ctx.font = '700 40px "IBM Plex Mono"'; ctx.textAlign = 'center';
  ctx.fillText('MILE', mx, my - 40); ctx.fillText('1', mx, my - 2); ctx.textAlign = 'left';
}
function drawCar(t, cx, cy) {
  // windshield frame + dashboard + steering wheel (foreground)
  const sway = Math.sin(t * 1.7) * 4;
  ctx.fillStyle = rgba(PAL.dash, .99);
  ctx.beginPath();
  ctx.moveTo(0, 1920); ctx.lineTo(0, 1620 + cy);
  ctx.quadraticCurveTo(540, 1506 + cy, 1080, 1620 + cy);
  ctx.lineTo(1080, 1920); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(242,193,132,0.35)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(0, 1620 + cy); ctx.quadraticCurveTo(540, 1506 + cy, 1080, 1620 + cy); ctx.stroke();
  // A-pillars
  ctx.fillStyle = rgba(PAL.dash, .99);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(44, 0); ctx.lineTo(128, 1560 + cy); ctx.lineTo(0, 1660 + cy); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(1080, 0); ctx.lineTo(1036, 0); ctx.lineTo(952, 1560 + cy); ctx.lineTo(1080, 1660 + cy); ctx.closePath(); ctx.fill();
  ctx.fillRect(0, 0, W, 54);
  // rear-view mirror with road behind (fades for end card)
  ctx.globalAlpha = 1 - ss(seg(t, 49, 51));
  const mx = 540 + sway * .4, my = 128 + cy;
  ctx.fillStyle = rgba(PAL.dash, .99); ctx.fillRect(mx - 12, 54, 24, 34);
  ctx.fillStyle = rgba(PAL.mirror, .99);
  ctx.beginPath(); ctx.roundRect(mx - 168, my - 56, 336, 112, 26); ctx.fill();
  const mg = ctx.createLinearGradient(0, my - 48, 0, my + 48);
  mg.addColorStop(0, '#a87a8a'); mg.addColorStop(.6, '#e8b184'); mg.addColorStop(1, '#5f4a52');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.roundRect(mx - 154, my - 44, 308, 88, 20); ctx.fill();
  ctx.fillStyle = rgba(PAL.roadDark, .95);
  ctx.beginPath(); ctx.moveTo(mx - 16, my + 6); ctx.lineTo(mx + 16, my + 6);
  ctx.lineTo(mx + 92, my + 44); ctx.lineTo(mx - 92, my + 44); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.line, .9); ctx.lineWidth = 4; ctx.setLineDash([12, 10]);
  ctx.beginPath(); ctx.moveTo(mx, my + 8); ctx.lineTo(mx, my + 44); ctx.stroke(); ctx.setLineDash([]);
  ctx.globalAlpha = 1;
  // steering wheel, gently turning
  const wx = 540 + sway, wy = 1768 + cy, rot = Math.sin(t * .55) * .16;
  ctx.save(); ctx.translate(wx, wy); ctx.rotate(rot);
  ctx.strokeStyle = rgba(PAL.wheel, .99); ctx.lineWidth = 44;
  ctx.beginPath(); ctx.arc(0, 0, 252, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(242,193,132,0.4)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(0, 0, 274, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.wheel, .99); ctx.lineWidth = 38; ctx.lineCap = 'round';
  for (const a of [Math.PI * .95, Math.PI * .05, Math.PI * .5]) {
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 236, Math.sin(a) * 236); ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.mirror, .99); ctx.beginPath(); ctx.arc(0, 0, 74, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sign, .95); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.fill();
  ctx.restore();
  // hands on the wheel at ten and two
  for (const sgn of [-1, 1]) {
    const a = -Math.PI / 2 + sgn * .82 + rot;
    const hx = wx + Math.cos(a) * 252, hy = wy + Math.sin(a) * 252;
    ctx.fillStyle = '#c98d5f';
    ctx.beginPath(); ctx.ellipse(hx, hy, 52, 42, a + 1.2, 0, 7); ctx.fill();
    ctx.strokeStyle = '#c98d5f'; ctx.lineWidth = 21; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      const fa = a + .34 + i * .17;
      ctx.beginPath(); ctx.moveTo(hx + Math.cos(fa) * 30, hy + Math.sin(fa) * 30);
      ctx.lineTo(hx + Math.cos(fa) * 62, hy + Math.sin(fa) * 62); ctx.stroke();
    }
  }
  // dashboard glow dots
  for (let i = 0; i < 5; i++) {
    ctx.globalAlpha = .5 + .4 * Math.sin(t * 2 + i * 1.9);
    ctx.fillStyle = i % 2 ? '#f2b25c' : '#9fd8a8';
    ctx.beginPath(); ctx.arc(838 + i * 44, 1666 + cy, 8, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawRoad(t, cx, cy);
  drawCar(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 760 - cx, 1120 + cy, 640, 700, 'not a dead end', { size: 36 });
  note(t, 20.0, 26.0, 540 - cx, 920 + cy, 110, 640, 'views you never chose', { size: 34 });
  note(t, 32.0, 38.0, 540 - cx, 1100 + cy, 620, 760, 'let the long way teach you', { size: 34 });
  note(t, 38.0, 45.0, 430 - cx, 1280 + cy, 100, 1140, 'every mile still counts', { size: 34 });
}
// ---------- mono label ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, MONO_T0, MONO_T0 + 1)) * (1 - ss(seg(t, MONO_T1 - 1, MONO_T1))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText(MONO_TXT, 540 - cx, MONO_Y + cy);
  ctx.restore();
}
// ---------- annotations: hand notes, max 4 ----------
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
// ---------- per-word subtitles ----------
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
  ctx.fillStyle = PAL.subBand;
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#2a1c0e', .9); ctx.shadowBlur = 10;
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
