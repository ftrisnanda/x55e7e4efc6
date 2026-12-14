// Build Your Own Table — film 70 (SERIES 2, batch 6, 15 Dec 2026)
// Wood workshop, honey light + sawdust: hands already pressing a
// mortise-and-tenon joint together on the workbench. HOOK complete at t=0.
// Warm light scene: dark ink notes/end card, pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.812, "Maybe nobody saved you a seat. Maybe every door you knocked on stayed closed."],
  ['v02', 6.5, 3.968, "That is not the end of your story. That is your invitation to build."],
  ['v03', 12.0, 5.448, "In the workshop, nobody waits for permission. They measure, they cut, they join the wood."],
  ['v04', 19.0, 4.926, "Piece by piece, a table appears where there was only lumber and sawdust before."],
  ['v05', 25.5, 5.072, "So build your own table, friend. Start your thing, open your door, gather your people."],
  ['v06', 32.5, 4.331, "The seat you create yourself will always fit you better than borrowed chairs."],
  ['v07', 38.5, 4.434, "And one day, someone standing outside will find a place because you built one."],
  ['v08', 52.0, 2.92, "If there is no seat for you, build your own table."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#e6c491', wallDark: '#cfa96e', peg: '#b98d58',
  bench: '#8a5f3a', benchDark: '#6e4a2c', wood: '#c98f52', woodLite: '#e0aa68',
  woodDark: '#9e6c38', grain: 'rgba(120,76,36,0.55)', skin: '#c98f6a',
  sleeve: '#7a4a3a', steel: '#9aa4ac', steelDark: '#6e787f', red: '#b04a3a',
  ink: '#3a2a1a', note: '#3c2c1c', mono: '#6e4a2c', subInk: '#fdf6e8', halo: '#f8ecd2',
  subBand: 'rgba(56,38,22,0.86)',
};
const MONO_TXT = 'BUILD YOUR OWN TABLE', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { workshop: 1, pegboardTools: 7, window: 1, lamp: 1, bench: 1, joint: 1, hands: 2, chair: 1, lumber: 5, shavings: 10, dust: 30, notes: 4, mono: 1, totalObjects: 56 };
}
function grainLines(x, y, w, h, n, cx, cy) {
  ctx.strokeStyle = PAL.grain; ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const gy = y + (i + .5) * h / n + cy;
    ctx.beginPath(); ctx.moveTo(x - cx + 8, gy);
    ctx.quadraticCurveTo(x + w / 2 - cx, gy + Math.sin(i * 2.7) * 6, x + w - cx - 8, gy);
    ctx.stroke();
  }
}
function drawWorkshop(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, '#f0d4a0'); g.addColorStop(.6, PAL.wall); g.addColorStop(1, PAL.wallDark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // pegboard with hanging tools (main layer, beside focus)
  ctx.fillStyle = rgba(PAL.peg, .85);
  ctx.fillRect(56 - cx, 420 + cy, 968, 520);
  ctx.strokeStyle = 'rgba(110,74,44,0.7)'; ctx.lineWidth = 6;
  ctx.strokeRect(56 - cx, 420 + cy, 968, 520);
  ctx.fillStyle = 'rgba(110,74,44,0.55)';
  for (let r = 0; r < 8; r++) for (let c = 0; c < 16; c++) {
    ctx.beginPath(); ctx.arc(96 + c * 60 - cx, 462 + r * 60 + cy, 5, 0, 7); ctx.fill();
  }
  // hand saw
  ctx.save(); ctx.translate(196 - cx, 560 + cy); ctx.rotate(.06);
  ctx.fillStyle = rgba(PAL.steel, .98);
  ctx.beginPath(); ctx.moveTo(-96, -34); ctx.lineTo(120, -20); ctx.lineTo(120, 26); ctx.lineTo(-96, 44);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.steelDark, .9); ctx.lineWidth = 4;
  ctx.beginPath();
  for (let i = 0; i < 12; i++) { ctx.moveTo(-88 + i * 18, 42 - i * 1.4); ctx.lineTo(-79 + i * 18, 56 - i * 1.4); }
  ctx.stroke();
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.beginPath(); ctx.ellipse(-128, 4, 40, 52, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.peg, .95);
  ctx.beginPath(); ctx.ellipse(-128, 4, 20, 30, 0, 0, 7); ctx.fill();
  ctx.restore();
  // hammer
  ctx.save(); ctx.translate(430 - cx, 580 + cy); ctx.rotate(-.1);
  ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(-13, -30, 26, 190);
  ctx.fillStyle = rgba(PAL.steelDark, .99); ctx.fillRect(-58, -84, 116, 56);
  ctx.beginPath(); ctx.moveTo(58, -84); ctx.quadraticCurveTo(112, -70, 104, -18);
  ctx.lineTo(78, -24); ctx.quadraticCurveTo(80, -52, 58, -56); ctx.closePath(); ctx.fill();
  ctx.restore();
  // try square
  ctx.save(); ctx.translate(610 - cx, 540 + cy);
  ctx.fillStyle = rgba(PAL.steel, .98); ctx.fillRect(-14, -90, 28, 220);
  ctx.fillStyle = rgba(PAL.woodDark, .99); ctx.fillRect(-70, 96, 140, 34);
  ctx.restore();
  // chisels row
  for (let i = 0; i < 4; i++) {
    const chx = 740 + i * 66 - cx, chy = 500 + cy;
    ctx.fillStyle = rgba(PAL.wood, .99);
    ctx.beginPath(); ctx.ellipse(chx, chy, 17, 52, 0, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.steel, .98); ctx.fillRect(chx - 9, chy + 48, 18, 86);
    ctx.fillStyle = rgba(PAL.steelDark, .95);
    ctx.beginPath(); ctx.moveTo(chx - 9, chy + 134); ctx.lineTo(chx + 9, chy + 134); ctx.lineTo(chx, chy + 156);
    ctx.closePath(); ctx.fill();
  }
  // wrench + level
  ctx.save(); ctx.translate(240 - cx, 830 + cy); ctx.rotate(.5);
  ctx.fillStyle = rgba(PAL.steelDark, .98); ctx.fillRect(-13, -80, 26, 190);
  ctx.beginPath(); ctx.arc(0, -96, 34, Math.PI * .25, Math.PI * 1.75); ctx.lineTo(0, -96); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.fillStyle = rgba(PAL.red, .92); ctx.fillRect(430 - cx, 806 + cy, 300, 40);
  ctx.fillStyle = '#cfe8d8'; ctx.fillRect(548 - cx, 814 + cy, 64, 24);
  ctx.strokeStyle = 'rgba(90,40,30,0.8)'; ctx.lineWidth = 4;
  ctx.strokeRect(430 - cx, 806 + cy, 300, 40);
  // window right with honey light + shaft
  const wx = 872 - cx, wy = 300 + cy;
  const wg = ctx.createRadialGradient(wx, wy, 20, wx, wy, 360);
  wg.addColorStop(0, 'rgba(255,238,196,0.95)'); wg.addColorStop(1, 'rgba(255,238,196,0)');
  ctx.fillStyle = wg; ctx.fillRect(wx - 360, wy - 360, 720, 720);
  ctx.fillStyle = '#f7e3ae'; ctx.fillRect(wx - 104, wy - 130, 208, 260);
  ctx.strokeStyle = rgba(PAL.benchDark, .95); ctx.lineWidth = 15;
  ctx.strokeRect(wx - 104, wy - 130, 208, 260);
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(wx, wy - 130); ctx.lineTo(wx, wy + 130);
  ctx.moveTo(wx - 104, wy); ctx.lineTo(wx + 104, wy); ctx.stroke();
  const sg = ctx.createLinearGradient(wx, wy, 420 - cx, 1400 + cy);
  sg.addColorStop(0, 'rgba(255,234,186,0.40)'); sg.addColorStop(1, 'rgba(255,234,186,0.04)');
  ctx.fillStyle = sg;
  ctx.beginPath();
  ctx.moveTo(wx - 90, wy + 120); ctx.lineTo(wx + 90, wy + 60);
  ctx.lineTo(640 - cx, 1480 + cy); ctx.lineTo(300 - cx, 1520 + cy);
  ctx.closePath(); ctx.fill();
  // hanging lamp left
  ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(196 - cx, 0); ctx.lineTo(196 - cx, 252 + cy); ctx.stroke();
  const lg = ctx.createRadialGradient(196 - cx, 320 + cy, 8, 196 - cx, 320 + cy, 210);
  lg.addColorStop(0, 'rgba(255,224,160,0.8)'); lg.addColorStop(1, 'rgba(255,224,160,0)');
  ctx.fillStyle = lg; ctx.fillRect(-14 - cx, 110 + cy, 420, 420);
  ctx.fillStyle = '#5c6e5a';
  ctx.beginPath(); ctx.moveTo(116 - cx, 322 + cy); ctx.lineTo(196 - cx, 238 + cy);
  ctx.lineTo(276 - cx, 322 + cy); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9b0';
  ctx.beginPath(); ctx.arc(196 - cx, 330 + cy, 25, 0, 7); ctx.fill();
  // sawdust motes in the light
  ctx.fillStyle = 'rgba(255,242,214,0.9)';
  for (let i = 0; i < 30; i++) {
    const ph = (hash(i * 6.3) + t * .014 * (1 + hash(i))) % 1;
    const x = 800 - ph * 460 + Math.sin(t * .8 + i * 2.2) * 36 + (hash(i * 4.1) - .5) * 260 - cx;
    const y = 360 + ph * 1020 + Math.cos(t * .6 + i * 1.7) * 24 + cy;
    ctx.globalAlpha = .22 + .58 * Math.abs(Math.sin(t * 1.5 + i * 2.3));
    ctx.beginPath(); ctx.arc(x, y, 3.1, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // floor
  const fg = ctx.createLinearGradient(0, 1560, 0, 1920);
  fg.addColorStop(0, '#b98d58'); fg.addColorStop(1, '#96703f');
  ctx.fillStyle = fg; ctx.fillRect(0, 1560 + cy, W, 380);
  ctx.strokeStyle = 'rgba(110,74,44,0.5)'; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.moveTo(0, 1620 + i * 72 + cy); ctx.lineTo(1080, 1620 + i * 72 + cy); ctx.stroke();
  }
  // finished chair waiting at the left (the seat you built)
  const chx = 168 - cx, chy = 1470 + cy;
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.fillRect(chx - 92, chy - 330, 24, 330); ctx.fillRect(chx + 68, chy - 330, 24, 330);
  ctx.fillRect(chx - 92, chy - 330, 184, 30); ctx.fillRect(chx - 92, chy - 238, 184, 26);
  ctx.fillStyle = rgba(PAL.wood, .99);
  ctx.fillRect(chx - 112, chy - 96, 224, 34);
  grainLines(chx - 112, chy - 96, 224, 34, 2, 0, 0);
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.fillRect(chx - 100, chy - 62, 24, 190); ctx.fillRect(chx + 76, chy - 62, 24, 190);
  ctx.fillRect(chx - 100, chy + 60, 200, 18);
  // lumber stack right
  for (let i = 0; i < 5; i++) {
    const lx = 824 - cx + (i % 2) * 14, ly = 1420 + cy - i * 52;
    ctx.fillStyle = i % 2 ? rgba(PAL.woodLite, .99) : rgba(PAL.wood, .99);
    ctx.fillRect(lx, ly, 230, 46);
    ctx.strokeStyle = 'rgba(110,74,44,0.65)'; ctx.lineWidth = 4;
    ctx.strokeRect(lx, ly, 230, 46);
    grainLines(lx, ly, 230, 46, 2, 0, 0);
  }
}
function drawBench(t, cx, cy) {
  // workbench
  const by = 1330 + cy;
  ctx.fillStyle = rgba(PAL.bench, .99);
  ctx.fillRect(120 - cx, by, 840, 64);
  grainLines(120, by - cy, 840, 64, 3, cx, cy);
  ctx.fillStyle = rgba(PAL.benchDark, .99);
  ctx.fillRect(160 - cx, by + 64, 54, 300); ctx.fillRect(866 - cx, by + 64, 54, 300);
  ctx.fillRect(160 - cx, by + 280, 760, 34);
  // tabletop planks resting on the bench behind the joint
  for (let i = 0; i < 3; i++) {
    const py = by - 118 + i * 40;
    ctx.fillStyle = i % 2 ? rgba(PAL.woodLite, .99) : rgba(PAL.wood, .99);
    ctx.fillRect(210 - cx, py, 660, 36);
    ctx.strokeStyle = 'rgba(110,74,44,0.6)'; ctx.lineWidth = 3.4;
    ctx.strokeRect(210 - cx, py, 660, 36);
    grainLines(210, py - cy, 660, 36, 2, cx, cy);
  }
  // THE joint: leg piece with mortise (left) + apron tenon sliding in (right)
  const jy = 1160 + cy;
  const slide = (Math.sin(t * .9) * .5 + .5);           // 0..1 slow press loop
  const gap = 64 * (1 - slide * .82);                    // never fully closed on screen
  // leg (vertical post) with dark mortise slot
  ctx.fillStyle = rgba(PAL.wood, .99);
  ctx.fillRect(330 - cx, jy - 190, 128, 360);
  ctx.strokeStyle = 'rgba(110,74,44,0.7)'; ctx.lineWidth = 5;
  ctx.strokeRect(330 - cx, jy - 190, 128, 360);
  grainLines(330, jy - 190 - cy, 128, 360, 6, cx, cy);
  ctx.fillStyle = '#5c3d20';
  ctx.fillRect(414 - cx, jy - 52, 44, 104);
  // apron beam with tenon tongue
  const ax = 458 + gap - cx;
  ctx.fillStyle = rgba(PAL.woodLite, .99);
  ctx.fillRect(ax + 92, jy - 78, 330, 156);
  ctx.strokeStyle = 'rgba(110,74,44,0.7)'; ctx.lineWidth = 5;
  ctx.strokeRect(ax + 92, jy - 78, 330, 156);
  grainLines(ax + 92 + cx, jy - 78 - cy, 330, 156, 4, cx, cy);
  ctx.fillStyle = rgba(PAL.wood, .99);
  ctx.fillRect(ax, jy - 46, 96, 92);
  ctx.strokeRect(ax, jy - 46, 96, 92);
  // pencil layout marks on the leg
  ctx.strokeStyle = 'rgba(70,50,34,0.85)'; ctx.lineWidth = 3.4;
  ctx.beginPath(); ctx.moveTo(346 - cx, jy - 120); ctx.lineTo(442 - cx, jy - 120);
  ctx.moveTo(346 - cx, jy + 120); ctx.lineTo(442 - cx, jy + 120); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(394 - cx, jy - 150); ctx.lineTo(394 - cx, jy - 96); ctx.stroke();
  // sawdust puff where the joint seats
  if (slide > .86) {
    const pp = (slide - .86) / .14;
    ctx.fillStyle = `rgba(240,214,170,${.75 * (1 - pp)})`;
    for (let i = 0; i < 10; i++) {
      const a = hash(i * 3.3) * Math.PI * 2;
      const r = 16 + pp * 66;
      ctx.beginPath();
      ctx.arc(458 - cx + Math.cos(a) * r, jy + Math.sin(a) * r * .7, 5 + pp * 6, 0, 7);
      ctx.fill();
    }
  }
  // hands: left hand braces the leg, right hand presses the apron
  const press = Math.sin(t * .9) * 8;
  // left arm + hand on leg
  ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 62;
  ctx.beginPath(); ctx.moveTo(150 - cx, jy + 210);
  ctx.quadraticCurveTo(250 - cx, jy + 90, 322 - cx, jy + 16); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(338 - cx, jy + 8, 34, 52, .25, 0, 7); ctx.fill();
  for (let f = 0; f < 4; f++) {
    ctx.beginPath(); ctx.ellipse(362 - cx, jy - 34 + f * 27, 15, 21, .35, 0, 7); ctx.fill();
  }
  // right arm + hand pressing apron end
  ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineWidth = 62;
  ctx.beginPath(); ctx.moveTo(990 - cx, jy + 230);
  ctx.quadraticCurveTo(930 - cx, jy + 96, ax + 408, jy + 22 + press * .3); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(ax + 420, jy + 14 + press * .3, 34, 54, -.2, 0, 7); ctx.fill();
  for (let f = 0; f < 4; f++) {
    ctx.beginPath(); ctx.ellipse(ax + 398, jy - 30 + f * 27 + press * .3, 15, 21, -.3, 0, 7); ctx.fill();
  }
  // wood shavings curls on bench + floor
  ctx.strokeStyle = 'rgba(240,214,170,0.95)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) {
    const sx = 220 + hash(i * 7.7) * 640 - cx;
    const sy = (i < 6 ? by - 14 : 1700 + hash(i * 3.1) * 90) + cy;
    ctx.beginPath(); ctx.arc(sx, sy, 13 + hash(i) * 9, hash(i * 2) * 3, hash(i * 2) * 3 + 4.2); ctx.stroke();
  }
  // glue bottle + tape measure on the bench
  ctx.fillStyle = '#e8e2d2';
  ctx.beginPath(); ctx.ellipse(806 - cx, by - 52, 34, 52, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.red, .95);
  ctx.beginPath(); ctx.moveTo(788 - cx, by - 96); ctx.lineTo(806 - cx, by - 138); ctx.lineTo(824 - cx, by - 96);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#e8b34b';
  ctx.beginPath(); ctx.ellipse(262 - cx, by - 34, 46, 36, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#4a3826';
  ctx.beginPath(); ctx.arc(262 - cx, by - 34, 17, 0, 7); ctx.fill();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawWorkshop(t, cx, cy);
  drawBench(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 470 - cx, 1160 + cy, 84, 640 + cy, 'measure, cut, join', { size: 35 });
  note(t, 20.0, 26.0, 540 - cx, 1250 + cy, 640, 640 + cy, 'piece by piece', { size: 37 });
  note(t, 32.0, 38.0, 394 - cx, 1040 + cy, 84, 1080 + cy, 'your own table', { size: 37 });
  note(t, 39.0, 46.0, 168 - cx, 1180 + cy, 660, 1040 + cy, 'a seat for someone else', { size: 34 });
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
