// Quiet Rooms, Loud Dreams — film 48 (SERIES 2, batch 2, 14 Dec 2026)
// Tungsten garage at night, a kid painting a big cardboard rocket.
// HOOK: rocket already built and standing at t=0, kid already painting.
// Palette: warm browns + cardboard + tungsten amber + painted red/teal.
// Pale ink notes over dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 6.378, "Nobody claps for the dreams you keep building quietly in small rooms long after midnight tonight."],
  ['v02', 6.5, 5.487, "No audience, no spotlight, just you, some cardboard, a lamp, and a stubborn little hope."],
  ['v03', 13.0, 5.945, "But every loud future you admire started somewhere quiet, cramped, and completely unglamorous."],
  ['v04', 19.0, 5.395, "Great things are rarely born on big stages. They are born on cold garage floors."],
  ['v05', 25.0, 4.267, "The world does not need to see it yet for it to be completely, quietly real."],
  ['v06', 31.0, 5.161, "Keep painting the stars nobody else can see. Keep building what only you believe in."],
  ['v07', 37.0, 5.227, "One day that quiet little room will open, and the loud dream will finally walk out."],
  ['v08', 52.0, 2.107, "Quiet rooms. Loud dreams."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wallTop: '#4a3626', wallBot: '#2c1e14', floor: '#3a2a1c', floorTop: '#54402c',
  shelf: '#33241a', box: '#a67c52', boxDark: '#8a6540', tape: '#c9a877',
  card: '#c49a68', cardDark: '#a67c52', cardHi: '#dcb98a',
  paintRed: '#c9553e', paintTeal: '#2e7d7b', paintGold: '#e8b64c', paintWhite: '#f2ead8',
  lamp: '#ffd98a', night: '#1c2742', moon: '#e8e2cc',
  skin: '#a06a42', hair: '#241812', shirt: '#b5542e', pants: '#3a4a5e',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#fdf3e0', halo: '#1c120a',
  subBand: 'rgba(28,18,10,0.78)',
};
const MONO_TXT = 'BUILT IN THE QUIET.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 470;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const STARS = [], DUST = [];
function build() {
  withSeed(48, () => {
    for (let i = 0; i < 30; i++) STARS.push({ x: rnd(300, 800), y0: rnd(700, 1400), sp: rnd(10, 30), ph: rnd(0, 6.28), r: rnd(2, 5) });
    for (let i = 0; i < 24; i++) DUST.push({ x: rnd(80, 1000), y: rnd(300, 1500), r: rnd(1.2, 3), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { garage: 16, rocket: 14, kid: 8, stars: 30, dust: 24, notes: 4, mono: 1, totalObjects: 60 };
}
function star(x, y, r, col, a) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = rgba(col, a);
  ctx.beginPath();
  for (let k = 0; k < 10; k++) {
    const ang = k * Math.PI / 5 - Math.PI / 2, rr = k % 2 ? r * .45 : r;
    k ? ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function drawGarage(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.wallTop, .98)); g.addColorStop(1, rgba(PAL.wallBot, .98));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // wall planks
  ctx.strokeStyle = 'rgba(20,12,6,0.35)'; ctx.lineWidth = 3;
  for (let x = 90; x < W; x += 118) { ctx.beginPath(); ctx.moveTo(x - cx, 0); ctx.lineTo(x - cx, 1480 + cy); ctx.stroke(); }
  // floor
  ctx.fillStyle = rgba(PAL.floor, .98); ctx.fillRect(0, 1480 + cy, W, 440);
  ctx.fillStyle = rgba(PAL.floorTop, .98); ctx.fillRect(0, 1480 + cy, W, 16);
  ctx.strokeStyle = 'rgba(20,12,6,0.4)';
  for (const x of [-100, 220, 540, 860, 1180]) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * .5 - cx, 1480 + cy); ctx.lineTo(x - cx, 1920); ctx.stroke(); }
  // window top-right with moon (main layer, beside focus)
  const WX = 800 - cx, WY = 150 + cy;
  ctx.fillStyle = rgba(PAL.shelf, .97); ctx.fillRect(WX - 12, WY - 12, 224, 284);
  ctx.fillStyle = rgba(PAL.night, .97); ctx.fillRect(WX, WY, 200, 260);
  ctx.fillStyle = rgba(PAL.moon, .95); ctx.beginPath(); ctx.arc(WX + 138, WY + 70, 30, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.night, .97); ctx.beginPath(); ctx.arc(WX + 122, WY + 60, 26, 0, 7); ctx.fill();
  withSeed(481, () => { ctx.fillStyle = 'rgba(242,234,216,0.85)'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(WX + rnd(12, 188), WY + rnd(12, 248), rnd(1.2, 2.4), 0, 7); ctx.fill(); } });
  ctx.strokeStyle = rgba(PAL.shelf, .97); ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(WX + 100, WY); ctx.lineTo(WX + 100, WY + 260); ctx.moveTo(WX, WY + 130); ctx.lineTo(WX + 200, WY + 130); ctx.stroke();
  // shelves left with boxes + jars
  ctx.fillStyle = rgba(PAL.shelf, .97); ctx.fillRect(44 - cx, 430 + cy, 250, 700);
  const boxAt = (x, y, w, h, c) => {
    ctx.fillStyle = rgba(c, .96); ctx.fillRect(x - cx, y + cy, w, h);
    ctx.fillStyle = rgba(PAL.tape, .8); ctx.fillRect(x + w / 2 - 7 - cx, y + cy, 14, h);
    ctx.strokeStyle = 'rgba(60,40,20,0.5)'; ctx.lineWidth = 2.4; ctx.strokeRect(x - cx, y + cy, w, h);
  };
  boxAt(64, 470, 96, 84, PAL.box); boxAt(172, 492, 104, 62, PAL.boxDark);
  boxAt(70, 700, 120, 96, PAL.boxDark); boxAt(196, 728, 84, 68, PAL.box);
  boxAt(64, 930, 100, 88, PAL.box); boxAt(176, 956, 102, 62, PAL.boxDark);
  for (const y of [554, 796, 1018]) { ctx.fillStyle = rgba(PAL.floorTop, .97); ctx.fillRect(44 - cx, y + cy, 250, 14); }
  withSeed(482, () => {
    const cols = [PAL.paintRed, PAL.paintTeal, PAL.paintGold, PAL.paintWhite];
    for (let i = 0; i < 6; i++) {
      const x = 76 + i * 36 - cx;
      ctx.fillStyle = rgba(cols[i % 4], .92); ctx.beginPath(); ctx.roundRect(x, 596 + cy, 26, 44, 5); ctx.fill();
      ctx.fillStyle = rgba(PAL.shelf, .95); ctx.fillRect(x + 3, 588 + cy, 20, 10);
    }
  });
  // star poster top-left wall
  ctx.fillStyle = rgba(PAL.paintWhite, .92); ctx.fillRect(96 - cx, 150 + cy, 190, 240);
  ctx.fillStyle = rgba(PAL.night, .95); ctx.fillRect(108 - cx, 162 + cy, 166, 190);
  star(160 - cx, 220 + cy, 17, PAL.paintGold, .95); star(228 - cx, 268 + cy, 12, PAL.paintWhite, .9);
  star(176 - cx, 316 + cy, 10, PAL.paintWhite, .85);
  ctx.fillStyle = rgba(PAL.paintRed, .95);
  ctx.beginPath(); ctx.ellipse(232 - cx, 330 + cy, 26, 13, -.5, 0, 7); ctx.fill();
  // string lights across the top
  ctx.strokeStyle = 'rgba(20,12,6,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-10, 96 + cy);
  ctx.quadraticCurveTo(540 - cx, 210 + cy, 1090, 84 + cy); ctx.stroke();
  for (let i = 0; i < 11; i++) {
    const u = i / 10, x = lerp(-10, 1090, u) - cx * u, y = (1 - u) * (1 - u) * 96 + 2 * (1 - u) * u * 210 + u * u * 84 + cy;
    const tw = .75 + .25 * Math.sin(t * 2.4 + i * 1.7);
    const gg = ctx.createRadialGradient(x, y + 16, 2, x, y + 16, 44);
    gg.addColorStop(0, `rgba(255,217,138,${.5 * tw})`); gg.addColorStop(1, 'rgba(255,217,138,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(x, y + 16, 44, 0, 7); ctx.fill();
    ctx.fillStyle = rgba(PAL.lamp, .97); ctx.beginPath(); ctx.arc(x, y + 16, 8, 0, 7); ctx.fill();
  }
  // hanging work lamp, warm pool of light on the rocket
  const flick = .94 + .06 * Math.sin(t * 11) * Math.sin(t * 4.7);
  const gg = ctx.createRadialGradient(560 - cx, 760 + cy, 60, 560 - cx, 760 + cy, 720);
  gg.addColorStop(0, `rgba(255,190,100,${.30 * flick})`); gg.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
  // dust motes in the lamplight
  for (const d of DUST) {
    ctx.globalAlpha = .18 + .25 * Math.abs(Math.sin(t * .7 + d.ph));
    ctx.fillStyle = rgba(PAL.lamp, .9);
    ctx.beginPath(); ctx.arc(d.x + Math.sin(t * .5 + d.ph) * 14 - cx, d.y + cy, d.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawRocket(t, cx, cy) {
  const RX = 560 - cx, baseY = 1500 + cy, topY = 560 + cy;
  // soft shadow
  ctx.fillStyle = 'rgba(10,6,3,0.45)';
  ctx.beginPath(); ctx.ellipse(RX, baseY + 26, 250, 34, 0, 0, 7); ctx.fill();
  // fins (painted red cardboard)
  for (const side of [-1, 1]) {
    ctx.fillStyle = rgba(PAL.paintRed, .97);
    ctx.beginPath();
    ctx.moveTo(RX + side * 92, baseY - 330);
    ctx.quadraticCurveTo(RX + side * 235, baseY - 190, RX + side * 228, baseY - 6);
    ctx.lineTo(RX + side * 92, baseY - 6);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.moveTo(RX + side * 92, baseY - 330);
    ctx.quadraticCurveTo(RX + side * 160, baseY - 200, RX + side * 150, baseY - 6);
    ctx.lineTo(RX + side * 92, baseY - 6); ctx.closePath(); ctx.fill();
  }
  // body: cardboard cylinder with tape seams
  const bg = ctx.createLinearGradient(RX - 110, 0, RX + 110, 0);
  bg.addColorStop(0, rgba(PAL.cardDark, .98)); bg.addColorStop(.42, rgba(PAL.cardHi, .98));
  bg.addColorStop(.75, rgba(PAL.card, .98)); bg.addColorStop(1, rgba(PAL.cardDark, .98));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(RX - 108, baseY); ctx.lineTo(RX - 108, topY + 190);
  ctx.quadraticCurveTo(RX, topY + 130, RX + 108, topY + 190);
  ctx.lineTo(RX + 108, baseY); ctx.closePath(); ctx.fill();
  // nose cone painted teal
  ctx.fillStyle = rgba(PAL.paintTeal, .97);
  ctx.beginPath();
  ctx.moveTo(RX - 108, topY + 196);
  ctx.quadraticCurveTo(RX - 60, topY + 40, RX, topY - 46);
  ctx.quadraticCurveTo(RX + 60, topY + 40, RX + 108, topY + 196);
  ctx.quadraticCurveTo(RX, topY + 150, RX - 108, topY + 196);
  ctx.closePath(); ctx.fill();
  star(RX, topY + 66, 30, PAL.paintGold, .97);
  // painted bands + tape seams
  ctx.fillStyle = rgba(PAL.paintRed, .92); ctx.fillRect(RX - 108, baseY - 120, 216, 40);
  ctx.fillStyle = rgba(PAL.paintTeal, .9); ctx.fillRect(RX - 108, baseY - 392, 216, 30);
  ctx.strokeStyle = rgba(PAL.tape, .75); ctx.lineWidth = 7;
  for (const y of [topY + 330, topY + 560, baseY - 240]) { ctx.beginPath(); ctx.moveTo(RX - 108, y); ctx.lineTo(RX + 108, y); ctx.stroke(); }
  // round window with a painted Earth + stars
  ctx.fillStyle = rgba(PAL.paintGold, .97); ctx.beginPath(); ctx.arc(RX, topY + 440, 66, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.night, .98); ctx.beginPath(); ctx.arc(RX, topY + 440, 54, 0, 7); ctx.fill();
  ctx.fillStyle = rgba('#4a90c9', .95); ctx.beginPath(); ctx.arc(RX - 8, topY + 452, 26, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.leaf || '#5c8f52', .95);
  ctx.beginPath(); ctx.ellipse(RX - 18, topY + 442, 13, 8, .5, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(RX + 4, topY + 462, 10, 7, -.4, 0, 7); ctx.fill();
  star(RX + 30, topY + 408, 9, PAL.paintWhite, .95); star(RX - 34, topY + 486, 7, PAL.paintGold, .9);
  // painted stars appearing as she paints (some already there at t=0)
  const painted = [[-58, 640], [52, 700], [-40, 790], [60, 850], [-62, 910], [30, 960]];
  painted.forEach(([dx, dy], i) => {
    const p = ss(seg(t, i * 7 - 4, i * 7 + 2));
    if (p > 0) star(RX + dx, topY + dy, 21 * p, i % 2 ? PAL.paintWhite : PAL.paintGold, .95);
  });
  // hand-lettered name on the body
  ctx.save(); ctx.translate(RX + 64, topY + 620); ctx.rotate(Math.PI / 2);
  ctx.font = '700 34px Caveat'; ctx.textAlign = 'center'; ctx.fillStyle = rgba(PAL.paintRed, .92);
  ctx.fillText('HOPE-1', 0, 0); ctx.restore();
  // dream stars rising off the rocket, stronger late
  const dream = .35 + .65 * ss(seg(t, 31, 48));
  for (const s of STARS) {
    const y = 1500 - ((1500 - s.y0 + t * s.sp) % 900) + cy;
    ctx.globalAlpha = dream * (.35 + .5 * Math.abs(Math.sin(t * 1.6 + s.ph)));
    star(s.x - cx + Math.sin(t * .8 + s.ph) * 18, y, s.r * 2.2, PAL.paintGold, .95);
  }
  ctx.globalAlpha = 1;
}
function drawKid(t, cx, cy) {
  // kneeling kid painting the rocket's lower stars, brush arm moving
  const KX = 330 - cx, KY = 1508 + cy;
  ctx.fillStyle = 'rgba(10,6,3,0.4)';
  ctx.beginPath(); ctx.ellipse(KX + 30, KY + 16, 150, 24, 0, 0, 7); ctx.fill();
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  // kneeling legs
  ctx.strokeStyle = rgba(PAL.pants, .97); ctx.lineWidth = 40;
  ctx.beginPath(); ctx.moveTo(KX, KY - 120); ctx.lineTo(KX - 66, KY - 16); ctx.lineTo(KX - 140, KY - 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(KX + 16, KY - 116); ctx.lineTo(KX + 84, KY - 60); ctx.lineTo(KX + 92, KY - 4); ctx.stroke();
  // torso leaning toward the rocket
  ctx.fillStyle = rgba(PAL.shirt, .97);
  ctx.beginPath();
  ctx.moveTo(KX - 52, KY - 116); ctx.lineTo(KX + 6, KY - 300);
  ctx.lineTo(KX + 78, KY - 282); ctx.lineTo(KX + 58, KY - 104);
  ctx.closePath(); ctx.fill();
  // head + hair bun
  const hx = KX + 52, hy = KY - 348;
  ctx.fillStyle = rgba(PAL.skin, .97); ctx.beginPath(); ctx.arc(hx, hy, 44, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.hair, .97);
  ctx.beginPath(); ctx.arc(hx - 10, hy - 12, 43, Math.PI * .9, Math.PI * 2.05); ctx.lineTo(hx + 34, hy - 16); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(hx - 46, hy - 30, 19, 0, 7); ctx.fill();
  // painting arm: reaches to the rocket, brush dabbing in small circles
  const dab = Math.sin(t * 2.6), dab2 = Math.cos(t * 2.6);
  const handX = KX + 196 + dab * 16, handY = KY - 238 + dab2 * 20;
  ctx.strokeStyle = rgba(PAL.skin, .97); ctx.lineWidth = 30;
  ctx.beginPath(); ctx.moveTo(KX + 56, KY - 272);
  ctx.quadraticCurveTo(KX + 140, KY - 300, handX, handY); ctx.stroke();
  // brush with gold paint
  ctx.strokeStyle = rgba(PAL.boxDark, .97); ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(handX - 26, handY + 20); ctx.lineTo(handX + 30, handY - 24); ctx.stroke();
  ctx.fillStyle = rgba(PAL.paintGold, .97);
  ctx.beginPath(); ctx.ellipse(handX + 36, handY - 28, 13, 8, -.7, 0, 7); ctx.fill();
  // resting arm + paint pots on the floor
  ctx.strokeStyle = rgba(PAL.skin, .95); ctx.lineWidth = 28;
  ctx.beginPath(); ctx.moveTo(KX + 30, KY - 262); ctx.quadraticCurveTo(KX + 86, KY - 170, KX + 118, KY - 96); ctx.stroke();
  const pot = (x, col) => {
    ctx.fillStyle = rgba(PAL.paintWhite, .95); ctx.beginPath(); ctx.roundRect(x - cx, KY - 44, 52, 46, 7); ctx.fill();
    ctx.fillStyle = rgba(col, .97); ctx.beginPath(); ctx.ellipse(x + 26 - cx, KY - 42, 23, 8, 0, 0, 7); ctx.fill();
  };
  pot(452, PAL.paintGold); pot(516, PAL.paintRed); pot(388, PAL.paintTeal);
  // spare cardboard + scissors on the floor right
  ctx.save(); ctx.translate(856 - cx, KY - 30); ctx.rotate(-.08);
  ctx.fillStyle = rgba(PAL.card, .95); ctx.fillRect(-110, -58, 220, 116);
  ctx.strokeStyle = rgba(PAL.cardDark, .9); ctx.lineWidth = 3; ctx.strokeRect(-110, -58, 220, 116);
  star(0, 0, 30, PAL.paintGold, .85); ctx.restore();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawGarage(t, cx, cy);
  drawRocket(t, cx, cy);
  drawKid(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 640 - cx, 700 + cy, 760, 560, 'no spotlight needed', { size: 32 });
  note(t, 20.0, 26.0, 470 - cx, 1230 + cy, 110, 1180, 'born on garage floors', { size: 32 });
  note(t, 32.0, 38.0, 600 - cx, 1050 + cy, 730, 980, 'stars only she can see', { size: 32 });
  note(t, 38.0, 45.0, 560 - cx, 600 + cy, 720, 500, 'the loud dream', { size: 32 });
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
