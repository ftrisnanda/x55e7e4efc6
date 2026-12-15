// You Can't Pour From an Empty Cup — film 77 (SERIES 2, batch 8, 15 Dec 2026)
// Tea house, jade + white steam: tea already pouring, cup already half
// full, steam already rising. HOOK complete at t=0.
// Light scene: dark ink notes/end card, pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.123, "You keep pouring for everyone else, friend, and wondering why you feel so empty."],
  ['v02', 6.5, 4.608, "An empty cup cannot fill another, no matter how generous your heart may be."],
  ['v03', 12.5, 5.61, "Rest is not selfish. Sleep, food, and quiet are how the pouring becomes possible."],
  ['v04', 19.5, 5.106, "Fill your cup first, slowly, the way warm tea fills porcelain without any hurry."],
  ['v05', 26.0, 4.594, "Then what you give your family comes from overflow, not from your last drops."],
  ['v06', 32.0, 4.501, "Saying no today protects the yes you truly want to give tomorrow morning."],
  ['v07', 38.0, 4.467, "You are not a machine, friend. You are a vessel that needs refilling daily."],
  ['v08', 52.0, 4.668, "You cannot pour from an empty cup. Fill yours first, then share the warmth."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#cfe0d2', wallDark: '#a8c2ae', jade: '#4a7a63', jadeDark: '#33584a',
  jadeLite: '#7aa88e', porcelain: '#f6f2e6', tea: '#c98a3e', teaDark: '#9a6224',
  wood: '#7a5a3c', woodDark: '#5c422a', bamboo: '#c8b184', skin: '#c98f6a',
  sleeve: '#5c6e8a', ink: '#2c3a30', note: '#2c3a30', mono: '#33584a', halo: '#eef4ea',
  subInk: '#fdf6e8', subBand: 'rgba(38,54,44,0.88)',
};
const MONO_TXT = 'FILL YOUR CUP', MONO_T0 = 26.5, MONO_T1 = 32.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { teaHouse: 1, teapot: 1, cup: 1, stream: 1, steam: 22, shelves: 2, shelfCups: 8, lantern: 1, shoji: 1, table: 1, saucer: 1, spoon: 1, teaTin: 1, cushion: 2, motes: 14, notes: 4, mono: 1, totalObjects: 54 };
}
function smallCup(x, y, w, col) {
  ctx.fillStyle = rgba(col, .97);
  ctx.beginPath(); ctx.moveTo(x - w / 2, y - w * .34);
  ctx.quadraticCurveTo(x - w * .44, y + w * .3, x - w * .16, y + w * .36);
  ctx.lineTo(x + w * .16, y + w * .36);
  ctx.quadraticCurveTo(x + w * .44, y + w * .3, x + w / 2, y - w * .34);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(90,70,40,0.5)';
  ctx.beginPath(); ctx.ellipse(x, y - w * .34, w / 2, w * .1, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.jade, .8); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.ellipse(x, y + w * .12, w * .4, w * .12, 0, Math.PI * .1, Math.PI * .9); ctx.stroke();
}
function drawTeaHouse(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, '#e2eee0'); g.addColorStop(.55, PAL.wall); g.addColorStop(1, PAL.wallDark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // shoji window right, soft daylight
  const wx = 852 - cx, wy = 540 + cy;
  const wg = ctx.createRadialGradient(wx, wy, 30, wx, wy, 500);
  wg.addColorStop(0, 'rgba(255,250,230,0.85)'); wg.addColorStop(1, 'rgba(255,250,230,0)');
  ctx.fillStyle = wg; ctx.fillRect(wx - 500, wy - 500, 1000, 1000);
  ctx.fillStyle = '#fbf6e4'; ctx.fillRect(wx - 138, wy - 230, 276, 460);
  ctx.strokeStyle = rgba(PAL.woodDark, .92); ctx.lineWidth = 13;
  ctx.strokeRect(wx - 138, wy - 230, 276, 460);
  ctx.lineWidth = 6;
  for (let i = 1; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(wx - 138, wy - 230 + i * 115); ctx.lineTo(wx + 138, wy - 230 + i * 115); ctx.stroke();
  }
  ctx.beginPath(); ctx.moveTo(wx, wy - 230); ctx.lineTo(wx, wy + 230); ctx.stroke();
  // shelves of cups + teapots left (main layer)
  const cupCols = ['#f6f2e6', '#7aa88e', '#d8c8a8', '#9ab8c8'];
  for (let s = 0; s < 2; s++) {
    const sy = 500 + s * 240 + cy;
    ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(64 - cx, sy, 470, 22);
    for (let i = 0; i < 4; i++) {
      smallCup(132 + i * 116 - cx, sy - 30, 88 + hash(s * 7 + i) * 16, cupCols[(s * 4 + i) % 4]);
    }
  }
  // hanging paper lantern top-left, swaying gently
  const sway = Math.sin(t * .8) * 10;
  ctx.strokeStyle = rgba(PAL.woodDark, .9); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(196 - cx, 300 + cy); ctx.lineTo(196 + sway - cx, 396 + cy); ctx.stroke();
  const lg = ctx.createRadialGradient(196 + sway - cx, 470 + cy, 10, 196 + sway - cx, 470 + cy, 150);
  lg.addColorStop(0, 'rgba(255,226,160,0.9)'); lg.addColorStop(1, 'rgba(255,226,160,0)');
  ctx.fillStyle = lg; ctx.fillRect(46 + sway - cx, 320 + cy, 300, 300);
  ctx.fillStyle = '#f2dfae';
  ctx.beginPath(); ctx.ellipse(196 + sway - cx, 470 + cy, 66, 78, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(160,120,60,0.65)'; ctx.lineWidth = 3;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.ellipse(196 + sway - cx, 470 + cy + i * 30, 66 - Math.abs(i) * 9, 15, 0, 0, 7); ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.woodDark, .95);
  ctx.fillRect(172 + sway - cx, 386 + cy, 48, 14); ctx.fillRect(172 + sway - cx, 540 + cy, 48, 14);
  // tatami floor
  const fg = ctx.createLinearGradient(0, 1500, 0, 1920);
  fg.addColorStop(0, '#cbb98e'); fg.addColorStop(1, '#a89468');
  ctx.fillStyle = fg; ctx.fillRect(0, 1500 + cy, W, 440);
  ctx.strokeStyle = 'rgba(92,66,42,0.5)'; ctx.lineWidth = 5;
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(0, 1610 + i * 120 + cy); ctx.lineTo(W, 1610 + i * 120 + cy); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(540 - cx, 1500 + cy); ctx.lineTo(540 - cx, 1920); ctx.stroke();
  // floor cushions
  for (const s of [-1, 1]) {
    ctx.fillStyle = rgba(s < 0 ? PAL.jade : PAL.sleeve, .95);
    ctx.beginPath(); ctx.ellipse(540 + s * 356 - cx, 1606 + cy, 128, 36, 0, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(246,242,230,0.35)';
    ctx.beginPath(); ctx.ellipse(540 + s * 356 - cx, 1596 + cy, 96, 22, 0, 0, 7); ctx.fill();
  }
  // dust motes
  ctx.fillStyle = 'rgba(255,252,238,0.95)';
  for (let i = 0; i < 14; i++) {
    const ph = (hash(i * 6.3) + t * .012 * (1 + hash(i))) % 1;
    const x = 820 - ph * 420 + Math.sin(t * .6 + i * 2.2) * 28 + (hash(i * 4.1) - .5) * 220 - cx;
    const y = 380 + ph * 860 + Math.cos(t * .5 + i * 1.7) * 20 + cy;
    ctx.globalAlpha = .16 + .42 * Math.abs(Math.sin(t * 1.3 + i * 2.3));
    ctx.beginPath(); ctx.arc(x, y, 3, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function steamCurl(x, y, t, i, scale) {
  const ph = (hash(i * 5.7) + t * .14) % 1;
  const yy = y - ph * 300 * scale;
  const xx = x + Math.sin(ph * 9 + i * 2.1 + t * .7) * 30 * scale * (0.4 + ph);
  ctx.strokeStyle = `rgba(255,255,252,${.55 * (1 - ph) * Math.min(1, ph * 5)})`;
  ctx.lineWidth = (7 + ph * 13) * scale; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(xx, yy + 44 * scale);
  ctx.quadraticCurveTo(xx + Math.sin(ph * 9 + i) * 22 * scale, yy + 18 * scale, xx, yy - 14 * scale);
  ctx.stroke();
}
function drawPour(t, cx, cy) {
  // low wooden table
  const ty = 1420 + cy;
  ctx.fillStyle = 'rgba(60,44,26,0.3)';
  ctx.beginPath(); ctx.ellipse(540 - cx, ty + 168, 420, 34, 0, 0, 7); ctx.fill();
  const tg = ctx.createLinearGradient(0, ty - 30, 0, ty + 40);
  tg.addColorStop(0, '#8a6844'); tg.addColorStop(1, PAL.woodDark);
  ctx.fillStyle = tg; ctx.fillRect(150 - cx, ty - 26, 780, 44);
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.fillRect(210 - cx, ty + 18, 34, 130); ctx.fillRect(836 - cx, ty + 18, 34, 130);
  // bamboo mat under the cup
  ctx.fillStyle = rgba(PAL.bamboo, .98);
  ctx.beginPath(); ctx.ellipse(596 - cx, ty - 22, 196, 34, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(122,90,60,0.55)'; ctx.lineWidth = 3;
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.ellipse(596 - cx, ty - 22, Math.abs(i) * 42 + 8, Math.abs(i) * 7 + 4, 0, 0, 7); ctx.stroke();
  }
  // THE cup: fills slowly across the film (half at t=0 -> near full)
  const cupX = 596 - cx, cupY = ty - 30;
  const fill = .5 + .42 * ss(seg(t, 2, 52));
  ctx.fillStyle = rgba(PAL.porcelain, .99);
  ctx.beginPath(); ctx.moveTo(cupX - 118, cupY - 132);
  ctx.quadraticCurveTo(cupX - 108, cupY - 16, cupX - 44, cupY);
  ctx.lineTo(cupX + 44, cupY);
  ctx.quadraticCurveTo(cupX + 108, cupY - 16, cupX + 118, cupY - 132);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.jade, .85); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(cupX, cupY - 52, 102, 26, 0, Math.PI * .08, Math.PI * .92); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cupX, cupY - 84, 110, 28, 0, Math.PI * .08, Math.PI * .92); ctx.stroke();
  // tea surface inside, rising + rippling where the stream lands
  const teaY = cupY - 132 + (1 - fill) * 66;
  const teaW = 118 - (1 - fill) * 26;
  ctx.fillStyle = rgba(PAL.teaDark, .95);
  ctx.beginPath(); ctx.ellipse(cupX, cupY - 132, 118, 24, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.tea, .98);
  ctx.beginPath(); ctx.ellipse(cupX, teaY, teaW, 20, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,240,210,0.8)'; ctx.lineWidth = 3.5;
  for (let i = 0; i < 3; i++) {
    const rp = ((t * .8 + i / 3) % 1);
    ctx.globalAlpha = .8 * (1 - rp);
    ctx.beginPath(); ctx.ellipse(cupX - 18, teaY, 10 + rp * 52, 3 + rp * 10, 0, 0, 7); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // saucer + spoon
  ctx.fillStyle = rgba(PAL.jadeLite, .95);
  ctx.beginPath(); ctx.ellipse(cupX, cupY + 8, 150, 24, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.woodDark, .9); ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(cupX + 168, cupY + 2); ctx.lineTo(cupX + 252, cupY - 18); ctx.stroke();
  ctx.fillStyle = rgba(PAL.wood, .98);
  ctx.beginPath(); ctx.ellipse(cupX + 262, cupY - 22, 24, 14, -.4, 0, 7); ctx.fill();
  // THE teapot, tilted, pouring — held by a sleeved hand
  const potX = 372 - cx, potY = 1010 + cy + Math.sin(t * .9) * 6;
  const tilt = .5 + Math.sin(t * .9) * .03;
  // tea stream from spout tip to cup (drawn first, behind pot lip)
  const spoutX = potX + 268, spoutY = potY - 24;
  const landX = cupX - 18, landY = teaY;
  const sg = ctx.createLinearGradient(spoutX, spoutY, landX, landY);
  sg.addColorStop(0, 'rgba(201,138,62,0.95)'); sg.addColorStop(1, 'rgba(154,98,36,0.95)');
  ctx.strokeStyle = sg; ctx.lineCap = 'round';
  ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(spoutX, spoutY);
  ctx.quadraticCurveTo(spoutX + 40, spoutY + 150, landX, landY); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,238,200,0.75)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(spoutX + 2, spoutY + 4);
  ctx.quadraticCurveTo(spoutX + 36, spoutY + 148, landX - 2, landY - 4); ctx.stroke();
  // droplets along the stream
  ctx.fillStyle = 'rgba(201,138,62,0.9)';
  for (let i = 0; i < 7; i++) {
    const ph = (hash(i * 4.3) + t * 1.15) % 1;
    const qx = (1 - ph) * (1 - ph) * spoutX + 2 * (1 - ph) * ph * (spoutX + 40) + ph * ph * landX;
    const qy = (1 - ph) * (1 - ph) * spoutY + 2 * (1 - ph) * ph * (spoutY + 150) + ph * ph * landY;
    ctx.beginPath(); ctx.arc(qx, qy, 4.5, 0, 7); ctx.fill();
  }
  ctx.save(); ctx.translate(potX, potY); ctx.rotate(tilt);
  // body
  const pg = ctx.createLinearGradient(-150, -120, 150, 130);
  pg.addColorStop(0, PAL.jadeLite); pg.addColorStop(.55, PAL.jade); pg.addColorStop(1, PAL.jadeDark);
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.ellipse(0, 10, 158, 122, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(246,242,230,0.35)';
  ctx.beginPath(); ctx.ellipse(-58, -34, 44, 66, .5, 0, 7); ctx.fill();
  // belly band + lid + knob
  ctx.strokeStyle = 'rgba(246,242,230,0.7)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(0, 34, 148, 96, 0, Math.PI * .12, Math.PI * .88); ctx.stroke();
  ctx.fillStyle = rgba(PAL.jadeDark, .99);
  ctx.beginPath(); ctx.ellipse(0, -104, 74, 30, 0, Math.PI, 0); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -128, 19, 0, 7); ctx.fill();
  // spout
  ctx.fillStyle = rgba(PAL.jade, .99);
  ctx.beginPath(); ctx.moveTo(118, -52);
  ctx.quadraticCurveTo(196, -96, 226, -158);
  ctx.quadraticCurveTo(238, -168, 232, -140);
  ctx.quadraticCurveTo(204, -66, 146, -6);
  ctx.closePath(); ctx.fill();
  // handle
  ctx.strokeStyle = rgba(PAL.jadeDark, .99); ctx.lineWidth = 24; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(-152, -6, 66, Math.PI * .55, Math.PI * 1.5); ctx.stroke();
  ctx.restore();
  // hand + sleeve holding the handle
  ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 78;
  ctx.beginPath(); ctx.moveTo(56 - cx, 1260 + cy);
  ctx.quadraticCurveTo(120 - cx, 1080 + cy, 182 - cx, 952 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(190 - cx, 936 + cy, 40, 52, .6, 0, 7); ctx.fill();
  for (let f = 0; f < 4; f++) {
    ctx.beginPath();
    ctx.ellipse(168 - cx + f * 17, 890 + cy + f * 6, 13, 24, .5, 0, 7); ctx.fill();
  }
  // tea tin on table left
  const tinX = 252 - cx;
  ctx.fillStyle = rgba(PAL.jadeDark, .98); ctx.fillRect(tinX - 46, ty - 148, 92, 122);
  ctx.fillStyle = rgba(PAL.bamboo, .98); ctx.fillRect(tinX - 52, ty - 166, 104, 22);
  ctx.fillStyle = rgba(PAL.porcelain, .95); ctx.fillRect(tinX - 30, ty - 118, 60, 62);
  ctx.strokeStyle = rgba(PAL.jade, .9); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(tinX, ty - 87, 17, 0, 7); ctx.stroke();
  // steam: from cup (main) + teapot lid
  for (let i = 0; i < 14; i++) steamCurl(cupX + (hash(i * 3.1) - .5) * 110, teaY - 16, t, i, 1);
  for (let i = 0; i < 8; i++) steamCurl(potX - 30 + (hash(i * 4.7) - .5) * 60, potY - 150, t, i + 20, .7);
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawTeaHouse(t, cx, cy);
  drawPour(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 596 - cx, 1240 + cy, 110, 1090 + cy, 'half full already', { size: 37 });
  note(t, 20.0, 26.0, 372 - cx, 880 + cy, 96, 760 + cy, 'fill yours first', { size: 37 });
  note(t, 32.0, 38.0, 640 - cx, 1180 + cy, 700, 1000 + cy, 'from overflow', { size: 37 });
  note(t, 39.0, 46.0, 300 - cx, 560 + cy, 120, 900 + cy, 'rest is not selfish', { size: 36 });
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
