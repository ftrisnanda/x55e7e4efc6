// Plant Today, Shade Tomorrow — film 59 (SERIES 2, batch 4, 15 Dec 2026)
// Spring garden, fresh green + soil: hands patting soil around a seedling
// that grows taller through the film. HOOK: seedling already in its hole
// at t=0, hands already patting the soil.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.755, "You are kneeling in the fresh spring soil, holding a small seedling no taller than your own hand."],
  ['v02', 6.5, 7.022, "It looks so small today, friend, but every giant oak tree began exactly this quietly, this humbly."],
  ['v03', 14.1, 6.187, "Plant it anyway. Water it faithfully. Give tomorrow something beautiful and green to thank you for."],
  ['v04', 20.8, 5.56, "One day, tired strangers will rest in cool shade that you may never sit in yourself."],
  ['v05', 26.9, 5.056, "That is not loss, friend. That is love with a longer horizon than just today."],
  ['v06', 32.5, 4.905, "Your small acts of care are growing deep roots in places you cannot see yet."],
  ['v07', 37.9, 5.471, "So press the soil down gently, stand up tall, and trust the slow green miracle."],
  ['v08', 52.0, 2.026, "Plant today. Shade tomorrow."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 21.0, type: 'pencil' }, { t: 33.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#a8d4ea', skyBot: '#e6f2dc', sun: '#ffd96e', cloud: '#ffffff',
  grass: '#7ab85e', grassDark: '#5c9a46', soil: '#6e4a30', soilDark: '#53361f',
  soilLight: '#8a623e', stem: '#4e8a3e', leaf: '#5da653', leafLight: '#8fce7e',
  fence: '#c8a878', fenceDark: '#a8885c', can: '#4a7a8a', canDark: '#38606e',
  skin: '#c98d5f', sleeve: '#c2573a', sleeveDark: '#9c4429',
  ink: '#3e4a30', note: '#3e4a30', mono: '#7a5a2e', subInk: '#fdf6e8', halo: '#eef6e2',
  subBand: 'rgba(56,72,40,0.80)',
};
const MONO_TXT = 'SHADE TOMORROW', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const FLOWERS = [], GRASS = [];
function build() {
  withSeed(59, () => {
    const cols = ['#e87a9a', '#f2c14e', '#ffffff', '#b48ad4', '#e86a4e'];
    for (let i = 0; i < 34; i++) FLOWERS.push({ x: rnd(30, 1050), y: rnd(1120, 1560), r: rnd(9, 17), c: cols[i % 5], ph: rnd(0, 6.28) });
    for (let i = 0; i < 70; i++) GRASS.push({ x: rnd(10, 1070), y: rnd(1080, 1640), h: rnd(22, 58), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { garden: 12, fence: 9, flowers: 34, grass: 70, seedling: 6, hands: 4, can: 3, notes: 4, mono: 1, totalObjects: 60 };
}
function drawGarden(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.skyTop, .99)); g.addColorStop(.52, rgba(PAL.skyBot, .99));
  g.addColorStop(.62, rgba(PAL.grass, .99)); g.addColorStop(1, rgba(PAL.grassDark, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun + rays
  const sunX = 852 - cx, sunY = 330 + cy;
  const sg = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 380);
  sg.addColorStop(0, 'rgba(255,217,110,0.8)'); sg.addColorStop(1, 'rgba(255,217,110,0)');
  ctx.fillStyle = sg; ctx.fillRect(sunX - 380, sunY - 380, 760, 760);
  ctx.strokeStyle = 'rgba(255,205,90,0.55)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * 6.283 + t * .05;
    ctx.beginPath();
    ctx.moveTo(sunX + Math.cos(a) * 96, sunY + Math.sin(a) * 96);
    ctx.lineTo(sunX + Math.cos(a) * 138, sunY + Math.sin(a) * 138);
    ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.sun, .98); ctx.beginPath(); ctx.arc(sunX, sunY, 72, 0, 7); ctx.fill();
  ctx.fillStyle = '#ffe9a8'; ctx.beginPath(); ctx.arc(sunX, sunY, 56, 0, 7); ctx.fill();
  // clouds drifting
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  for (const [clx, cly, s] of [[240, 300, 1], [560, 470, .7], [180, 620, .55]]) {
    const drift = ((t * 9 + clx) % 1300) - 160 - cx;
    for (const [dx, dy, r] of [[0, 0, 62], [58, 8, 48], [-58, 10, 46], [16, -26, 44]]) {
      ctx.beginPath(); ctx.ellipse(drift + dx * s, cly + dy * s + cy, r * s * 1.35, r * s * .62, 0, 0, 7); ctx.fill();
    }
  }
  // distant tree line
  for (const [tx, ts] of [[110, 1], [300, .75], [950, .9], [760, .6]]) {
    ctx.fillStyle = rgba('#6e4a30', .95); ctx.fillRect(tx - 13 * ts - cx, 900 + cy, 26 * ts, 190 * ts);
    ctx.fillStyle = rgba('#5c9a46', .95);
    for (const [dx, dy, r] of [[0, -120, 105], [-78, -60, 76], [78, -66, 80], [0, -196, 78]]) {
      ctx.beginPath(); ctx.arc(tx + dx * ts - cx, 900 + dy * ts + cy, r * ts, 0, 7); ctx.fill();
    }
    ctx.fillStyle = 'rgba(143,206,126,0.7)';
    ctx.beginPath(); ctx.arc(tx - 34 * ts - cx, 900 - 150 * ts + cy, 52 * ts, 0, 7); ctx.fill();
  }
  // picket fence
  for (let i = 0; i < 9; i++) {
    const fx = 26 + i * 124 - cx, fy = 1010 + cy;
    ctx.fillStyle = rgba(i % 2 ? PAL.fence : PAL.fenceDark, .98);
    ctx.beginPath(); ctx.moveTo(fx, fy + 190); ctx.lineTo(fx, fy + 24); ctx.lineTo(fx + 32, fy); ctx.lineTo(fx + 64, fy + 24); ctx.lineTo(fx + 64, fy + 190); ctx.closePath(); ctx.fill();
  }
  ctx.fillStyle = rgba(PAL.fenceDark, .95); ctx.fillRect(0, 1076 + cy, W, 18); ctx.fillRect(0, 1146 + cy, W, 18);
  // grass ground + blades
  const gg = ctx.createLinearGradient(0, 1180, 0, 1920);
  gg.addColorStop(0, rgba(PAL.grass, .99)); gg.addColorStop(1, rgba(PAL.grassDark, .99));
  ctx.fillStyle = gg; ctx.fillRect(0, 1180 + cy, W, 740);
  ctx.strokeStyle = 'rgba(62,122,52,0.75)'; ctx.lineCap = 'round';
  for (const gr of GRASS) {
    if (Math.abs(gr.x - 540) < 300 && gr.y > 1260) continue; // keep soil bed clear
    const sway = Math.sin(t * 1.6 + gr.ph) * 7;
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(gr.x - cx, gr.y + cy);
    ctx.quadraticCurveTo(gr.x + sway * .5 - cx, gr.y - gr.h * .6 + cy, gr.x + sway - cx, gr.y - gr.h + cy); ctx.stroke();
  }
  // flowers
  for (const fl of FLOWERS) {
    if (Math.abs(fl.x - 540) < 320 && fl.y > 1240) continue;
    const sway = Math.sin(t * 1.6 + fl.ph) * 5;
    ctx.strokeStyle = 'rgba(62,122,52,0.9)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(fl.x - cx, fl.y + 34 + cy); ctx.quadraticCurveTo(fl.x + sway * .5 - cx, fl.y + 16 + cy, fl.x + sway - cx, fl.y + cy); ctx.stroke();
    ctx.fillStyle = rgba(fl.c, .96);
    for (let p = 0; p < 5; p++) {
      const a = p / 5 * 6.283 + fl.ph;
      ctx.beginPath(); ctx.ellipse(fl.x + sway + Math.cos(a) * fl.r * .8 - cx, fl.y + Math.sin(a) * fl.r * .8 + cy, fl.r * .62, fl.r * .45, a, 0, 7); ctx.fill();
    }
    ctx.fillStyle = '#f2c14e'; ctx.beginPath(); ctx.arc(fl.x + sway - cx, fl.y + cy, fl.r * .42, 0, 7); ctx.fill();
  }
  // watering can left, seed packet right
  const kx = 196 - cx, ky = 1406 + cy;
  ctx.fillStyle = rgba(PAL.can, .99);
  ctx.beginPath(); ctx.roundRect(kx - 86, ky - 96, 172, 150, 26); ctx.fill();
  ctx.fillStyle = rgba(PAL.canDark, .99); ctx.fillRect(kx - 86, ky - 96, 172, 26);
  ctx.strokeStyle = rgba(PAL.canDark, .99); ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(kx + 76, ky - 30); ctx.quadraticCurveTo(kx + 170, ky - 66, kx + 206, ky - 138); ctx.stroke();
  ctx.fillStyle = rgba(PAL.canDark, .99);
  ctx.beginPath(); ctx.ellipse(kx + 214, ky - 146, 40, 22, -.7, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.canDark, .99); ctx.lineWidth = 20;
  ctx.beginPath(); ctx.arc(kx - 40, ky - 96, 62, Math.PI, Math.PI * 2); ctx.stroke();
  // water droplets from spout, gentle arc
  ctx.fillStyle = 'rgba(120,190,230,0.85)';
  for (let i = 0; i < 12; i++) {
    const ph = ((t * .8 + i / 12) % 1);
    const dx = kx + 214 + ph * 120, dy = ky - 146 + ph * ph * 210;
    ctx.globalAlpha = 1 - ph * .6;
    ctx.beginPath(); ctx.ellipse(dx, dy, 5, 8, .4, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  const px = 936 - cx, py = 1372 + cy;
  ctx.save(); ctx.translate(px, py); ctx.rotate(.14);
  ctx.fillStyle = '#f4ecd8'; ctx.fillRect(-64, -92, 128, 184);
  ctx.strokeStyle = rgba(PAL.fenceDark, .9); ctx.lineWidth = 5; ctx.strokeRect(-64, -92, 128, 184);
  ctx.fillStyle = rgba(PAL.leaf, .95);
  ctx.beginPath(); ctx.ellipse(0, -34, 34, 44, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.stem, .99); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, 34); ctx.lineTo(0, -70); ctx.stroke();
  ctx.fillStyle = '#6e4a30'; ctx.font = '700 30px "IBM Plex Mono"'; ctx.textAlign = 'center';
  ctx.fillText('OAK', 0, 66); ctx.restore(); ctx.textAlign = 'left';
  // butterflies
  for (const [bx0, by0, ph] of [[320, 760, 0], [740, 640, 2.4]]) {
    const bx = bx0 + Math.sin(t * .5 + ph) * 90 - cx, by = by0 + Math.sin(t * 1.3 + ph) * 40 + cy;
    const flap = Math.abs(Math.sin(t * 9 + ph));
    ctx.fillStyle = 'rgba(232,122,154,0.92)';
    ctx.beginPath(); ctx.ellipse(bx - 20 * flap - 6, by - 8, 24, 15, -.6, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(bx + 20 * flap + 6, by - 8, 24, 15, .6, 0, 7); ctx.fill();
    ctx.fillStyle = '#4a3040'; ctx.beginPath(); ctx.ellipse(bx, by, 6, 18, 0, 0, 7); ctx.fill();
  }
}
function drawFocus(t, cx, cy) {
  // soil bed mound centre foreground
  const bx = 540 - cx, by = 1420 + cy;
  const sg = ctx.createRadialGradient(bx, by - 60, 60, bx, by, 460);
  sg.addColorStop(0, rgba(PAL.soilLight, .99)); sg.addColorStop(.6, rgba(PAL.soil, .99)); sg.addColorStop(1, rgba(PAL.soilDark, .99));
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.ellipse(bx, by + 90, 400, 210, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(83,54,31,0.8)';
  withSeed(591, () => {
    for (let i = 0; i < 46; i++) {
      const a = rnd(0, 6.28), r = Math.sqrt(rnd()) * .92;
      ctx.beginPath(); ctx.ellipse(bx + Math.cos(a) * r * 370, by + 90 + Math.sin(a) * r * 180, rnd(9, 24), rnd(6, 13), a, 0, 7); ctx.fill();
    }
  });
  // THE SEEDLING (focus): grows taller + more leaves through the film
  const grow = ss(seg(t, 8, 54));
  const stemH = lerp(190, 430, grow);
  const sway = Math.sin(t * 1.5) * 6;
  const topX = bx + sway, topY = by - 40 - stemH;
  // roots hint under soil (visible cutaway glow late)
  const rootGlow = ss(seg(t, 32, 50));
  if (rootGlow > 0) {
    ctx.strokeStyle = `rgba(232,200,150,${rootGlow * .8})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (const dx of [-120, -56, 0, 60, 126]) {
      ctx.beginPath(); ctx.moveTo(bx, by - 26);
      ctx.quadraticCurveTo(bx + dx * .5, by + 70, bx + dx, by + 150 + Math.abs(dx) * .3); ctx.stroke();
    }
  }
  ctx.strokeStyle = rgba(PAL.stem, .99); ctx.lineCap = 'round';
  ctx.lineWidth = lerp(13, 22, grow);
  ctx.beginPath(); ctx.moveTo(bx, by - 30);
  ctx.quadraticCurveTo(bx + sway * .4, by - 40 - stemH * .55, topX, topY); ctx.stroke();
  // leaves: pairs unfurling, more as it grows
  const leafPairs = [[.32, -1], [.52, 1], [.72, -1], [.9, 1]];
  leafPairs.forEach(([fp, sgn], i) => {
    const lp = ss(seg(t, 6 + i * 11, 20 + i * 11));
    if (lp <= 0) return;
    const lx = bx + sway * fp, ly = by - 40 - stemH * fp;
    const ls = lp * lerp(.8, 1.25, grow);
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(sgn * -.62 + Math.sin(t * 1.5 + i) * .05);
    ctx.fillStyle = rgba(i % 2 ? PAL.leaf : PAL.leafLight, .97);
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(sgn * 66 * ls, -44 * ls, sgn * 138 * ls, -18 * ls);
    ctx.quadraticCurveTo(sgn * 70 * ls, 30 * ls, 0, 0); ctx.fill();
    ctx.strokeStyle = 'rgba(46,92,40,0.75)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(sgn * 70 * ls, -16 * ls, sgn * 132 * ls, -18 * ls); ctx.stroke();
    ctx.restore();
  });
  // crown bud + glow
  const cg = ctx.createRadialGradient(topX, topY - 30, 4, topX, topY - 30, 170);
  cg.addColorStop(0, `rgba(190,240,160,${.35 + grow * .3})`); cg.addColorStop(1, 'rgba(190,240,160,0)');
  ctx.fillStyle = cg; ctx.fillRect(topX - 170, topY - 200, 340, 340);
  ctx.fillStyle = rgba(PAL.leafLight, .98);
  ctx.beginPath(); ctx.ellipse(topX - 30, topY - 26, 40, 24, -.7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(topX + 32, topY - 30, 42, 25, .65, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.leaf, .98);
  ctx.beginPath(); ctx.ellipse(topX, topY - 56, 30, 46, sway * .01, 0, 7); ctx.fill();
  // future shade: soft canopy shadow ellipse grows late
  const shade = ss(seg(t, 40, 57));
  if (shade > 0) {
    ctx.fillStyle = `rgba(46,84,44,${shade * .20})`;
    ctx.beginPath(); ctx.ellipse(bx + 130, by + 190, 200 + shade * 260, 56 + shade * 40, 0, 0, 7); ctx.fill();
  }
  // hands patting soil either side of the stem (hook: already patting)
  const pat = Math.sin(t * 2.6) * 9 * (1 - ss(seg(t, 44, 54)));
  for (const sgn of [-1, 1]) {
    const hx = bx + sgn * 168, hy = by + 66 + (sgn < 0 ? pat : -pat);
    ctx.strokeStyle = rgba(sgn < 0 ? PAL.sleeve : PAL.sleeveDark, .99);
    ctx.lineWidth = 76; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(hx + sgn * 300, hy + 240);
    ctx.quadraticCurveTo(hx + sgn * 150, hy + 130, hx + sgn * 44, hy + 40); ctx.stroke();
    ctx.fillStyle = rgba(PAL.skin, .99);
    ctx.beginPath(); ctx.ellipse(hx, hy, 74, 52, sgn * .35, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineWidth = 26;
    for (let i = 0; i < 4; i++) {
      const fx = hx - sgn * (34 + i * 6), fy = hy - 30 + i * 24;
      ctx.beginPath(); ctx.moveTo(fx + sgn * 30, fy);
      ctx.quadraticCurveTo(fx - sgn * 26, fy + 8, fx - sgn * 44, fy + 30); ctx.stroke();
    }
    ctx.fillStyle = 'rgba(110,74,48,0.85)'; // soil on palms
    ctx.beginPath(); ctx.ellipse(hx - sgn * 16, hy + 22, 44, 22, sgn * .3, 0, 7); ctx.fill();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawGarden(t, cx, cy);
  drawFocus(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 540 - cx, 1150 + cy, 96, 820, 'every oak began this quietly', { size: 33 });
  note(t, 21.0, 27.0, 600 - cx, 1300 + cy, 660, 1060, 'plant it anyway', { size: 36 });
  note(t, 33.0, 39.0, 470 - cx, 1500 + cy, 100, 1250, 'love with a longer horizon', { size: 33 });
  note(t, 39.0, 46.0, 540 - cx, 1020 + cy, 620, 820, 'trust the slow miracle', { size: 34 });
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
