// The Mirror Shows Who You're Becoming — film 69 (SERIES 2, batch 6, 15 Dec 2026)
// Attic, golden dusty light: tall oval mirror already clear, reflection
// standing straighter and brighter than the figure before it. HOOK at t=0.
// Warm light scene: dark ink notes/end card, pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 3.861, "You look in the mirror and only see who you were, never who you're becoming."],
  ['v02', 6.0, 5.731, "But look closer, friend. The tired eyes are learning. The shaking hands are steadier now."],
  ['v03', 13.0, 5.302, "Every hard season left something in you: patience, courage, a quieter kind of strength."],
  ['v04', 19.5, 4.366, "The person in the glass is not your enemy. They carried you through every storm."],
  ['v05', 25.5, 5.426, "Stop speaking to yourself like a stranger you would never dare to encourage out loud."],
  ['v06', 32.5, 4.629, "Speak like a coach who has seen the whole journey and still believes completely."],
  ['v07', 38.5, 4.875, "One morning you will catch your reflection and finally see what everyone else saw."],
  ['v08', 52.0, 3.026, "You are becoming someone worth meeting. Keep going."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#e8d3ac', wallDark: '#c9a878', roof: '#8a6a4a', beam: '#6e5238',
  floor: '#a87e56', floorDark: '#8a6544', rug: '#9e4a4a',
  gold: '#c9a15e', goldDark: '#9e7a3e', glass: '#cfe4e2', glassDeep: '#9fc4c8',
  figure: '#4a3a34', figureLite: '#6e5648', refl: '#7a5a34', skin: '#c98f6a',
  box: '#b08a5e', trunk: '#7a5a42', sheet: '#e2d8c8',
  ink: '#3a2c20', note: '#3c2e20', mono: '#6e5238', subInk: '#fdf6e8', halo: '#f8eed6',
  subBand: 'rgba(58,40,26,0.86)',
};
const MONO_TXT = "WHO YOU'RE BECOMING", MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { attic: 1, window: 1, mirror: 1, figure: 1, reflection: 1, boxes: 5, trunk: 1, sheetChair: 1, frames: 3, dust: 34, rug: 1, notes: 4, mono: 1, totalObjects: 52 };
}
function drawAttic(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1560);
  g.addColorStop(0, '#f0dcb4'); g.addColorStop(.6, PAL.wall); g.addColorStop(1, PAL.wallDark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // slanted roof planes + beams
  for (const side of [-1, 1]) {
    ctx.fillStyle = rgba(PAL.roof, .55);
    ctx.beginPath();
    if (side < 0) { ctx.moveTo(0, 0); ctx.lineTo(430 - cx, 0); ctx.lineTo(0, 760 + cy); }
    else { ctx.moveTo(1080, 0); ctx.lineTo(650 - cx, 0); ctx.lineTo(1080, 760 + cy); }
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(PAL.beam, .85); ctx.lineWidth = 26; ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const bx = side < 0 ? 60 + i * 150 : 1020 - i * 150;
      ctx.beginPath(); ctx.moveTo(bx - cx, -10);
      ctx.lineTo(bx - cx + side * -330, 700 + cy); ctx.stroke();
    }
  }
  // floorboards
  const fg = ctx.createLinearGradient(0, 1480, 0, 1920);
  fg.addColorStop(0, PAL.floor); fg.addColorStop(1, PAL.floorDark);
  ctx.fillStyle = fg; ctx.fillRect(0, 1480 + cy, W, 460);
  ctx.strokeStyle = 'rgba(90,62,38,0.5)'; ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath(); ctx.moveTo(0, 1540 + i * 72 + cy); ctx.lineTo(1080, 1540 + i * 72 + cy); ctx.stroke();
  }
  for (let i = -4; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(540 + i * 90 - cx, 1480 + cy);
    ctx.lineTo(540 + i * 210 - cx, 1920); ctx.stroke();
  }
  // rug
  ctx.fillStyle = rgba(PAL.rug, .9);
  ctx.beginPath(); ctx.ellipse(540 - cx, 1620 + cy, 400, 92, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(240,220,180,0.65)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.ellipse(540 - cx, 1620 + cy, 356, 74, 0, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(540 - cx, 1620 + cy, 290, 54, 0, 0, 7); ctx.stroke();
  // round window with golden light
  const wx = 400 - cx, wy = 560 + cy;
  const wg = ctx.createRadialGradient(wx, wy, 20, wx, wy, 330);
  wg.addColorStop(0, 'rgba(255,236,190,0.95)'); wg.addColorStop(.45, 'rgba(247,220,154,0.55)');
  wg.addColorStop(1, 'rgba(247,220,154,0)');
  ctx.fillStyle = wg; ctx.fillRect(wx - 330, wy - 330, 660, 660);
  ctx.fillStyle = '#f7e3ae';
  ctx.beginPath(); ctx.arc(wx, wy, 138, 0, 7); ctx.fill();
  ctx.fillStyle = '#f2cf8e';
  ctx.beginPath(); ctx.arc(wx - 34, wy + 30, 96, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.beam, .95); ctx.lineWidth = 17;
  ctx.beginPath(); ctx.arc(wx, wy, 140, 0, 7); ctx.stroke();
  ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(wx - 138, wy); ctx.lineTo(wx + 138, wy);
  ctx.moveTo(wx, wy - 138); ctx.lineTo(wx, wy + 138); ctx.stroke();
  // light shaft falling toward the mirror (translucent polygon)
  const sg = ctx.createLinearGradient(wx, wy, 760 - cx, 1420 + cy);
  sg.addColorStop(0, 'rgba(255,232,180,0.42)'); sg.addColorStop(1, 'rgba(255,232,180,0.05)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.moveTo(wx - 90, wy + 90); ctx.lineTo(wx + 120, wy - 60);
  ctx.lineTo(880 - cx, 1500 + cy); ctx.lineTo(560 - cx, 1560 + cy);
  ctx.closePath(); ctx.fill();
  // dust motes drifting in the shaft
  ctx.fillStyle = 'rgba(255,244,214,0.9)';
  for (let i = 0; i < 34; i++) {
    const ph = (hash(i * 7.1) + t * .012 * (1 + hash(i))) % 1;
    const x = wx + ph * 380 + Math.sin(t * .7 + i * 2.4) * 40 + (hash(i * 3.9) - .5) * 220;
    const y = wy + ph * 880 + Math.cos(t * .5 + i * 1.8) * 26;
    ctx.globalAlpha = .25 + .6 * Math.abs(Math.sin(t * 1.4 + i * 2.1));
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // stored boxes, trunk, sheet-covered chair, leaning frames
  const box = (x, y, w, h, col) => {
    ctx.fillStyle = rgba(col, .98); ctx.fillRect(x - cx, y + cy, w, h);
    ctx.strokeStyle = 'rgba(90,62,38,0.6)'; ctx.lineWidth = 4; ctx.strokeRect(x - cx, y + cy, w, h);
    ctx.beginPath(); ctx.moveTo(x - cx, y + h * .32 + cy); ctx.lineTo(x + w - cx, y + h * .32 + cy); ctx.stroke();
  };
  box(52, 1310, 210, 180, PAL.box); box(84, 1168, 160, 146, '#c09a6e');
  box(828, 1340, 200, 160, PAL.box); box(862, 1216, 150, 128, '#a87e56');
  box(120, 1468, 170, 60, '#c09a6e');
  // trunk with brass bands
  ctx.fillStyle = rgba(PAL.trunk, .99);
  ctx.fillRect(796 - cx, 1452 + cy, 236, 96);
  ctx.beginPath(); ctx.ellipse(914 - cx, 1452 + cy, 118, 40, 0, Math.PI, 0); ctx.fill();
  ctx.fillStyle = rgba(PAL.gold, .9);
  ctx.fillRect(836 - cx, 1420 + cy, 17, 128); ctx.fillRect(976 - cx, 1420 + cy, 17, 128);
  ctx.fillRect(896 - cx, 1466 + cy, 36, 40);
  // sheet-covered chair silhouette
  ctx.fillStyle = rgba(PAL.sheet, .96);
  ctx.beginPath();
  ctx.moveTo(96 - cx, 1548 + cy);
  ctx.quadraticCurveTo(84 - cx, 1300 + cy, 150 - cx, 1246 + cy);
  ctx.quadraticCurveTo(226 - cx, 1300 + cy, 238 - cx, 1406 + cy);
  ctx.quadraticCurveTo(268 - cx, 1470 + cy, 252 - cx, 1548 + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(150,128,100,0.55)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(150 - cx, 1260 + cy);
  ctx.quadraticCurveTo(140 - cx, 1400 + cy, 150 - cx, 1540 + cy); ctx.stroke();
  // leaning picture frames
  for (const [fx, fy, fw, fh, rot] of [[300, 1408, 120, 150, -.1], [918, 1080, 104, 132, .09], [150, 1020, 92, 116, -.07]]) {
    ctx.save(); ctx.translate(fx - cx, fy + cy); ctx.rotate(rot);
    ctx.fillStyle = rgba(PAL.goldDark, .95); ctx.fillRect(-fw / 2, -fh / 2, fw, fh);
    ctx.fillStyle = '#e8dcc2'; ctx.fillRect(-fw / 2 + 12, -fh / 2 + 12, fw - 24, fh - 24);
    ctx.fillStyle = 'rgba(140,110,80,0.6)';
    ctx.beginPath(); ctx.ellipse(0, 6, fw * .26, fh * .3, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
  // cobweb in the top corner
  ctx.strokeStyle = 'rgba(240,232,214,0.6)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    const a = i / 4 * Math.PI / 2;
    ctx.beginPath(); ctx.moveTo(1080, 380 + cy);
    ctx.lineTo(1080 - Math.cos(a) * 190, 380 + cy + Math.sin(a) * 190); ctx.stroke();
  }
  for (const r of [60, 112, 164]) {
    ctx.beginPath(); ctx.arc(1080, 380 + cy, r, Math.PI / 2, Math.PI); ctx.stroke();
  }
}
function drawMirror(t, cx, cy) {
  const mx = 668 - cx, my = 1060 + cy;
  // stand
  ctx.strokeStyle = rgba(PAL.goldDark, .98); ctx.lineWidth = 20; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx - 150, my + 470); ctx.lineTo(mx - 96, my + 330); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx + 150, my + 470); ctx.lineTo(mx + 96, my + 330); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx - 170, my + 478); ctx.lineTo(mx + 170, my + 478); ctx.stroke();
  // ornate oval frame
  const fg2 = ctx.createLinearGradient(mx - 230, my - 420, mx + 230, my + 420);
  fg2.addColorStop(0, '#dcbc7e'); fg2.addColorStop(.5, rgba(PAL.gold, .99)); fg2.addColorStop(1, rgba(PAL.goldDark, .99));
  ctx.fillStyle = fg2;
  ctx.beginPath(); ctx.ellipse(mx, my, 232, 428, 0, 0, 7); ctx.fill();
  // carved beads around the frame
  ctx.fillStyle = rgba(PAL.goldDark, .9);
  for (let i = 0; i < 26; i++) {
    const a = i / 26 * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(mx + Math.cos(a) * 218, my + Math.sin(a) * 414, 11, 0, 7); ctx.fill();
  }
  // crest ornament on top
  ctx.fillStyle = rgba(PAL.gold, .99);
  ctx.beginPath(); ctx.ellipse(mx, my - 452, 44, 34, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(mx, my - 492, 17, 0, 7); ctx.fill();
  // glass
  const gg = ctx.createLinearGradient(mx - 190, my - 380, mx + 190, my + 380);
  gg.addColorStop(0, '#e6f0ea'); gg.addColorStop(.45, rgba(PAL.glass, .99)); gg.addColorStop(1, rgba(PAL.glassDeep, .99));
  ctx.fillStyle = gg;
  ctx.beginPath(); ctx.ellipse(mx, my, 196, 392, 0, 0, 7); ctx.fill();
  // reflection: the same person, standing straighter, golden rim
  ctx.save();
  ctx.beginPath(); ctx.ellipse(mx, my, 196, 392, 0, 0, 7); ctx.clip();
  const breathe = Math.sin(t * 1.1) * 5;
  const rx = mx + 6, ry = my + 60 + breathe;
  // golden aura behind reflection
  const ag = ctx.createRadialGradient(rx, ry - 60, 20, rx, ry - 60, 330);
  ag.addColorStop(0, 'rgba(255,232,180,0.75)'); ag.addColorStop(1, 'rgba(255,232,180,0)');
  ctx.fillStyle = ag; ctx.fillRect(rx - 330, ry - 390, 660, 660);
  // upright torso
  ctx.fillStyle = rgba(PAL.refl, .96);
  ctx.beginPath();
  ctx.moveTo(rx - 84, ry + 300);
  ctx.quadraticCurveTo(rx - 92, ry + 60, rx - 62, ry - 60);
  ctx.quadraticCurveTo(rx - 30, ry - 104, rx + 6, ry - 106);
  ctx.quadraticCurveTo(rx + 52, ry - 104, rx + 74, ry - 52);
  ctx.quadraticCurveTo(rx + 92, ry + 80, rx + 84, ry + 300);
  ctx.closePath(); ctx.fill();
  // head held high
  ctx.fillStyle = '#d9a878';
  ctx.beginPath(); ctx.arc(rx + 2, ry - 168, 52, 0, 7); ctx.fill();
  ctx.fillStyle = '#5c4632';
  ctx.beginPath(); ctx.arc(rx - 2, ry - 186, 50, Math.PI * 1.02, Math.PI * 2.05); ctx.fill();
  // shoulders back, arms open slightly
  ctx.strokeStyle = rgba(PAL.refl, .96); ctx.lineCap = 'round'; ctx.lineWidth = 42;
  ctx.beginPath(); ctx.moveTo(rx - 66, ry - 44);
  ctx.quadraticCurveTo(rx - 140, ry + 60, rx - 128, ry + 178); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(rx + 72, ry - 40);
  ctx.quadraticCurveTo(rx + 142, ry + 66, rx + 132, ry + 182); ctx.stroke();
  ctx.fillStyle = '#d9a878';
  ctx.beginPath(); ctx.arc(rx - 128, ry + 188, 23, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(rx + 132, ry + 192, 23, 0, 7); ctx.fill();
  // golden rim light down one side
  ctx.strokeStyle = 'rgba(255,220,150,0.95)'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(rx + 52, ry - 104);
  ctx.quadraticCurveTo(rx + 92, ry + 80, rx + 84, ry + 300); ctx.stroke();
  // small sprout of light above the reflection's head
  const sway = Math.sin(t * 1.6) * 6;
  ctx.strokeStyle = '#7a9e52'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(rx + 2, ry - 226);
  ctx.quadraticCurveTo(rx + 2 + sway, ry - 262, rx + 4 + sway, ry - 288); ctx.stroke();
  ctx.fillStyle = '#8fb45e';
  ctx.beginPath(); ctx.ellipse(rx - 22 + sway, ry - 292, 30, 15, -.6, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(rx + 30 + sway, ry - 300, 30, 15, .6, 0, 7); ctx.fill();
  // glass sheen diagonal (translucent, no shadowBlur in clip)
  ctx.fillStyle = 'rgba(255,255,255,0.20)';
  ctx.beginPath();
  ctx.moveTo(mx - 190, my + 120); ctx.lineTo(mx - 40, my - 392);
  ctx.lineTo(mx + 60, my - 392); ctx.lineTo(mx - 90, my + 220);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.moveTo(mx + 30, my + 300); ctx.lineTo(mx + 150, my - 300);
  ctx.lineTo(mx + 196, my - 220); ctx.lineTo(mx + 110, my + 340);
  ctx.closePath(); ctx.fill();
  ctx.restore();
  // the real figure, slightly hunched, looking in
  const fx = 372 - cx, fy = 1090 + cy + Math.sin(t * 1.1 + .8) * 4;
  ctx.fillStyle = 'rgba(90,62,38,0.35)';
  ctx.beginPath(); ctx.ellipse(fx, fy + 448, 130, 26, 0, 0, 7); ctx.fill();
  // legs
  ctx.strokeStyle = rgba(PAL.figure, .99); ctx.lineCap = 'round'; ctx.lineWidth = 46;
  ctx.beginPath(); ctx.moveTo(fx - 34, fy + 210); ctx.lineTo(fx - 48, fy + 432); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(fx + 40, fy + 210); ctx.lineTo(fx + 58, fy + 432); ctx.stroke();
  // hunched torso leaning toward the mirror
  ctx.fillStyle = rgba(PAL.figure, .99);
  ctx.beginPath();
  ctx.moveTo(fx - 82, fy + 238);
  ctx.quadraticCurveTo(fx - 96, fy + 40, fx - 30, fy - 62);
  ctx.quadraticCurveTo(fx + 44, fy - 96, fx + 88, fy - 30);
  ctx.quadraticCurveTo(fx + 104, fy + 110, fx + 78, fy + 238);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.figureLite, .9);
  ctx.beginPath();
  ctx.moveTo(fx - 30, fy - 62);
  ctx.quadraticCurveTo(fx + 44, fy - 96, fx + 88, fy - 30);
  ctx.quadraticCurveTo(fx + 60, fy - 6, fx + 6, fy - 22);
  ctx.quadraticCurveTo(fx - 30, fy - 36, fx - 30, fy - 62);
  ctx.closePath(); ctx.fill();
  // head bowed a little, turned to the glass
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.arc(fx + 52, fy - 128, 49, 0, 7); ctx.fill();
  ctx.fillStyle = '#4a382a';
  ctx.beginPath(); ctx.arc(fx + 44, fy - 146, 47, Math.PI * 1.0, Math.PI * 2.02); ctx.fill();
  // one hand raised toward the reflection, almost touching
  ctx.strokeStyle = rgba(PAL.figure, .99); ctx.lineWidth = 40;
  ctx.beginPath(); ctx.moveTo(fx + 78, fy - 6);
  ctx.quadraticCurveTo(fx + 168, fy + 30, fx + 216, fy - 38 + Math.sin(t * 1.1) * 6); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.arc(fx + 222, fy - 44 + Math.sin(t * 1.1) * 6, 23, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.figure, .99); ctx.lineWidth = 40;
  ctx.beginPath(); ctx.moveTo(fx - 72, fy + 10);
  ctx.quadraticCurveTo(fx - 118, fy + 120, fx - 102, fy + 216); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.arc(fx - 100, fy + 226, 22, 0, 7); ctx.fill();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawAttic(t, cx, cy);
  drawMirror(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 668 - cx, 760 + cy, 84, 640 + cy, 'look closer', { size: 38 });
  note(t, 20.0, 26.0, 430 - cx, 960 + cy, 640, 640 + cy, 'steadier than before', { size: 34 });
  note(t, 32.0, 38.0, 700 - cx, 900 + cy, 84, 1080 + cy, 'not your enemy', { size: 36 });
  note(t, 39.0, 46.0, 668 - cx, 620 + cy, 660, 1040 + cy, 'who you are becoming', { size: 34 });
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
