// The Night Is Darkest Before Dawn — film 67 (SERIES 2, batch 6, 15 Dec 2026)
// Observatory under a black star field; horizon already glowing at t=0,
// dawn gold growing through the film, telescope lens catching first light.
// Dark scene: pale ink notes/end card, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.267, "Some nights feel endless, and you start to believe the dark is here to stay."],
  ['v02', 6.5, 5.154, "But astronomers will tell you the truth: the darkest hour comes right before the dawn."],
  ['v03', 13.0, 5.627, "The stars burn brightest when the sun is closest, hiding just below the horizon line."],
  ['v04', 20.0, 4.091, "So if your night feels heavier than ever, it may mean your morning is near."],
  ['v05', 25.5, 4.352, "Do not quit in the darkest hour. That is exactly when the light turns."],
  ['v06', 31.5, 4.969, "Keep your eyes on the horizon, friend. Watch how the black softens into gold."],
  ['v07', 38.5, 5.907, "Every dawn in history arrived the same way: quietly, after the longest, darkest night."],
  ['v08', 52.0, 2.784, "Hold on. Your dawn is already on its way."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#05070f', skyMid: '#0b1026', skyLow: '#1a2142',
  dawnA: '#e8875a', dawnB: '#f2b66d', dawnC: '#f7dc9a',
  dome: '#232c4a', domeDark: '#161d36', slit: '#0a0e20',
  scope: '#39466e', scopeDark: '#232c4a', brass: '#c9a15e', lens: '#bfe0f2',
  hill: '#0d1226', pine: '#0a0f22', window: '#f2c66d',
  ink: '#f4ecd8', note: '#f4ecd8', mono: '#f2d8a8', subInk: '#fdf6e8', halo: '#05070f',
  subBand: 'rgba(8,10,24,0.85)',
};
const MONO_TXT = 'DARKEST BEFORE DAWN', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const dawnP = t => .18 + .82 * eio(seg(t, 16, 58));
function build() {
  window.PL_COUNTS = { sky: 1, stars: 90, milkyWay: 1, dome: 1, telescope: 1, hills: 2, pines: 9, morningStar: 1, shootingStars: 2, window: 1, notes: 4, mono: 1, totalObjects: 54 };
}
function drawNight(t, cx, cy) {
  const dp = dawnP(t);
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, PAL.skyTop); g.addColorStop(.55, PAL.skyMid); g.addColorStop(1, PAL.skyLow);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // dawn glow growing on the horizon (already present at t=0)
  const dg = ctx.createRadialGradient(540 - cx, 1460 + cy, 30, 540 - cx, 1460 + cy, 760);
  dg.addColorStop(0, `rgba(247,220,154,${.85 * dp})`);
  dg.addColorStop(.35, `rgba(242,182,109,${.55 * dp})`);
  dg.addColorStop(.7, `rgba(232,135,90,${.28 * dp})`);
  dg.addColorStop(1, 'rgba(232,135,90,0)');
  ctx.fillStyle = dg; ctx.fillRect(0, 640 + cy, W, 1100);
  // milky way band
  ctx.save(); ctx.translate(540 - cx, 620 + cy); ctx.rotate(-.62);
  const mw = ctx.createLinearGradient(0, -190, 0, 190);
  mw.addColorStop(0, 'rgba(200,214,255,0)'); mw.addColorStop(.5, `rgba(200,214,255,${.16 * (1 - dp * .5)})`);
  mw.addColorStop(1, 'rgba(200,214,255,0)');
  ctx.fillStyle = mw; ctx.fillRect(-900, -190, 1800, 380);
  ctx.restore();
  // stars (fade a little as dawn grows)
  for (let i = 0; i < 90; i++) {
    const x = hash(i * 3.7) * 1080 - cx, y = hash(i * 9.3) * 1180 + cy;
    const tw = .35 + .65 * Math.abs(Math.sin(t * 1.8 + i * 2.7));
    ctx.globalAlpha = tw * (1 - dp * .45) * (1 - Math.max(0, y - 900) / 500);
    ctx.fillStyle = i % 7 === 0 ? '#ffe9c4' : '#eef2ff';
    const r = i % 11 === 0 ? 3.4 : 2;
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    if (i % 11 === 0) {
      ctx.strokeStyle = 'rgba(238,242,255,0.7)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(x - 13, y); ctx.lineTo(x + 13, y);
      ctx.moveTo(x, y - 13); ctx.lineTo(x, y + 13); ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  // the morning star, low and bright
  const msx = 812 - cx, msy = 1010 + cy;
  const msg = ctx.createRadialGradient(msx, msy, 2, msx, msy, 90);
  msg.addColorStop(0, 'rgba(255,240,200,0.9)'); msg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = msg; ctx.fillRect(msx - 90, msy - 90, 180, 180);
  ctx.fillStyle = '#fff6dc';
  ctx.beginPath(); ctx.arc(msx, msy, 7, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,200,0.85)'; ctx.lineWidth = 3; ctx.lineCap = 'round';
  const sp = 34 + Math.sin(t * 3) * 6;
  ctx.beginPath(); ctx.moveTo(msx - sp, msy); ctx.lineTo(msx + sp, msy);
  ctx.moveTo(msx, msy - sp); ctx.lineTo(msx, msy + sp); ctx.stroke();
  // shooting stars
  for (const [t0, sx, sy] of [[11, 820, 300], [34, 700, 220], [47, 900, 420]]) {
    const ph = (t - t0) / 1.1;
    if (ph < 0 || ph > 1) continue;
    const x = sx - ph * 420 - cx, y = sy + ph * 190 + cy;
    ctx.strokeStyle = `rgba(255,246,220,${.9 * Math.sin(ph * Math.PI)})`;
    ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 130, y - 58); ctx.stroke();
    ctx.fillStyle = '#fff6dc';
    ctx.beginPath(); ctx.arc(x, y, 4.5, 0, 7); ctx.fill();
  }
  // distant hills + pine silhouettes
  ctx.fillStyle = rgba(PAL.hill, .92);
  ctx.beginPath(); ctx.moveTo(0, 1500 + cy);
  ctx.quadraticCurveTo(280 - cx, 1380 + cy, 560 - cx, 1460 + cy);
  ctx.quadraticCurveTo(840 - cx, 1530 + cy, 1080, 1440 + cy);
  ctx.lineTo(1080, 1920); ctx.lineTo(0, 1920); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.pine, .99);
  for (const [px, py, sc] of [[70, 1470, 1], [140, 1500, 1.25], [215, 1452, .85], [905, 1462, 1.1], [978, 1496, 1.3], [1024, 1448, .9], [300, 1510, 1.05], [780, 1520, 1.15], [40, 1530, 1.4]]) {
    const x = px - cx, y = py + cy;
    ctx.fillRect(x - 5 * sc, y - 30 * sc, 10 * sc, 44 * sc);
    for (let k = 0; k < 3; k++) {
      const wdt = (58 - k * 14) * sc, yy = y - 26 * sc - k * 44 * sc;
      ctx.beginPath(); ctx.moveTo(x - wdt, yy); ctx.lineTo(x, yy - 74 * sc); ctx.lineTo(x + wdt, yy);
      ctx.closePath(); ctx.fill();
    }
  }
  // foreground ground
  ctx.fillStyle = '#080c1c';
  ctx.beginPath(); ctx.moveTo(0, 1620 + cy);
  ctx.quadraticCurveTo(540 - cx, 1540 + cy, 1080, 1620 + cy);
  ctx.lineTo(1080, 1920); ctx.lineTo(0, 1920); ctx.closePath(); ctx.fill();
}
function drawObservatory(t, cx, cy) {
  const dp = dawnP(t);
  const ox = 540 - cx, baseY = 1560 + cy;
  // base building with one warm window
  const bg = ctx.createLinearGradient(ox - 300, baseY - 330, ox + 300, baseY);
  bg.addColorStop(0, '#2a3358'); bg.addColorStop(1, rgba(PAL.domeDark, .99));
  ctx.fillStyle = bg;
  ctx.fillRect(ox - 300, baseY - 320, 600, 330);
  ctx.fillStyle = 'rgba(247,220,154,0.14)';
  ctx.fillRect(ox - 300, baseY - 320, 600, 10);
  // stone courses
  ctx.strokeStyle = 'rgba(10,14,32,0.55)'; ctx.lineWidth = 3;
  for (let r = 1; r < 5; r++) {
    ctx.beginPath(); ctx.moveTo(ox - 300, baseY - 320 + r * 66);
    ctx.lineTo(ox + 300, baseY - 320 + r * 66); ctx.stroke();
  }
  // warm window + door
  const wg = ctx.createRadialGradient(ox - 168, baseY - 150, 6, ox - 168, baseY - 150, 130);
  wg.addColorStop(0, 'rgba(242,198,109,0.65)'); wg.addColorStop(1, 'rgba(242,198,109,0)');
  ctx.fillStyle = wg; ctx.fillRect(ox - 298, baseY - 280, 260, 260);
  ctx.fillStyle = rgba(PAL.window, .96);
  ctx.fillRect(ox - 204, baseY - 196, 72, 96);
  ctx.strokeStyle = '#10162e'; ctx.lineWidth = 5; ctx.strokeRect(ox - 204, baseY - 196, 72, 96);
  ctx.beginPath(); ctx.moveTo(ox - 168, baseY - 196); ctx.lineTo(ox - 168, baseY - 100); ctx.stroke();
  ctx.fillStyle = '#10162e';
  ctx.beginPath();
  ctx.moveTo(ox + 128, baseY); ctx.lineTo(ox + 128, baseY - 168);
  ctx.quadraticCurveTo(ox + 178, baseY - 216, ox + 228, baseY - 168);
  ctx.lineTo(ox + 228, baseY); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.brass, .95);
  ctx.beginPath(); ctx.arc(ox + 212, baseY - 88, 7, 0, 7); ctx.fill();
  // the dome
  const domeY = baseY - 320, R = 330;
  const dgr = ctx.createLinearGradient(ox - R, domeY - R, ox + R, domeY);
  dgr.addColorStop(0, '#39466e'); dgr.addColorStop(.55, rgba(PAL.dome, .99)); dgr.addColorStop(1, rgba(PAL.domeDark, .99));
  ctx.fillStyle = dgr;
  ctx.beginPath(); ctx.arc(ox, domeY, R, Math.PI, 0); ctx.closePath(); ctx.fill();
  // dome panel seams
  ctx.strokeStyle = 'rgba(10,14,32,0.5)'; ctx.lineWidth = 3.4;
  for (const f of [.25, .5, .75]) {
    ctx.beginPath(); ctx.ellipse(ox, domeY, R * Math.cos(f * Math.PI / 2) * .98, R, 0, Math.PI, 0); ctx.stroke();
  }
  ctx.beginPath(); ctx.ellipse(ox, domeY, R, R * .34, 0, Math.PI, 0); ctx.stroke();
  // dawn rim light on the dome's right edge, growing with the glow
  ctx.strokeStyle = `rgba(247,220,154,${.25 + .6 * dp})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(ox, domeY, R - 4, -Math.PI * .42, -Math.PI * .04); ctx.stroke();
  // open slit (dark wedge toward upper-left where the scope points)
  ctx.fillStyle = rgba(PAL.slit, .99);
  ctx.beginPath();
  ctx.moveTo(ox - 118, domeY);
  ctx.lineTo(ox - 252, domeY - 252);
  ctx.quadraticCurveTo(ox - 196, domeY - 318, ox - 96, domeY - 316);
  ctx.lineTo(ox + 6, domeY);
  ctx.closePath(); ctx.fill();
  // THE telescope: brass-ringed tube angled up through the slit
  ctx.save(); ctx.translate(ox - 30, domeY - 60); ctx.rotate(-.72);
  const tg = ctx.createLinearGradient(-52, 0, 52, 0);
  tg.addColorStop(0, '#4a5a8c'); tg.addColorStop(.5, rgba(PAL.scope, .99)); tg.addColorStop(1, rgba(PAL.scopeDark, .99));
  ctx.fillStyle = tg;
  ctx.fillRect(-52, -470, 104, 560);
  ctx.fillStyle = rgba(PAL.brass, .98);
  ctx.fillRect(-58, -470, 116, 30);
  ctx.fillRect(-58, -300, 116, 22);
  ctx.fillRect(-58, -110, 116, 22);
  ctx.fillRect(-58, 62, 116, 28);
  // lens catching the dawn
  const lg = ctx.createRadialGradient(0, -470, 4, 0, -470, 62);
  lg.addColorStop(0, `rgba(255,246,220,${.55 + .45 * dp})`);
  lg.addColorStop(.55, `rgba(191,224,242,${.5 + .4 * dp})`);
  lg.addColorStop(1, 'rgba(191,224,242,0)');
  ctx.fillStyle = lg; ctx.fillRect(-70, -540, 140, 140);
  ctx.fillStyle = rgba(PAL.lens, .95);
  ctx.beginPath(); ctx.ellipse(0, -470, 46, 13, 0, 0, 7); ctx.fill();
  // finder scope
  ctx.fillStyle = rgba(PAL.scopeDark, .99);
  ctx.fillRect(66, -420, 30, 220);
  ctx.fillStyle = rgba(PAL.brass, .95); ctx.fillRect(63, -420, 36, 16);
  ctx.restore();
  // mount pier + counterweight
  ctx.fillStyle = '#1a2242';
  ctx.beginPath();
  ctx.moveTo(ox - 96, domeY); ctx.lineTo(ox - 44, domeY - 150);
  ctx.lineTo(ox + 44, domeY - 150); ctx.lineTo(ox + 96, domeY);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#39466e'; ctx.lineWidth = 16; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(ox + 18, domeY - 118); ctx.lineTo(ox + 118, domeY - 30); ctx.stroke();
  ctx.fillStyle = '#232c4a';
  ctx.beginPath(); ctx.arc(ox + 128, domeY - 22, 30, 0, 7); ctx.fill();
  // astronomer silhouette at the eyepiece, still watching
  const ax = ox + 196, ay = domeY;
  ctx.fillStyle = '#0a0e20';
  ctx.beginPath(); ctx.arc(ax, ay - 196, 27, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(ax, ay - 104, 36, 70, .12, 0, 7); ctx.fill();
  ctx.fillRect(ax - 30, ay - 52, 20, 56); ctx.fillRect(ax + 12, ay - 52, 20, 56);
  ctx.strokeStyle = '#0a0e20'; ctx.lineWidth = 20;
  ctx.beginPath(); ctx.moveTo(ax - 22, ay - 150); ctx.lineTo(ax - 84, ay - 128); ctx.stroke();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawNight(t, cx, cy);
  drawObservatory(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 300 - cx, 700 + cy, 84, 640 + cy, 'the darkest hour', { size: 36 });
  note(t, 20.0, 26.0, 812 - cx, 1010 + cy, 640, 640 + cy, 'still, keep watching', { size: 34 });
  note(t, 32.0, 38.0, 540 - cx, 1420 + cy, 84, 1080 + cy, 'light is already coming', { size: 34 });
  note(t, 39.0, 46.0, 420 - cx, 860 + cy, 660, 1040 + cy, 'dawn keeps its promise', { size: 34 });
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
