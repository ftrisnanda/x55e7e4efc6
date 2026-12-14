// Slow Fire Makes the Best Bread — film 64 (SERIES 2, batch 5, 15 Dec 2026)
// Bakery: flour-white walls, brick oven glowing amber, a loaf on a wooden
// peel already sliding toward the oven mouth. HOOK: peel already moving,
// oven already lit at t=0.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.922, "You want your life to rise faster, and the waiting is driving you crazy again today."],
  ['v02', 6.5, 4.672, "But watch the baker. She never forces the dough with a hotter, faster fire."],
  ['v03', 13.0, 5.281, "Slow fire gives the crust its color and the crumb its tender, lasting, honest soul."],
  ['v04', 19.5, 5.538, "Your growth works the same way, friend. Heat applied too fast only burns outside."],
  ['v05', 25.0, 5.12, "Trust the quiet hours. Something in you is rising even when nothing looks different."],
  ['v06', 31.0, 4.864, "Do not rush the season that is shaping you. Patience is part of the recipe."],
  ['v07', 37.8, 5.087, "One morning you will open the door and find your life golden, warm, and complete."],
  ['v08', 52.0, 2.859, "Slow fire makes the best bread. Wait well."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#f3e9d7', wallDark: '#e6d5b8', floor: '#a97e56', floorDark: '#8a6543',
  brick: '#b06a4a', brickDark: '#8f5238', mortar: '#d9c4a8',
  mouth: '#2a1a12', flame: '#ff9a3c', flameCore: '#ffd97a', ember: '#e86a2a',
  peel: '#c9a06b', peelDark: '#a67c4c', loaf: '#d9a55c', loafDark: '#b57e3a',
  dough: '#f0dfc0', flour: '#fbf6ea', sack: '#cbb693', skin: '#d9a06b', sleeve: '#7d9b76',
  ink: '#3a2e22', note: '#43351f', mono: '#6b5636', subInk: '#3a2e22', halo: '#f8f1de',
  subBand: 'rgba(248,241,222,0.9)',
};
const MONO_TXT = 'PATIENCE IS THE RECIPE', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 360;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const MOTES = [];
function build() {
  withSeed(64, () => {
    for (let i = 0; i < 30; i++) MOTES.push({ x: rnd(40, 1040), y: rnd(200, 1300), r: rnd(1.6, 3.4), ph: rnd(0, 6.28), sp: rnd(5, 14) });
  });
  window.PL_COUNTS = { bakery: 7, oven: 5, shelves: 9, sacks: 3, peel: 2, loaf: 1, lamp: 2, motes: 7, notes: 4, mono: 1, totalObjects: 52 };
}
function loafShape(x, y, s, col, colDark, cx, cy) {
  const g = ctx.createLinearGradient(x, y - 60 * s, x, y + 40 * s);
  g.addColorStop(0, rgba(col, .99)); g.addColorStop(1, rgba(colDark, .99));
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(x - 118 * s - cx, y + 26 * s + cy);
  ctx.quadraticCurveTo(x - 122 * s - cx, y - 52 * s + cy, x - 40 * s - cx, y - 66 * s + cy);
  ctx.quadraticCurveTo(x + 40 * s - cx, y - 72 * s + cy, x + 104 * s - cx, y - 44 * s + cy);
  ctx.quadraticCurveTo(x + 124 * s - cx, y + 6 * s + cy, x + 112 * s - cx, y + 26 * s + cy);
  ctx.closePath(); ctx.fill();
  // scored slashes
  ctx.strokeStyle = 'rgba(251,240,214,0.9)'; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
  for (const dx of [-58, -8, 44]) {
    ctx.beginPath(); ctx.moveTo(x + dx * s - cx, y - 44 * s + cy);
    ctx.quadraticCurveTo(x + (dx + 22) * s - cx, y - 58 * s + cy, x + (dx + 44) * s - cx, y - 40 * s + cy);
    ctx.stroke();
  }
}
function drawBakery(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.wall, .99)); g.addColorStop(.74, rgba(PAL.wallDark, .99));
  g.addColorStop(.75, rgba(PAL.floor, .99)); g.addColorStop(1, rgba(PAL.floorDark, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // hanging lamp
  ctx.strokeStyle = '#5e4a34'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(300 - cx, 0); ctx.lineTo(300 - cx, 210 + cy); ctx.stroke();
  const lampGlow = ctx.createRadialGradient(300 - cx, 280 + cy, 10, 300 - cx, 280 + cy, 300);
  lampGlow.addColorStop(0, 'rgba(255,226,170,0.55)'); lampGlow.addColorStop(1, 'rgba(255,226,170,0)');
  ctx.fillStyle = lampGlow; ctx.fillRect(0, 0, 620, 600);
  ctx.fillStyle = '#8a4a3c';
  ctx.beginPath(); ctx.moveTo(218 - cx, 286 + cy); ctx.quadraticCurveTo(300 - cx, 196 + cy, 382 - cx, 286 + cy);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#ffe9b8';
  ctx.beginPath(); ctx.arc(300 - cx, 292 + cy, 26, 0, 7); ctx.fill();
  // shelves of loaves, left wall (main layer beside focus)
  for (const sy of [620, 920]) {
    ctx.fillStyle = rgba(PAL.peelDark, .97); ctx.fillRect(36 - cx, sy + cy, 300, 20);
    for (let i = 0; i < 3; i++) {
      loafShape(96 + i * 104, sy - 26, 0.42, i % 2 ? PAL.loaf : '#c98a45', PAL.loafDark, cx, cy);
    }
  }
  // flour sacks bottom left
  for (const [x, y, s] of [[128, 1330, 1.15], [248, 1370, .95]]) {
    ctx.fillStyle = rgba(PAL.sack, .98);
    ctx.beginPath();
    ctx.moveTo(x - 66 * s - cx, y + 120 * s + cy);
    ctx.quadraticCurveTo(x - 76 * s - cx, y - 30 * s + cy, x - 34 * s - cx, y - 66 * s + cy);
    ctx.lineTo(x + 34 * s - cx, y - 66 * s + cy);
    ctx.quadraticCurveTo(x + 76 * s - cx, y - 30 * s + cy, x + 66 * s - cx, y + 120 * s + cy);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = rgba(PAL.flour, .98);
    ctx.beginPath(); ctx.ellipse(x - cx, y - 66 * s + cy, 36 * s, 13 * s, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(122,90,60,0.6)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x - 40 * s - cx, y - 30 * s + cy); ctx.lineTo(x + 40 * s - cx, y - 30 * s + cy); ctx.stroke();
  }
  // floor boards
  ctx.strokeStyle = 'rgba(90,62,38,0.45)'; ctx.lineWidth = 5;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(0, 1490 + i * 110 + cy); ctx.lineTo(1080, 1466 + i * 110 + cy); ctx.stroke();
  }
  // flour dust motes
  for (const m of MOTES) {
    const y = ((m.y + t * m.sp) % 1200 + 1200) % 1200 + 160;
    ctx.globalAlpha = .3 + .45 * Math.abs(Math.sin(t * .8 + m.ph));
    ctx.fillStyle = '#fff8ea';
    ctx.beginPath(); ctx.arc(m.x + Math.sin(t * .5 + m.ph) * 16 - cx, y + cy, m.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawOven(t, cx, cy) {
  // brick oven body, right-centre
  const ox = 430 - cx, oy = 470 + cy;
  const bg = ctx.createLinearGradient(ox, oy, ox + 620, oy + 900);
  bg.addColorStop(0, rgba(PAL.brick, .99)); bg.addColorStop(1, rgba(PAL.brickDark, .99));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(ox, oy + 900);
  ctx.lineTo(ox, oy + 260);
  ctx.quadraticCurveTo(ox + 30, oy + 20, ox + 310, oy);
  ctx.quadraticCurveTo(ox + 590, oy + 20, ox + 620, oy + 260);
  ctx.lineTo(ox + 620, oy + 900);
  ctx.closePath(); ctx.fill();
  // brick courses
  ctx.strokeStyle = rgba(PAL.mortar, .55); ctx.lineWidth = 5;
  for (let r = 0; r < 11; r++) {
    const y = oy + 120 + r * 76;
    ctx.beginPath(); ctx.moveTo(ox + 8, y); ctx.lineTo(ox + 612, y); ctx.stroke();
    for (let cix = 0; cix < 5; cix++) {
      const x = ox + 70 + cix * 124 + (r % 2) * 62;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 76); ctx.stroke();
    }
  }
  // chimney
  ctx.fillStyle = rgba(PAL.brickDark, .99);
  ctx.fillRect(ox + 452, oy - 150, 104, 190);
  ctx.fillStyle = 'rgba(240,235,225,0.75)';
  for (let i = 0; i < 4; i++) {
    const ph = ((t * .16 + i / 4) % 1);
    ctx.globalAlpha = .55 * (1 - ph);
    ctx.beginPath(); ctx.ellipse(ox + 504 + ph * 90, oy - 180 - ph * 170, 30 + ph * 44, 20 + ph * 28, 0, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // arched mouth with fire
  const mx = ox + 310, my = oy + 560;
  const glow = ctx.createRadialGradient(mx, my, 30, mx, my, 430);
  glow.addColorStop(0, 'rgba(255,170,80,0.5)'); glow.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = glow; ctx.fillRect(mx - 430, my - 430, 860, 860);
  ctx.fillStyle = rgba(PAL.mouth, .99);
  ctx.beginPath();
  ctx.moveTo(mx - 228, my + 240);
  ctx.lineTo(mx - 228, my - 60);
  ctx.quadraticCurveTo(mx - 228, my - 250, mx, my - 258);
  ctx.quadraticCurveTo(mx + 228, my - 250, mx + 228, my - 60);
  ctx.lineTo(mx + 228, my + 240);
  ctx.closePath(); ctx.fill();
  // fire glow inside + flames + embers (clipped to mouth, no shadowBlur)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(mx - 228, my + 240); ctx.lineTo(mx - 228, my - 60);
  ctx.quadraticCurveTo(mx - 228, my - 250, mx, my - 258);
  ctx.quadraticCurveTo(mx + 228, my - 250, mx + 228, my - 60);
  ctx.lineTo(mx + 228, my + 240); ctx.closePath(); ctx.clip();
  const fg = ctx.createRadialGradient(mx, my + 190, 20, mx, my + 150, 380);
  fg.addColorStop(0, 'rgba(255,190,100,0.95)'); fg.addColorStop(.55, 'rgba(232,106,42,0.75)'); fg.addColorStop(1, 'rgba(90,40,20,0)');
  ctx.fillStyle = fg; ctx.fillRect(mx - 240, my - 270, 480, 530);
  // hearth floor
  ctx.fillStyle = '#4a2e1e'; ctx.fillRect(mx - 228, my + 196, 456, 48);
  // logs + flames
  ctx.strokeStyle = '#3a2415'; ctx.lineWidth = 26; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx - 150, my + 210); ctx.lineTo(mx + 40, my + 186); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx + 160, my + 212); ctx.lineTo(mx - 30, my + 184); ctx.stroke();
  for (let i = 0; i < 5; i++) {
    const fx = mx - 140 + i * 70, fl = 1 + Math.sin(t * 9 + i * 2.1) * .22 + Math.sin(t * 17 + i) * .1;
    ctx.fillStyle = rgba(PAL.flame, .92);
    ctx.beginPath(); ctx.moveTo(fx, my + 196 - 128 * fl);
    ctx.quadraticCurveTo(fx + 34, my + 130, fx + 24, my + 198);
    ctx.quadraticCurveTo(fx, my + 216, fx - 24, my + 198);
    ctx.quadraticCurveTo(fx - 34, my + 130, fx, my + 196 - 128 * fl); ctx.fill();
    ctx.fillStyle = rgba(PAL.flameCore, .95);
    ctx.beginPath(); ctx.moveTo(fx, my + 196 - 70 * fl);
    ctx.quadraticCurveTo(fx + 19, my + 152, fx + 13, my + 196);
    ctx.quadraticCurveTo(fx, my + 208, fx - 13, my + 196);
    ctx.quadraticCurveTo(fx - 19, my + 152, fx, my + 196 - 70 * fl); ctx.fill();
  }
  // rising sparks
  ctx.fillStyle = 'rgba(255,205,120,0.95)';
  for (let i = 0; i < 12; i++) {
    const ph = ((t * .5 + i / 12) % 1);
    ctx.globalAlpha = 1 - ph;
    ctx.beginPath(); ctx.arc(mx + Math.sin(i * 6.1 + t * 2) * 130 * ph, my + 170 - ph * 330, 4 - ph * 2, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  // arch trim stones
  ctx.strokeStyle = rgba(PAL.mortar, .9); ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(mx - 238, my + 240); ctx.lineTo(mx - 238, my - 60);
  ctx.quadraticCurveTo(mx - 238, my - 262, mx, my - 270);
  ctx.quadraticCurveTo(mx + 238, my - 262, mx + 238, my - 60);
  ctx.lineTo(mx + 238, my + 240); ctx.stroke();
  return { mx, my };
}
function drawPeel(t, cx, cy, mx, my) {
  // peel timeline: slide in 0–8 (loaf pale), withdraw empty 9–14,
  // rest low, slide in empty 38–43, withdraw with golden loaf 44–52.
  const slideIn = (.32 + .68 * ss(seg(t, 0, 8))) * (1 - ss(seg(t, 9, 14)));
  const slideOut = ss(seg(t, 38, 43)) - ss(seg(t, 44, 52));
  const slide = Math.max(slideIn, slideOut);
  const rest = 1 - slide;
  const px = lerp(mx - 60, 470 - cx, rest);
  const py = lerp(my + 168, 1330 + cy, rest) + Math.sin(t * 1.6) * 5 * rest;
  const ang = lerp(-.04, .16, rest);
  ctx.save(); ctx.translate(px, py); ctx.rotate(ang);
  // peel blade + handle
  const pg = ctx.createLinearGradient(-260, 0, 260, 0);
  pg.addColorStop(0, rgba(PAL.peel, .99)); pg.addColorStop(1, rgba(PAL.peelDark, .99));
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.ellipse(-60, 0, 252, 56, 0, 0, 7); ctx.fill();
  ctx.fillRect(120, -17, 560, 34);
  ctx.fillStyle = 'rgba(251,246,234,0.8)';
  ctx.beginPath(); ctx.ellipse(-70, -8, 190, 34, 0, 0, 7); ctx.fill();
  // loaf state: pale dough before, golden after the bake
  const baked = ss(seg(t, 40, 48));
  const hasLoaf = t < 8.6 || t > 43.4;
  if (hasLoaf) {
    const col = baked > .5 ? PAL.loaf : PAL.dough;
    const colD = baked > .5 ? PAL.loafDark : '#d9c096';
    loafShape(-70, -34, 1.28, col, colD, 0, 0);
    if (baked > .5) {
      // steam wisps off the golden loaf
      ctx.strokeStyle = 'rgba(255,250,238,0.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const sx = -150 + i * 80, ph = ((t * .45 + i / 3) % 1);
        ctx.globalAlpha = .7 * (1 - ph);
        ctx.beginPath(); ctx.moveTo(sx, -130 - ph * 60);
        ctx.quadraticCurveTo(sx + 22, -170 - ph * 70, sx - 8, -215 - ph * 80); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }
  }
  ctx.restore();
  // baker hands on the handle, sleeve from bottom right
  const hx = px + Math.cos(ang) * 560, hy = py + Math.sin(ang) * 560;
  ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 86;
  ctx.beginPath(); ctx.moveTo(1160 - cx, hy + 330); ctx.quadraticCurveTo(1050 - cx, hy + 190, hx + 60, hy + 52); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(hx, hy, 54, 42, ang, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(hx - 96, hy - 14, 48, 38, ang, 0, 7); ctx.fill();
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawBakery(t, cx, cy);
  const { mx, my } = drawOven(t, cx, cy);
  drawPeel(t, cx, cy, mx, my);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 740 - cx, 900 + cy, 84, 420 + cy, 'never force the dough', { size: 35 });
  note(t, 20.0, 26.0, 820 - cx, 1080 + cy, 640, 420 + cy, 'slow fire, deep color', { size: 35 });
  note(t, 32.0, 38.0, 560 - cx, 1240 + cy, 84, 1120 + cy, 'rising, even unseen', { size: 36 });
  note(t, 39.0, 46.0, 700 - cx, 760 + cy, 96, 760 + cy, 'patience is the recipe', { size: 34 });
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
