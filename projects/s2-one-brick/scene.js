// One Brick at a Time — film 53 (SERIES 2, batch 3, 15 Dec 2026)
// Construction site at sunrise, brick red + gold dust. HOOK: trowel
// already smoothing mortar at t=0, brick already in hand above the wall.
// Dark ink notes over light halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.562, "You keep staring at the whole wall you still have to build, and it overwhelms you."],
  ['v02', 6.5, 4.777, "But nobody builds a wall all at once. Walls are built one brick at a time."],
  ['v03', 13.0, 5.696, "This brick, right here, placed well today, is the only job that matters now, friend."],
  ['v04', 19.0, 6.123, "Yesterday's bricks are already holding strong. Tomorrow's bricks can wait until tomorrow morning comes."],
  ['v05', 25.6, 4.982, "A cathedral, a cottage, a life you are proud of, all rose the same slow way."],
  ['v06', 31.0, 4.565, "So stop counting how far the wall still has to go. Count this one brick."],
  ['v07', 37.0, 4.052, "Lay it true, lay it with care, and trust the wall to grow around it."],
  ['v08', 52.0, 1.155, "One brick at a time."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#f2b880', skyMid: '#f7cf9a', skyBot: '#fbe3b8', sun: '#fff3cf',
  ground: '#d9b078', groundDark: '#c39a5e', sand: '#e8c890',
  brick: '#b8543e', brickDark: '#9c4230', brickHi: '#cc6a4e', mortar: '#e2d0ac',
  wood: '#a8743f', woodDark: '#8a5f33', steel: '#7d8a99', steelDark: '#5e6a78',
  skin: '#a8703f', glove: '#c9a13c', sleeve: '#4a6a7a', bucket: '#5e6a78',
  crane: '#8a5a44', string: '#f4f1e4',
  ink: '#4a2c1c', note: '#4a2c1c', mono: '#8a4a2e', subInk: '#fdf3e0', halo: '#fdf0d8',
  subBand: 'rgba(62,36,22,0.78)',
};
const MONO_TXT = 'ONE BRICK. TODAY.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const DUST = [], NEWBRICKS = [];
// wall geometry
const WALL_X = 196, WALL_BASE = 1446, BW = 118, BH = 54, GAP = 9, ROWS = 8;
function build() {
  withSeed(53, () => {
    for (let i = 0; i < 30; i++) DUST.push({ x: rnd(60, 1020), y: rnd(300, 1500), r: rnd(1.4, 3.6), ph: rnd(0, 6.28) });
  });
  // bricks that join the top row as the film goes (left of focus, then right)
  const topY = WALL_BASE - ROWS * (BH + GAP);
  NEWBRICKS.push({ col: 0, t0: 10 }, { col: 1, t0: 17 }, { col: 4, t0: 30 });
  window.PL_COUNTS = { site: 18, wall: 40, focusBrick: 4, hands: 6, crane: 6, dust: 30, notes: 4, mono: 1, totalObjects: 57 };
}
function brickAt(x, y, shade, cx, cy) {
  const g = ctx.createLinearGradient(x - cx, y + cy, x - cx, y + BH + cy);
  g.addColorStop(0, rgba(shade, .99)); g.addColorStop(1, rgba(PAL.brickDark, .99));
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(x - cx, y + cy, BW, BH, 5); ctx.fill();
  ctx.fillStyle = 'rgba(255,220,190,0.35)';
  ctx.fillRect(x - cx + 4, y + cy + 3, BW - 8, 7);
  ctx.fillStyle = 'rgba(90,40,26,0.35)';
  ctx.fillRect(x - cx + 4, y + cy + BH - 9, BW - 8, 6);
}
function drawSite(t, cx, cy) {
  const rise = ss(seg(t, 0, 60));
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(mixc(PAL.skyTop, '#f7c890', rise), .99));
  g.addColorStop(.5, rgba(PAL.skyMid, .99));
  g.addColorStop(.78, rgba(PAL.skyBot, .99));
  g.addColorStop(1, rgba(PAL.ground, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun rising left, gold haze
  const sunY = 560 - rise * 190;
  const sg = ctx.createRadialGradient(238 - cx, sunY + cy, 30, 238 - cx, sunY + cy, 620);
  sg.addColorStop(0, 'rgba(255,240,200,0.85)'); sg.addColorStop(.25, 'rgba(255,214,150,0.4)'); sg.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = rgba(PAL.sun, .98);
  ctx.beginPath(); ctx.arc(238 - cx, sunY + cy, 74, 0, 7); ctx.fill();
  // distant rooftops + half-built frames
  ctx.fillStyle = 'rgba(196,130,84,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 1250 + cy); ctx.lineTo(0, 1130 + cy); ctx.lineTo(120 - cx, 1060 + cy); ctx.lineTo(250 - cx, 1130 + cy);
  ctx.lineTo(250 - cx, 1250 + cy); ctx.lineTo(700 - cx, 1250 + cy); ctx.lineTo(700 - cx, 1100 + cy);
  ctx.lineTo(830 - cx, 1030 + cy); ctx.lineTo(960 - cx, 1100 + cy); ctx.lineTo(1080, 1100 + cy); ctx.lineTo(1080, 1250 + cy);
  ctx.closePath(); ctx.fill();
  // crane silhouette right, load swaying gently
  const CRX = 952 - cx;
  ctx.strokeStyle = rgba(PAL.crane, .9); ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(CRX, 1446 + cy); ctx.lineTo(CRX, 330 + cy); ctx.stroke();
  ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(CRX - 430, 352 + cy); ctx.lineTo(CRX + 96, 352 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(CRX, 300 + cy); ctx.lineTo(CRX - 430, 352 + cy); ctx.moveTo(CRX, 300 + cy); ctx.lineTo(CRX + 96, 352 + cy); ctx.stroke();
  ctx.lineWidth = 6;
  for (let i = 0; i < 9; i++) { const y = 400 + i * 118; ctx.beginPath(); ctx.moveTo(CRX - 26, y + cy); ctx.lineTo(CRX + 26, y + 58 + cy); ctx.stroke(); }
  const sway = Math.sin(t * .8) * 16;
  ctx.strokeStyle = 'rgba(90,58,40,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(CRX - 330, 352 + cy); ctx.lineTo(CRX - 330 + sway, 640 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.wood, .95);
  ctx.fillRect(CRX - 330 + sway - 86, 640 + cy, 172, 20);
  for (let i = 0; i < 3; i++) brickAt(CRX - 330 + sway - 80 + i * 56, 592 + cy, PAL.brick, 0, 0);
  // ground: sand, planks, shadows
  ctx.fillStyle = rgba(PAL.ground, .99); ctx.fillRect(0, 1446 + cy, W, 474);
  ctx.fillStyle = rgba(PAL.sand, .8);
  ctx.beginPath(); ctx.ellipse(540 - cx, 1520 + cy, 560, 90, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.wood, .96);
  for (const [px, py, a] of [[150, 1620, .06], [820, 1660, -.05], [480, 1760, .03]]) {
    ctx.save(); ctx.translate(px - cx, py + cy); ctx.rotate(a);
    ctx.fillRect(-210, -17, 420, 34);
    ctx.fillStyle = rgba(PAL.woodDark, .9); ctx.fillRect(-210, 8, 420, 9);
    ctx.fillStyle = rgba(PAL.wood, .96);
    ctx.restore();
  }
  // brick stack left, mortar bucket right, wheelbarrow
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3 - (r === 3 ? 1 : 0); c++)
    brickAt(66 + c * (BW * .62) + (r % 2) * 20, 1406 - r * (BH * .8), PAL.brick, cx, cy);
  const BKX = 118 - cx, BKY = 1506 + cy;
  ctx.fillStyle = rgba(PAL.bucket, .98);
  ctx.beginPath(); ctx.moveTo(BKX - 74, BKY); ctx.lineTo(BKX + 74, BKY); ctx.lineTo(BKX + 56, BKY + 118); ctx.lineTo(BKX - 56, BKY + 118); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.mortar, .98);
  ctx.beginPath(); ctx.ellipse(BKX, BKY + 4, 70, 17, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.steelDark, .95); ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(BKX, BKY - 6, 66, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  // scaffold poles flanking the wall
  ctx.strokeStyle = rgba(PAL.steelDark, .9); ctx.lineWidth = 11;
  for (const sx of [150, 930]) {
    ctx.beginPath(); ctx.moveTo(sx - cx, 760 + cy); ctx.lineTo(sx - cx, 1460 + cy); ctx.stroke();
  }
  ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(150 - cx, 1180 + cy); ctx.lineTo(930 - cx, 1180 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.wood, .95); ctx.fillRect(120 - cx, 1462 + cy, 840, 20);
  for (const d of DUST) {
    ctx.globalAlpha = .2 + .35 * Math.abs(Math.sin(t * .7 + d.ph));
    ctx.fillStyle = 'rgba(255,226,160,0.95)';
    ctx.beginPath(); ctx.arc(d.x + Math.sin(t * .5 + d.ph) * 18 - cx, d.y + Math.cos(t * .35 + d.ph) * 12 + cy, d.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // dawn birds
  ctx.strokeStyle = 'rgba(120,70,44,0.8)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const bx = ((i * 300 + t * 26) % 1300) - 110 - cx, by = 300 + i * 56 + Math.sin(t * 2 + i * 2) * 10 + cy;
    const flap = Math.sin(t * 7 + i * 1.8) * 9;
    ctx.beginPath(); ctx.moveTo(bx - 20, by + flap); ctx.quadraticCurveTo(bx, by - 8, bx, by);
    ctx.quadraticCurveTo(bx, by - 8, bx + 20, by + flap); ctx.stroke();
  }
}
function drawWall(t, cx, cy) {
  // mortar bed behind bricks
  const topY = WALL_BASE - ROWS * (BH + GAP);
  ctx.fillStyle = rgba(PAL.mortar, .95);
  ctx.fillRect(WALL_X - 12 - cx, topY - 8 + cy, 6 * (BW + GAP) + 16, ROWS * (BH + GAP) + 8);
  const shades = [PAL.brick, PAL.brickHi, '#c05a42', PAL.brick];
  withSeed(531, () => {
    for (let r = 0; r < ROWS; r++) {
      const y = WALL_BASE - (r + 1) * (BH + GAP) + GAP;
      const off = (r % 2) * (BW / 2);
      for (let c = -1; c < 6; c++) {
        const x = WALL_X + c * (BW + GAP) + off;
        if (x < WALL_X - 40 || x + BW > WALL_X + 6 * (BW + GAP) + 30) continue;
        if (r === ROWS - 1) {
          // top row: cols 2,3 already laid; focus brick is col 3's neighbour slot handled in focus;
          // cols 0,1,4,5 arrive over time; col 2 present from start
          if (c === 3) continue; // focus brick slot (being laid)
          if (c !== 2) {
            const nb = NEWBRICKS.find(n => n.col === c);
            if (!nb) continue;
            const p = ss(seg(t, nb.t0, nb.t0 + 1.4));
            if (p <= 0) continue;
            ctx.globalAlpha = p;
            brickAt(x, y - (1 - p) * 60, shades[(r + c + 6) % 4], cx, cy);
            ctx.globalAlpha = 1;
            continue;
          }
        }
        brickAt(x, y, shades[Math.floor(rnd(0, 4))], cx, cy);
      }
    }
  });
  // string line across the top row, level bubble
  const lineY = topY + 6;
  ctx.strokeStyle = 'rgba(244,241,228,0.95)'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(150 - cx, lineY + cy); ctx.lineTo(930 - cx, lineY + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.steelDark, .98);
  ctx.beginPath(); ctx.roundRect(806 - cx, lineY - 14 + cy, 92, 26, 8); ctx.fill();
  ctx.fillStyle = 'rgba(190,230,170,0.95)';
  ctx.beginPath(); ctx.roundRect(830 - cx, lineY - 8 + cy, 44, 14, 7); ctx.fill();
  ctx.fillStyle = 'rgba(90,140,70,0.95)';
  ctx.beginPath(); ctx.arc(852 - cx + Math.sin(t * 1.7) * 3, lineY - 1 + cy, 6, 0, 7); ctx.fill();
}
function drawFocus(t, cx, cy) {
  const topY = WALL_BASE - ROWS * (BH + GAP);
  const slotX = WALL_X + 3 * (BW + GAP); // focus brick slot, top row col 3
  const slotY = topY + GAP;
  // mortar bed being smoothed on the slot
  const smooth = .5 + .5 * Math.sin(t * 2.4);
  ctx.fillStyle = rgba(PAL.mortar, .99);
  ctx.beginPath();
  ctx.moveTo(slotX - cx, slotY + BH + cy);
  ctx.quadraticCurveTo(slotX + BW / 2 - cx, slotY + BH - 26 - smooth * 8 + cy, slotX + BW - cx, slotY + BH + cy);
  ctx.closePath(); ctx.fill();
  // THE BRICK in hand, hovering, settling true near the end
  const settle = ss(seg(t, 40, 48));
  const hover = (1 - settle) * (46 + Math.sin(t * 1.5) * 7);
  const BX = slotX - cx, BY = slotY - hover + cy;
  ctx.fillStyle = 'rgba(120,70,40,0.30)';
  ctx.beginPath(); ctx.ellipse(BX + BW / 2, slotY + BH + 14 + cy, BW * .55, 13, 0, 0, 7); ctx.fill();
  brickAt(BX + cx, BY - cy, PAL.brickHi, cx, cy);
  // mortar squeeze-out when it settles
  if (settle > .6) {
    ctx.fillStyle = rgba(PAL.mortar, .95);
    const sq = (settle - .6) / .4;
    ctx.beginPath(); ctx.ellipse(BX + 16, BY + BH + 2, 20 * sq, 7 * sq, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(BX + BW - 16, BY + BH + 2, 20 * sq, 7 * sq, 0, 0, 7); ctx.fill();
  }
  // hand gripping the brick from above (glove)
  const HX = BX + BW / 2, HY = BY - 6;
  ctx.strokeStyle = rgba(PAL.sleeve, .98); ctx.lineWidth = 56; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(HX + 215, HY - 285); ctx.quadraticCurveTo(HX + 130, HY - 170, HX + 44, HY - 44); ctx.stroke();
  ctx.fillStyle = rgba(PAL.glove, .99);
  ctx.beginPath(); ctx.ellipse(HX + 6, HY - 26, 62, 40, -.25, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.glove, .99); ctx.lineWidth = 24;
  for (let f = 0; f < 4; f++) {
    ctx.beginPath(); ctx.moveTo(HX - 40 + f * 27, HY - 40);
    ctx.quadraticCurveTo(HX - 46 + f * 27, HY + 6, HX - 34 + f * 27, HY + 30); ctx.stroke();
  }
  ctx.lineWidth = 26;
  ctx.beginPath(); ctx.moveTo(HX + 52, HY - 34); ctx.quadraticCurveTo(HX + 76, HY + 2, HX + 60, HY + 34); ctx.stroke();
  // trowel hand from the left, smoothing the mortar bed (already moving at t=0)
  const tx = slotX - 120 + smooth * 130 - cx, ty = slotY + BH - 30 + cy;
  ctx.strokeStyle = rgba(PAL.sleeve, .98); ctx.lineWidth = 52;
  ctx.beginPath(); ctx.moveTo(tx - 255, ty - 215); ctx.quadraticCurveTo(tx - 150, ty - 130, tx - 40, ty - 40); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(tx - 24, ty - 30, 46, 34, -.5, 0, 7); ctx.fill();
  // trowel: handle + flat blade riding the mortar
  ctx.strokeStyle = rgba(PAL.woodDark, .99); ctx.lineWidth = 17;
  ctx.beginPath(); ctx.moveTo(tx - 30, ty - 42); ctx.lineTo(tx + 6, ty - 16); ctx.stroke();
  ctx.fillStyle = rgba(PAL.steel, .99);
  ctx.beginPath();
  ctx.moveTo(tx - 66, ty + 12); ctx.lineTo(tx + 74, ty + 12); ctx.lineTo(tx + 30, ty - 22); ctx.lineTo(tx - 22, ty - 22);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.mortar, .9);
  ctx.beginPath(); ctx.ellipse(tx + 4, ty + 10, 52, 8, 0, 0, 7); ctx.fill();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSite(t, cx, cy);
  drawWall(t, cx, cy);
  drawFocus(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 400 - cx, 980 + cy, 84, 760, 'nobody builds it all at once', { size: 32 });
  note(t, 20.0, 26.0, 620 - cx, 900 + cy, 700, 700, 'this brick, today', { size: 34 });
  note(t, 32.0, 38.0, 540 - cx, 1060 + cy, 120, 1220, 'lay it true', { size: 34 });
  note(t, 38.0, 45.0, 640 - cx, 960 + cy, 720, 1150, 'trust the wall', { size: 34 });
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
  ctx.shadowColor = rgba('#2a160c', .9); ctx.shadowBlur = 10;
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
