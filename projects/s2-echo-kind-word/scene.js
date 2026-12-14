// The Echo of One Kind Word — film 51 (SERIES 2, batch 3, 15 Dec 2026)
// Morning classroom, soft yellow: a folded paper note floats between the
// desks, echo rings pulsing from it, a hand reaching. HOOK: note already
// mid-air at t=0, hand already reaching. Dark ink notes over light halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.416, "You said one kind word to someone this morning, and you have already forgotten it."],
  ['v02', 6.5, 4.647, "But they have not forgotten. Your words are still sitting warm inside their chest."],
  ['v03', 13.0, 5.802, "A kind word is a paper note passed across a classroom. It keeps traveling, hand to hand."],
  ['v04', 19.0, 5.451, "The person you encouraged today will encourage someone else tomorrow, without even knowing why."],
  ['v05', 25.0, 5.034, "You will never see most of the ripples your kindness makes. That does not make them small."],
  ['v06', 31.0, 5.941, "So speak gently, especially to yourself. Your own heart is listening to every word too."],
  ['v07', 37.0, 5.52, "One honest, warm sentence can carry a stranger through the hardest week of their year."],
  ['v08', 52.0, 1.593, "The echo of one kind word."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wallTop: '#f6dfae', wallBot: '#eed49c', floor: '#c99a63', floorDark: '#b0824e',
  desk: '#a8743f', deskTop: '#c08d52', deskEdge: '#8a5f33', chair: '#7d8a99',
  board: '#3e6b5e', boardFrame: '#8a5f33', chalk: '#f4f1e4',
  winFrame: '#fff6e0', skyTop: '#ffe9b0', skyBot: '#ffd98a',
  paper: '#fffaf0', paperShade: '#f0dfc0', heart: '#d95f4e', heartDark: '#b8483a',
  skin: '#c98d5f', sleeve: '#5e7a8a', book1: '#b8544a', book2: '#4a7a8a', book3: '#7a9a52',
  ring: '#e8a34c', sun: '#ffdf9e',
  ink: '#4a3826', note: '#4a3826', mono: '#8a5a2e', subInk: '#fdf3e0', halo: '#fdf3d8',
  subBand: 'rgba(62,44,26,0.78)',
};
const MONO_TXT = 'KINDNESS ECHOES.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 128;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const DUST = [], DESKNOTES = [];
function build() {
  withSeed(51, () => {
    for (let i = 0; i < 26; i++) DUST.push({ x: rnd(80, 760), y: rnd(240, 1400), r: rnd(1.4, 3.4), ph: rnd(0, 6.28) });
    // small folded notes that appear on desks as kindness spreads
    const spots = [[210, 1246], [520, 1252], [836, 1244], [168, 1496], [540, 1506], [884, 1492]];
    spots.forEach(([x, y], i) => DESKNOTES.push({ x, y, t0: 8 + i * 6.5, rot: rnd(-.3, .3) }));
  });
  window.PL_COUNTS = { classroom: 20, desks: 12, note: 5, rings: 4, hand: 4, desknodes: 6, dust: 26, notes: 4, mono: 1, totalObjects: 56 };
}
function drawRoom(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.wallTop, .98)); g.addColorStop(.62, rgba(PAL.wallBot, .98)); g.addColorStop(1, rgba(PAL.floor, .98));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // floor boards
  ctx.fillStyle = rgba(PAL.floor, .98); ctx.fillRect(0, 1230 + cy, W, 690);
  ctx.strokeStyle = 'rgba(120,80,40,0.45)'; ctx.lineWidth = 4;
  for (const x of [-160, 120, 400, 680, 960, 1240]) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * .55 - cx, 1230 + cy); ctx.lineTo(x - cx, 1920); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(120,80,40,0.3)';
  for (const y of [1360, 1520, 1720]) { ctx.beginPath(); ctx.moveTo(0, y + cy); ctx.lineTo(W, y + cy); ctx.stroke(); }
  // windows left, morning sun
  const WX = 64 - cx, WY = 170 + cy;
  ctx.fillStyle = rgba(PAL.winFrame, .98); ctx.fillRect(WX - 14, WY - 14, 372, 640);
  const wg = ctx.createLinearGradient(WX, WY, WX, WY + 612);
  wg.addColorStop(0, rgba(PAL.skyTop, .98)); wg.addColorStop(1, rgba(PAL.skyBot, .98));
  ctx.fillStyle = wg; ctx.fillRect(WX, WY, 344, 612);
  // sun disc + distant rooftops in window
  ctx.fillStyle = 'rgba(255,244,200,0.95)';
  ctx.beginPath(); ctx.arc(WX + 96, WY + 150, 58, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(214,150,90,0.75)';
  ctx.beginPath();
  ctx.moveTo(WX, WY + 612); ctx.lineTo(WX, WY + 470); ctx.lineTo(WX + 110, WY + 410); ctx.lineTo(WX + 220, WY + 470);
  ctx.lineTo(WX + 290, WY + 430); ctx.lineTo(WX + 344, WY + 480); ctx.lineTo(WX + 344, WY + 612); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.winFrame, .98); ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(WX + 172, WY); ctx.lineTo(WX + 172, WY + 612); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WX, WY + 306); ctx.lineTo(WX + 344, WY + 306); ctx.stroke();
  // light shaft across the room
  const sg = ctx.createLinearGradient(240, 300, 900, 1500);
  sg.addColorStop(0, 'rgba(255,230,160,0.34)'); sg.addColorStop(1, 'rgba(255,230,160,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(78 - cx, 796 + cy); ctx.lineTo(422 - cx, 796 + cy); ctx.lineTo(980 - cx, 1560 + cy); ctx.lineTo(420 - cx, 1560 + cy); ctx.closePath(); ctx.fill();
  // sun patch on floor
  ctx.fillStyle = 'rgba(255,226,150,0.4)';
  ctx.beginPath(); ctx.ellipse(660 - cx, 1500 + cy, 330, 92, -.12, 0, 7); ctx.fill();
  // chalkboard right (main layer), chalk words
  const BX = 640 - cx, BY = 300 + cy;
  ctx.fillStyle = rgba(PAL.boardFrame, .98); ctx.fillRect(BX - 14, BY - 14, 408, 392);
  ctx.fillStyle = rgba(PAL.board, .98); ctx.fillRect(BX, BY, 380, 364);
  ctx.fillStyle = rgba(PAL.chalk, .92); ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
  ctx.font = '600 54px Caveat'; ctx.fillText('be kind', BX + 44, BY + 84);
  ctx.font = '500 40px Caveat'; ctx.globalAlpha = .8;
  ctx.fillText('words travel far', BX + 44, BY + 168);
  ctx.fillText('pass it on →', BX + 44, BY + 240);
  ctx.globalAlpha = 1;
  // chalk heart doodle
  ctx.strokeStyle = rgba(PAL.chalk, .85); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(BX + 300, BY + 300);
  ctx.bezierCurveTo(BX + 258, BY + 252, BX + 300, BY + 216, BX + 300, BY + 252);
  ctx.bezierCurveTo(BX + 300, BY + 216, BX + 342, BY + 252, BX + 300, BY + 300);
  ctx.stroke();
  ctx.fillStyle = rgba(PAL.boardFrame, .98); ctx.fillRect(BX - 14, BY + 378, 408, 16);
  ctx.fillStyle = rgba(PAL.chalk, .95); ctx.fillRect(BX + 60, BY + 368, 44, 10);
  // wall clock top-right
  const CKX = 922 - cx, CKY = 168 + cy;
  ctx.fillStyle = rgba(PAL.paper, .98); ctx.beginPath(); ctx.arc(CKX, CKY, 66, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.deskEdge, .98); ctx.lineWidth = 10;
  ctx.beginPath(); ctx.arc(CKX, CKY, 66, 0, 7); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.ink, .9); ctx.lineWidth = 5;
  for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; ctx.beginPath(); ctx.moveTo(CKX + Math.cos(a) * 50, CKY + Math.sin(a) * 50); ctx.lineTo(CKX + Math.cos(a) * 58, CKY + Math.sin(a) * 58); ctx.stroke(); }
  const mins = 8 * 60 + 5 + t * .5; // 8:05, creeping
  ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(CKX, CKY);
  ctx.lineTo(CKX + Math.cos((mins / 60 % 12) / 12 * 6.283 - 1.571) * 34, CKY + Math.sin((mins / 60 % 12) / 12 * 6.283 - 1.571) * 34); ctx.stroke();
  ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(CKX, CKY);
  ctx.lineTo(CKX + Math.cos((mins % 60) / 60 * 6.283 - 1.571) * 48, CKY + Math.sin((mins % 60) / 60 * 6.283 - 1.571) * 48); ctx.stroke();
  // alphabet cards strip under board
  const cards = ['A', 'B', 'C', 'D', 'E'];
  cards.forEach((ch, i) => {
    const x = 648 + i * 78 - cx, y = 742 + cy;
    ctx.fillStyle = rgba(PAL.paper, .96); ctx.fillRect(x, y, 64, 80);
    ctx.strokeStyle = 'rgba(138,95,51,0.6)'; ctx.lineWidth = 3; ctx.strokeRect(x, y, 64, 80);
    ctx.fillStyle = rgba([PAL.book1, PAL.book2, PAL.book3, PAL.heart, PAL.mono][i], .95);
    ctx.font = '700 46px Caveat'; ctx.textAlign = 'center'; ctx.fillText(ch, x + 32, y + 44);
  });
  ctx.textAlign = 'left';
  for (const d of DUST) {
    ctx.globalAlpha = .18 + .3 * Math.abs(Math.sin(t * .7 + d.ph));
    ctx.fillStyle = rgba(PAL.sun, .95);
    ctx.beginPath(); ctx.arc(d.x + Math.sin(t * .5 + d.ph) * 16 - cx, d.y + Math.cos(t * .4 + d.ph) * 10 + cy, d.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function desk(x, y, s, cx, cy, bookCol) {
  const X = x - cx, Y = y + cy;
  ctx.fillStyle = 'rgba(90,58,28,0.35)';
  ctx.beginPath(); ctx.ellipse(X, Y + 150 * s, 190 * s, 26 * s, 0, 0, 7); ctx.fill();
  // chair back behind desk
  ctx.fillStyle = rgba(PAL.chair, .96);
  ctx.beginPath(); ctx.roundRect(X - 96 * s, Y + 52 * s, 192 * s, 26 * s, 10 * s); ctx.fill();
  ctx.fillRect(X - 88 * s, Y + 52 * s, 16 * s, 104 * s); ctx.fillRect(X + 72 * s, Y + 52 * s, 16 * s, 104 * s);
  // legs
  ctx.fillStyle = rgba(PAL.deskEdge, .98);
  ctx.fillRect(X - 158 * s, Y + 26 * s, 22 * s, 128 * s); ctx.fillRect(X + 136 * s, Y + 26 * s, 22 * s, 128 * s);
  // top (slight trapezoid)
  ctx.fillStyle = rgba(PAL.desk, .98);
  ctx.beginPath();
  ctx.moveTo(X - 196 * s, Y + 34 * s); ctx.lineTo(X - 168 * s, Y - 34 * s); ctx.lineTo(X + 168 * s, Y - 34 * s); ctx.lineTo(X + 196 * s, Y + 34 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.deskTop, .98);
  ctx.beginPath();
  ctx.moveTo(X - 196 * s, Y + 34 * s); ctx.lineTo(X - 168 * s, Y - 34 * s); ctx.lineTo(X + 168 * s, Y - 34 * s); ctx.lineTo(X + 196 * s, Y + 34 * s);
  ctx.lineTo(X + 196 * s, Y + 18 * s); ctx.lineTo(X - 196 * s, Y + 18 * s); ctx.closePath(); ctx.fill();
  // book + pencil on top
  ctx.save(); ctx.translate(X - 84 * s, Y - 12 * s); ctx.rotate(-.08);
  ctx.fillStyle = rgba(bookCol, .97); ctx.beginPath(); ctx.roundRect(-58 * s, -16 * s, 116 * s, 32 * s, 5 * s); ctx.fill();
  ctx.fillStyle = rgba(PAL.paper, .97); ctx.fillRect(-50 * s, -10 * s, 100 * s, 20 * s);
  ctx.restore();
  ctx.strokeStyle = rgba(PAL.heart, .95); ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(X + 60 * s, Y + 2 * s); ctx.lineTo(X + 128 * s, Y - 14 * s); ctx.stroke();
}
function smallNote(x, y, rot, s, cx, cy) {
  ctx.save(); ctx.translate(x - cx, y + cy); ctx.rotate(rot); ctx.scale(s, s);
  ctx.fillStyle = rgba(PAL.paper, .98);
  ctx.beginPath(); ctx.roundRect(-44, -30, 88, 60, 6); ctx.fill();
  ctx.strokeStyle = rgba(PAL.paperShade, .98); ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(-44, -30); ctx.lineTo(0, 6); ctx.lineTo(44, -30); ctx.stroke();
  ctx.fillStyle = rgba(PAL.heart, .95);
  ctx.beginPath();
  ctx.moveTo(0, 22); ctx.bezierCurveTo(-20, 4, -6, -12, 0, 2); ctx.bezierCurveTo(6, -12, 20, 4, 0, 22);
  ctx.fill();
  ctx.restore();
}
function drawDesks(t, cx, cy) {
  desk(216, 1286, .82, cx, cy, PAL.book2);
  desk(540, 1296, .86, cx, cy, PAL.book1);
  desk(864, 1286, .82, cx, cy, PAL.book3);
  desk(190, 1546, 1.08, cx, cy, PAL.book3);
  desk(556, 1562, 1.14, cx, cy, PAL.book2);
  desk(902, 1546, 1.08, cx, cy, PAL.book1);
  for (const n of DESKNOTES) {
    const p = ss(seg(t, n.t0, n.t0 + 1.2)); if (p <= 0) continue;
    ctx.globalAlpha = p;
    smallNote(n.x, n.y - (1 - p) * 26, n.rot, .9, cx, cy);
    ctx.globalAlpha = 1;
  }
}
function drawFocus(t, cx, cy) {
  // the folded note, already mid-air between the desks at t=0,
  // drifting slowly toward the reaching hand, echo rings pulsing out
  const drift = eio(seg(t, 0, 58));
  const NX = 486 + drift * 128 + Math.sin(t * 1.1) * 10 - cx;
  const NY = 942 + Math.sin(t * 1.6) * 16 - drift * 30 + cy;
  // echo rings
  for (let k = 0; k < 4; k++) {
    const ph = ((t * .22 + k / 4) % 1);
    ctx.strokeStyle = `rgba(232,163,76,${(1 - ph) * .5})`;
    ctx.lineWidth = 5 - ph * 3;
    ctx.beginPath(); ctx.ellipse(NX, NY, 90 + ph * 330, 62 + ph * 228, -.1, 0, 7); ctx.stroke();
  }
  // warm glow
  const gg = ctx.createRadialGradient(NX, NY, 10, NX, NY, 300);
  gg.addColorStop(0, 'rgba(255,205,110,0.5)'); gg.addColorStop(1, 'rgba(255,205,110,0)');
  ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(NX, NY, 300, 0, 7); ctx.fill();
  // sparkle motes around note
  withSeed(511, () => {
    for (let i = 0; i < 14; i++) {
      const a = rnd(0, 6.28), r = rnd(130, 250);
      const tw = .35 + .65 * Math.abs(Math.sin(t * 2.2 + i * 1.7));
      ctx.globalAlpha = tw * .8;
      star(NX + Math.cos(a) * r, NY + Math.sin(a) * r * .72, rnd(7, 13), PAL.ring, .9);
    }
  });
  ctx.globalAlpha = 1;
  // THE NOTE — big folded paper with a heart, gentle tilt
  ctx.save(); ctx.translate(NX, NY); ctx.rotate(-.12 + Math.sin(t * 1.3) * .05);
  ctx.fillStyle = 'rgba(120,80,40,0.28)';
  ctx.beginPath(); ctx.ellipse(10, 118, 150, 24, 0, 0, 7); ctx.fill();
  const pg = ctx.createLinearGradient(-150, -110, 150, 110);
  pg.addColorStop(0, rgba(PAL.paper, .99)); pg.addColorStop(1, rgba(PAL.paperShade, .99));
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.roundRect(-152, -108, 304, 216, 14); ctx.fill();
  ctx.strokeStyle = 'rgba(190,150,95,0.8)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.roundRect(-152, -108, 304, 216, 14); ctx.stroke();
  // fold lines (envelope flap)
  ctx.strokeStyle = 'rgba(200,160,105,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-152, -108); ctx.lineTo(0, 18); ctx.lineTo(152, -108); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-152, 108); ctx.lineTo(-30, 6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(152, 108); ctx.lineTo(30, 6); ctx.stroke();
  // handwritten lines peeking under flap
  ctx.strokeStyle = 'rgba(120,90,60,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-104 + i * 14, 52 + i * 24);
    ctx.quadraticCurveTo(0, 44 + i * 24, 104 - i * 20, 52 + i * 24);
    ctx.stroke();
  }
  // heart seal, gently beating
  const beat = 1 + .07 * Math.sin(t * 3.4) * Math.sin(t * 1.7);
  ctx.save(); ctx.translate(0, 14); ctx.scale(beat, beat);
  ctx.fillStyle = rgba(PAL.heart, .98);
  ctx.beginPath();
  ctx.moveTo(0, 44); ctx.bezierCurveTo(-52, 6, -26, -38, 0, -12); ctx.bezierCurveTo(26, -38, 52, 6, 0, 44);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.beginPath(); ctx.ellipse(-16, -12, 10, 6, -.6, 0, 7); ctx.fill();
  ctx.restore();
  ctx.restore();
  // reaching hand from the right, fingers open toward the note
  const reach = Math.sin(t * 1.1) * 8;
  const HX = 856 + reach - cx, HY = 918 + Math.sin(t * 1.6 + .6) * 10 + cy;
  ctx.strokeStyle = rgba(PAL.sleeve, .98); ctx.lineWidth = 92; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(1150 - cx, 1010 + cy); ctx.quadraticCurveTo(1000 - cx, 960 + cy, HX + 66, HY + 26); ctx.stroke();
  ctx.fillStyle = rgba(PAL.paper, .98); // cuff
  ctx.beginPath(); ctx.ellipse(HX + 78, HY + 30, 34, 52, .7, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(HX, HY, 62, 48, -.35, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineWidth = 21;
  const fingers = [[-52, -34, -118, -58], [-60, -12, -132, -18], [-58, 12, -126, 22], [-44, 34, -102, 58]];
  for (const [x0, y0, x1, y1] of fingers) {
    ctx.beginPath(); ctx.moveTo(HX + x0, HY + y0);
    ctx.quadraticCurveTo(HX + (x0 + x1) / 2, HY + (y0 + y1) / 2 - 8, HX + x1, HY + y1); ctx.stroke();
  }
  ctx.lineWidth = 23; // thumb
  ctx.beginPath(); ctx.moveTo(HX - 18, HY + 42); ctx.quadraticCurveTo(HX - 66, HY + 74, HX - 104, HY + 66); ctx.stroke();
}
function star(x, y, r, col, a) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = rgba(col, a);
  ctx.beginPath();
  for (let k = 0; k < 8; k++) {
    const ang = k * Math.PI / 4, rr = k % 2 ? r * .32 : r;
    k ? ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawRoom(t, cx, cy);
  drawDesks(t, cx, cy);
  drawFocus(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 540 - cx, 830 + cy, 120, 700, 'one kind word', { size: 34 });
  note(t, 20.0, 26.0, 620 - cx, 1000 + cy, 700, 1120, 'still warm in their chest', { size: 32 });
  note(t, 32.0, 38.0, 470 - cx, 1050 + cy, 96, 1160, 'hand to hand', { size: 34 });
  note(t, 38.0, 45.0, 540 - cx, 760 + cy, 640, 620, 'ripples you will never see', { size: 32 });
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
