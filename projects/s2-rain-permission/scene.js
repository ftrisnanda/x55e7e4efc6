// The Rain Doesn't Ask Permission — film 71 (SERIES 2, batch 7, 15 Dec 2026)
// Apartment window at night, neon bokeh: raindrops already racing down
// the glass, one hero droplet trail at centre. HOOK complete at t=0.
// Dark scene: pale ink notes/end card, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.448, "The rain never asked your permission. It just arrived, the way change always does."],
  ['v02', 6.5, 4.233, "You can curse the clouds, or you can watch the drops race down the glass."],
  ['v03', 12.0, 4.918, "Every trail they carve is proof that something is moving, even on grey days."],
  ['v04', 18.5, 6.071, "The city blurs behind the water, but the lights never actually go out, not for a single night."],
  ['v05', 25.5, 4.626, "So let the season change you, friend. Grow roots in weather you did not choose."],
  ['v06', 32.5, 4.222, "What soaks you today may be exactly what your garden needed all along."],
  ['v07', 38.5, 3.715, "And when the sky finally clears, you will be greener than you were."],
  ['v08', 52.0, 4.261, "The rain doesn't ask permission. Neither should your beginning. Go anyway."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#131e2e', skyBot: '#2a3c55', bldg: '#0e151f', bldg2: '#16212f',
  pink: '#ff5f8f', cyan: '#4fd8e8', amber: '#ffb84d', violet: '#9a7fe8', mint: '#5fe8b0',
  frame: '#241a12', frameLite: '#3a2a1c', sill: '#31231a', mug: '#c85a4a',
  drop: '#cfe8f8', ink: '#f2ead8', note: '#f2ead8', mono: '#a8d8e8', halo: '#0c1420',
  subInk: '#fdf6e8', subBand: 'rgba(10,16,24,0.86)',
};
const MONO_TXT = "THE RAIN DOESN'T ASK", MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { window: 1, heroDrop: 1, racingDrops: 26, beads: 42, bokeh: 16, buildings: 9, neonSigns: 3, mug: 1, pot: 1, curtain: 1, notes: 4, mono: 1, totalObjects: 62 };
}
function bokeh(x, y, r, col, a) {
  const g = ctx.createRadialGradient(x, y, r * .1, x, y, r);
  g.addColorStop(0, rgba(col, a)); g.addColorStop(.75, rgba(col, a * .55)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
}
function drawCity(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1600);
  g.addColorStop(0, PAL.skyTop); g.addColorStop(.55, '#1e2e44'); g.addColorStop(1, PAL.skyBot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // distant building silhouettes with lit windows
  for (let i = 0; i < 9; i++) {
    const bw = 130 + hash(i * 3.7) * 90, bx = i * 122 - 30 - cx * .4, bh = 620 + hash(i * 5.1) * 560;
    ctx.fillStyle = i % 2 ? PAL.bldg : PAL.bldg2;
    ctx.fillRect(bx, 1560 - bh + cy * .5, bw, bh);
    for (let wy = 0; wy < 12; wy++) for (let wx = 0; wx < 3; wx++) {
      if (hash(i * 91 + wy * 7 + wx * 13) < .42) {
        ctx.fillStyle = `rgba(255,196,110,${.35 + hash(i + wy + wx) * .5})`;
        ctx.fillRect(bx + 16 + wx * (bw - 40) / 3, 1560 - bh + 30 + wy * bh / 13 + cy * .5, 17, 23);
      }
    }
  }
  // neon bokeh, breathing slowly
  const cols = [PAL.pink, PAL.cyan, PAL.amber, PAL.violet, PAL.mint];
  for (let i = 0; i < 16; i++) {
    const x = 70 + hash(i * 7.3) * 940 - cx * .5, y = 300 + hash(i * 4.9) * 1050 + cy * .5;
    const r = 46 + hash(i * 2.9) * 96;
    bokeh(x, y, r, cols[i % 5], .34 + .14 * Math.sin(t * .7 + i * 1.9));
  }
  // two blurred neon signs (glow strokes, no shadowBlur)
  ctx.lineCap = 'round';
  for (const [sx, sy, col, w] of [[212, 640, PAL.pink, 190], [852, 470, PAL.cyan, 160], [800, 1050, PAL.amber, 130]]) {
    for (const [lw, a] of [[46, .16], [26, .3], [11, .75]]) {
      ctx.strokeStyle = rgba(col, a); ctx.lineWidth = lw;
      ctx.beginPath(); ctx.moveTo(sx - w / 2 - cx * .5, sy + cy * .5);
      ctx.quadraticCurveTo(sx - cx * .5, sy - 42 + cy * .5, sx + w / 2 - cx * .5, sy + cy * .5); ctx.stroke();
    }
  }
  // glass tint wash
  ctx.fillStyle = 'rgba(120,160,200,0.07)'; ctx.fillRect(0, 0, W, 1560);
}
function droplet(x, y, r, a) {
  ctx.fillStyle = rgba(PAL.drop, a);
  ctx.beginPath(); ctx.ellipse(x, y, r * .72, r, 0, 0, 7); ctx.fill();
  ctx.fillStyle = `rgba(255,255,255,${a * .95})`;
  ctx.beginPath(); ctx.ellipse(x - r * .26, y - r * .34, r * .2, r * .3, -.4, 0, 7); ctx.fill();
}
function drawRain(t, cx, cy) {
  // static beads shimmering on the glass
  for (let i = 0; i < 42; i++) {
    const x = 60 + hash(i * 11.7) * 960 - cx, y = 210 + hash(i * 6.3) * 1280 + cy;
    droplet(x, y, 4 + hash(i * 3.1) * 7, .3 + .3 * Math.abs(Math.sin(t * 1.3 + i * 2.1)));
  }
  // racing drops with trails
  for (let i = 0; i < 26; i++) {
    const speed = .028 + hash(i * 5.7) * .05;
    const ph = (hash(i * 9.3) + t * speed) % 1;
    const x = 80 + hash(i * 4.3) * 920 + Math.sin(ph * 22 + i) * 7 - cx;
    const y = 190 + ph * 1330 + cy;
    const r = 7 + hash(i * 2.2) * 8;
    ctx.strokeStyle = rgba(PAL.drop, .4); ctx.lineWidth = r * .8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y - 60 - ph * 190); ctx.lineTo(x, y - r); ctx.stroke();
    droplet(x, y, r, .88);
  }
  // HERO droplet: big, centre-left, long bright trail, slow cycle
  const ph = (0.32 + t * .016) % 1;
  const hx = 462 + Math.sin(ph * 16) * 13 - cx, hy = 300 + ph * 1080 + cy;
  ctx.strokeStyle = rgba(PAL.cyan, .28); ctx.lineWidth = 30; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(hx, Math.max(210, hy - 430)); ctx.lineTo(hx, hy - 16); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.drop, .65); ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(hx, Math.max(210, hy - 430)); ctx.lineTo(hx, hy - 16); ctx.stroke();
  droplet(hx, hy, 21, .96);
  // merged satellite drops along the hero trail
  for (let i = 0; i < 5; i++) droplet(hx + (hash(i * 7) - .5) * 30, hy - 90 - i * 82, 6 + hash(i) * 5, .7);
}
function drawFrame(t, cx, cy) {
  // curtain drape top-left
  ctx.fillStyle = rgba('#4a2e3e', .96);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(210 - cx, 0);
  ctx.quadraticCurveTo(150 - cx, 560 + cy, 196 - cx, 1080 + cy);
  ctx.quadraticCurveTo(90 - cx, 900 + cy, 0, 980 + cy); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,10,16,0.55)'; ctx.lineWidth = 7;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(36 + i * 44 - cx, 0);
    ctx.quadraticCurveTo(30 + i * 36 - cx, 520 + cy, 66 + i * 32 - cx, 1000 + cy); ctx.stroke();
  }
  // window frame + mullions (main layer)
  ctx.fillStyle = PAL.frame;
  ctx.fillRect(0, 0, W, 120 + cy); ctx.fillRect(0, 0, 64 - cx, 1560); ctx.fillRect(1016 - cx, 0, 64, 1560);
  ctx.fillRect(716 - cx, 110 + cy, 34, 1450);
  ctx.fillRect(0, 836 + cy, W, 30);
  ctx.fillStyle = PAL.frameLite;
  ctx.fillRect(0, 112 + cy, W, 10); ctx.fillRect(64 - cx, 0, 9, 1560); ctx.fillRect(1007 - cx, 0, 9, 1560);
  // sill + interior wall below
  const wg = ctx.createLinearGradient(0, 1560, 0, 1920);
  wg.addColorStop(0, '#3a2c20'); wg.addColorStop(1, '#241a12');
  ctx.fillStyle = wg; ctx.fillRect(0, 1560 + cy, W, 380);
  ctx.fillStyle = PAL.sill; ctx.fillRect(30 - cx, 1536 + cy, 1020, 40);
  ctx.fillStyle = 'rgba(255,200,140,0.20)'; ctx.fillRect(30 - cx, 1536 + cy, 1020, 8);
  // mug with steam on the sill, left
  const mx = 238 - cx, my = 1536 + cy;
  ctx.fillStyle = rgba(PAL.mug, .99);
  ctx.beginPath(); ctx.moveTo(mx - 56, my - 104); ctx.lineTo(mx + 56, my - 104);
  ctx.lineTo(mx + 46, my); ctx.lineTo(mx - 46, my); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.mug, .99); ctx.lineWidth = 15;
  ctx.beginPath(); ctx.arc(mx + 74, my - 54, 32, -1.2, 1.2); ctx.stroke();
  ctx.strokeStyle = 'rgba(240,244,248,0.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const sx = mx - 30 + i * 30, ph = (t * .22 + i * .33) % 1;
    ctx.globalAlpha = .75 * (1 - ph);
    ctx.beginPath(); ctx.moveTo(sx, my - 118 - ph * 60);
    ctx.quadraticCurveTo(sx + 16, my - 150 - ph * 70, sx - 8, my - 186 - ph * 80); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // small potted plant on the sill, right (one plant, not filler)
  const px = 872 - cx, py = 1536 + cy;
  ctx.fillStyle = '#8a4a34';
  ctx.beginPath(); ctx.moveTo(px - 52, py - 86); ctx.lineTo(px + 52, py - 86);
  ctx.lineTo(px + 40, py); ctx.lineTo(px - 40, py); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#4a7a52'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * .34 + Math.sin(t * .9 + i) * .03;
    ctx.beginPath(); ctx.moveTo(px, py - 86);
    ctx.quadraticCurveTo(px + Math.cos(a) * 52, py - 86 + Math.sin(a) * 66, px + Math.cos(a) * 88, py - 86 + Math.sin(a) * 104);
    ctx.stroke();
    ctx.fillStyle = '#5c9464';
    ctx.beginPath(); ctx.ellipse(px + Math.cos(a) * 92, py - 86 + Math.sin(a) * 108, 17, 10, a, 0, 7); ctx.fill();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawCity(t, cx, cy);
  drawRain(t, cx, cy);
  drawFrame(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 462 - cx, 700 + cy, 120, 560 + cy, 'no permission needed', { size: 36 });
  note(t, 20.0, 26.0, 700 - cx, 1000 + cy, 640, 640 + cy, 'watch them race', { size: 37 });
  note(t, 32.0, 38.0, 852 - cx, 470 + cy, 640, 640 + cy, 'the lights stay on', { size: 36 });
  note(t, 39.0, 46.0, 872 - cx, 1400 + cy, 560, 1100 + cy, 'greener than before', { size: 36 });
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
