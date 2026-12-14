// Burn the Old Map — film 45 (SERIES 2, batch 1, 14 Dec 2026)
// A charcoal study at night: a big parchment map held toward the fireplace,
// its right edge already curling in flame, the burn front creeping left
// across the old route as embers rise. Compass waiting on the desk.
// HOOK RULE (series 2): scene COMPLETE at t=0 — map already curling in the
// fire, embers already glowing. No fade-in from empty.
// Palette: charcoal + orange firelight + parchment + brass.
// Notes/mono/end-card/subtitles: PALE ink over dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.949, 'That old map you keep unfolding every night? It only leads back to who you were.'],
  ['v02', 6.5, 4.987, 'You keep tracing roads you have already outgrown, hoping they will feel like home again.'],
  ['v03', 13.0, 4.565, 'But you cannot reach a brand new life by following directions to your old one.'],
  ['v04', 19.0, 4.287, 'Some of those plans were made by a version of you who knew so much less.'],
  ['v05', 25.0, 4.392, 'So let the fire take the one route that keeps pulling you backwards into yesterday.'],
  ['v06', 31.0, 4.515, 'What burns tonight is not your future. What burns is only the way back.'],
  ['v07', 37.0, 4.797, 'Walk unmapped for a little while, and trust the compass you carry inside your chest.'],
  ['v08', 52.0, 1.106, 'Burn the old map.'],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 },
  { t: 4.0, type: 'ember' },
  { t: 9.0, type: 'pencil' },
  { t: 14.0, type: 'ember' },
  { t: 20.0, type: 'pencil' },
  { t: 26.0, type: 'ember' },
  { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' },
  { t: 42.0, type: 'ember' },
  { t: 47.0, type: 'ember' },
  { t: 58.5, type: 'page' },
];

const PAL = {
  wallTop: '#33291f', wallBot: '#191310',
  shelf: '#241a12', shelfEdge: '#3a2a1a',
  bookA: '#7a3a2e', bookB: '#3a5a6e', bookC: '#6e5a2e', bookD: '#4a6e4a', bookE: '#5a3a6e',
  night: '#1a2438', moon: '#e8e2cc',
  brick: '#4a3226', brickDark: '#38241a', firebox: '#120a06',
  flameOut: '#e86a1e', flameMid: '#f29a2e', flameIn: '#ffd76a', ember: '#ffb84a',
  log: '#3a2416', logEnd: '#6e4a2e',
  parch: '#e8d9b0', parchDark: '#d9c48e', inkMap: '#6e5230', route: '#a03a2e',
  char: '#1c1410', charEdge: '#f26a1e',
  desk: '#2e2016', deskTop: '#453322',
  brass: '#c99a3a', brassHi: '#e8c96a', compassFace: '#f2ead8', needle: '#a03a2e',
  candle: '#e8dcc2',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#f2ead8', halo: '#120a06',
};

const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));

const EMBERS = [], BOOKS = [];
function build() {
  withSeed(45, () => {
    for (let i = 0; i < 42; i++) EMBERS.push({ x: rnd(560, 980), y0: rnd(900, 1400), sp: rnd(46, 110), ph: rnd(0, 6.28), r: rnd(1.6, 4.2) });
    const cols = [PAL.bookA, PAL.bookB, PAL.bookC, PAL.bookD, PAL.bookE];
    for (let row = 0; row < 3; row++) {
      let x = 66;
      while (x < 300) {
        const w = rnd(20, 34), h = rnd(96, 128);
        BOOKS.push({ x, y: 470 + row * 168, w, h, c: cols[Math.floor(rnd(0, 5))] });
        x += w + rnd(2, 7);
      }
    }
  });
  window.PL_COUNTS = { far: 6, mid: 8, main: 34, fg: 2, embers: 42, notes: 4, mono: 1, totalObjects: 58 };
}
// burn front: x of the flame line on the map, creeping left all film
function burnX(t) { return lerp(742, 330, eio(seg(t, 0, 56))); }

// ---------- charcoal study wall + window + bookshelf ----------
function drawRoom(t, cx, cy) {
  const wg = ctx.createLinearGradient(0, 0, 0, 1920);
  wg.addColorStop(0, rgba(PAL.wallTop, .97));
  wg.addColorStop(1, rgba(PAL.wallBot, .97));
  ctx.fillStyle = wg; ctx.fillRect(0, 0, W, H);
  // window top-left, night + moon (main layer: beside the focus)
  const WX = 84 - cx, WY = 120 + cy;
  ctx.fillStyle = rgba(PAL.shelfEdge, .97);
  ctx.fillRect(WX - 12, WY - 12, 252, 332);
  ctx.fillStyle = rgba(PAL.night, .97);
  ctx.fillRect(WX, WY, 228, 308);
  ctx.fillStyle = rgba(PAL.moon, .95);
  ctx.beginPath(); ctx.arc(WX + 158, WY + 84, 34, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.night, .97);
  ctx.beginPath(); ctx.arc(WX + 140, WY + 72, 30, 0, 7); ctx.fill();
  withSeed(451, () => {
    ctx.fillStyle = 'rgba(242,234,216,0.8)';
    for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.arc(WX + rnd(14, 214), WY + rnd(14, 294), rnd(1.2, 2.4), 0, 7); ctx.fill(); }
  });
  ctx.strokeStyle = rgba(PAL.shelfEdge, .97); ctx.lineWidth = 10;
  ctx.beginPath(); ctx.moveTo(WX + 114, WY); ctx.lineTo(WX + 114, WY + 308);
  ctx.moveTo(WX, WY + 154); ctx.lineTo(WX + 228, WY + 154); ctx.stroke();
  // bookshelf left, three rows
  ctx.fillStyle = rgba(PAL.shelf, .97);
  ctx.fillRect(52 - cx, 452 + cy, 272, 520);
  for (const b of BOOKS) {
    ctx.fillStyle = rgba(b.c, .95);
    ctx.fillRect(b.x - cx, b.y + cy - b.h + 118, b.w, b.h);
    ctx.fillStyle = 'rgba(242,234,216,0.35)';
    ctx.fillRect(b.x - cx + 3, b.y + cy - b.h + 128, b.w - 6, 4);
  }
  ctx.fillStyle = rgba(PAL.shelfEdge, .97);
  for (let row = 0; row < 3; row++) ctx.fillRect(52 - cx, 588 + row * 168 + cy, 272, 14);
  ctx.fillRect(52 - cx, 452 + cy, 272, 14);
  // framed picture top-right wall: a tiny mountain sketch
  const FX = 806 - cx, FY = 128 + cy;
  ctx.fillStyle = rgba(PAL.shelfEdge, .97); ctx.fillRect(FX - 10, FY - 10, 216, 168);
  ctx.fillStyle = rgba(PAL.parchDark, .95); ctx.fillRect(FX, FY, 196, 148);
  ctx.strokeStyle = rgba(PAL.inkMap, .9); ctx.lineWidth = 4; ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(FX + 18, FY + 122); ctx.lineTo(FX + 72, FY + 52); ctx.lineTo(FX + 108, FY + 96);
  ctx.lineTo(FX + 140, FY + 44); ctx.lineTo(FX + 180, FY + 122); ctx.stroke();
  ctx.fillStyle = rgba(PAL.route, .9);
  ctx.beginPath(); ctx.arc(FX + 164, FY + 34, 11, 0, 7); ctx.fill();
}
// ---------- fireplace right: brick arch, logs, layered flames ----------
function flame(x, y, w, h, col, t, ph) {
  const sway = Math.sin(t * 7 + ph) * w * .16;
  ctx.fillStyle = rgba(col, .92);
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y);
  ctx.quadraticCurveTo(x - w / 2, y - h * .55, x + sway, y - h);
  ctx.quadraticCurveTo(x + w / 2, y - h * .55, x + w / 2, y);
  ctx.quadraticCurveTo(x, y + h * .1, x - w / 2, y);
  ctx.fill();
}
function drawFireplace(t, cx, cy) {
  const X = 688 - cx, Y = 880 + cy;   // firebox top-left
  // firelight glow washing the room
  const flick = .9 + .1 * Math.sin(t * 9.3) * Math.sin(t * 5.1);
  const gg = ctx.createRadialGradient(860 - cx, 1180 + cy, 40, 860 - cx, 1180 + cy, 780);
  gg.addColorStop(0, `rgba(242,138,46,${0.34 * flick})`);
  gg.addColorStop(1, 'rgba(242,138,46,0)');
  ctx.fillStyle = gg; ctx.fillRect(0, 0, W, H);
  // brick surround + mantel
  ctx.fillStyle = rgba(PAL.brick, .97);
  ctx.fillRect(X - 46, Y - 128, 436, 640);
  withSeed(452, () => {
    ctx.strokeStyle = rgba(PAL.brickDark, .8); ctx.lineWidth = 3;
    for (let r = 0; r < 12; r++) {
      const yy = Y - 128 + r * 54;
      ctx.beginPath(); ctx.moveTo(X - 46, yy); ctx.lineTo(X + 390, yy); ctx.stroke();
      for (let c = 0; c < 5; c++) {
        const xx = X - 46 + c * 88 + (r % 2) * 44;
        ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + 54); ctx.stroke();
      }
    }
  });
  ctx.fillStyle = rgba(PAL.deskTop, .97);
  ctx.fillRect(X - 66, Y - 158, 476, 34);
  // candle on the mantel
  ctx.fillStyle = rgba(PAL.candle, .97);
  ctx.fillRect(X + 300, Y - 232, 26, 74);
  flame(X + 313, Y - 232, 20, 44, PAL.flameMid, t, 2.2);
  flame(X + 313, Y - 232, 11, 28, PAL.flameIn, t, 4.1);
  // arched firebox
  ctx.fillStyle = rgba(PAL.firebox, .98);
  ctx.beginPath();
  ctx.moveTo(X, Y + 512); ctx.lineTo(X, Y + 120);
  ctx.quadraticCurveTo(X + 172, Y - 40, X + 344, Y + 120);
  ctx.lineTo(X + 344, Y + 512); ctx.closePath(); ctx.fill();
  // logs
  const log = (x, y, len, ang) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
    ctx.fillStyle = rgba(PAL.log, .97);
    ctx.beginPath(); ctx.roundRect(-len / 2, -17, len, 34, 16); ctx.fill();
    ctx.fillStyle = rgba(PAL.logEnd, .97);
    ctx.beginPath(); ctx.ellipse(len / 2 - 4, 0, 9, 15, 0, 0, 7); ctx.fill();
    ctx.restore();
  };
  log(X + 172, Y + 472, 250, .06);
  log(X + 160, Y + 436, 220, -.14);
  log(X + 196, Y + 440, 200, .18);
  // layered flames
  flame(X + 172, Y + 478, 216, 300 * flick, PAL.flameOut, t, 0);
  flame(X + 118, Y + 478, 118, 218 * flick, PAL.flameMid, t, 1.7);
  flame(X + 228, Y + 478, 108, 196 * flick, PAL.flameMid, t, 3.4);
  log(X + 160, Y + 452, 230, -.1);
  log(X + 196, Y + 466, 210, .14);
  flame(X + 172, Y + 478, 84, 150 * flick, PAL.flameIn, t, 5.2);
  // hearth
  ctx.fillStyle = rgba(PAL.brickDark, .97);
  ctx.fillRect(X - 60, Y + 512, 464, 26);
}
// ---------- THE MAP: parchment, old route, burn front creeping left ----------
function drawMap(t, cx, cy) {
  const MX = 168 - cx, MY = 600 + cy, MW = 600, MH = 640;
  const bx = burnX(t) - cx;
  ctx.save();
  ctx.translate(MX + MW / 2, MY + MH / 2); ctx.rotate(-.035);
  ctx.translate(-(MX + MW / 2), -(MY + MH / 2));
  // drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(MX + 16, MY + 22, Math.max(0, Math.min(bx, MX + MW) - MX), MH);
  // parchment (only left of the burn front survives)
  const pg = ctx.createLinearGradient(MX, MY, MX + MW, MY + MH);
  pg.addColorStop(0, rgba(PAL.parch, .98));
  pg.addColorStop(1, rgba(PAL.parchDark, .98));
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(MX, MY);
  ctx.lineTo(Math.min(bx, MX + MW), MY + 8);
  // jagged burn edge down the front
  withSeed(453, () => {
    for (let y = MY + 8; y < MY + MH - 8; y += 42) {
      ctx.lineTo(bx + rnd(-16, 10), y + 21);
    }
  });
  ctx.lineTo(Math.min(bx, MX + MW), MY + MH - 6);
  ctx.lineTo(MX, MY + MH);
  ctx.closePath(); ctx.fill();
  // clipped map drawing: coast, mountains, old route, X marks, compass rose
  ctx.save();
  ctx.beginPath(); ctx.rect(MX, MY, Math.max(0, bx - MX), MH); ctx.clip();
  ctx.strokeStyle = rgba(PAL.inkMap, .75); ctx.lineWidth = 3.4; ctx.lineCap = 'round';
  // coastline
  ctx.beginPath();
  ctx.moveTo(MX + 30, MY + 470);
  ctx.bezierCurveTo(MX + 170, MY + 400, MX + 210, MY + 520, MX + 350, MY + 470);
  ctx.bezierCurveTo(MX + 460, MY + 430, MX + 520, MY + 500, MX + 580, MY + 460);
  ctx.stroke();
  ctx.strokeStyle = rgba(PAL.inkMap, .4); ctx.lineWidth = 2.4;
  for (const [x, y] of [[120, 540], [260, 556], [400, 540], [510, 552]]) {
    ctx.beginPath(); ctx.arc(MX + x, MY + y, 20, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
  }
  // mountain range
  ctx.strokeStyle = rgba(PAL.inkMap, .8); ctx.lineWidth = 3.4; ctx.lineJoin = 'round';
  for (const [x, s] of [[110, 1], [180, 1.3], [262, .9], [330, 1.2], [420, 1], [500, 1.25]]) {
    ctx.beginPath();
    ctx.moveTo(MX + x - 38 * s, MY + 300);
    ctx.lineTo(MX + x, MY + 300 - 74 * s);
    ctx.lineTo(MX + x + 38 * s, MY + 300);
    ctx.stroke();
  }
  // forest ticks
  ctx.lineWidth = 2.6;
  withSeed(454, () => {
    for (let i = 0; i < 22; i++) {
      const x = MX + rnd(50, 560), y = MY + rnd(330, 420);
      ctx.beginPath();
      ctx.moveTo(x, y); ctx.lineTo(x - 9, y + 20); ctx.moveTo(x, y); ctx.lineTo(x + 9, y + 20);
      ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 26); ctx.stroke();
    }
  });
  // the OLD ROUTE: red dashed road from home (left) to the X (right)
  ctx.strokeStyle = rgba(PAL.route, .92); ctx.lineWidth = 5; ctx.setLineDash([13, 11]);
  ctx.beginPath();
  ctx.moveTo(MX + 78, MY + 150);
  ctx.bezierCurveTo(MX + 210, MY + 90, MX + 260, MY + 230, MX + 380, MY + 190);
  ctx.bezierCurveTo(MX + 470, MY + 160, MX + 500, MY + 130, MX + 548, MY + 128);
  ctx.stroke(); ctx.setLineDash([]);
  // home mark + X marks
  ctx.strokeStyle = rgba(PAL.inkMap, .95); ctx.lineWidth = 4.4;
  ctx.beginPath();
  ctx.moveTo(MX + 58, MY + 168); ctx.lineTo(MX + 78, MY + 140); ctx.lineTo(MX + 98, MY + 168);
  ctx.stroke();
  ctx.strokeRect(MX + 64, MY + 168, 28, 24);
  const xmark = (x, y, s) => {
    ctx.strokeStyle = rgba(PAL.route, .95); ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
    ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s); ctx.stroke();
  };
  xmark(MX + 548, MY + 128, 17);
  xmark(MX + 380, MY + 190, 12);
  // compass rose top-left of the map
  const RX = MX + 96, RY = MY + 84;
  ctx.strokeStyle = rgba(PAL.inkMap, .85); ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(RX, RY, 34, 0, 7); ctx.stroke();
  for (let k = 0; k < 4; k++) {
    const a = k * Math.PI / 2 - Math.PI / 2;
    ctx.fillStyle = rgba(k === 0 ? PAL.route : PAL.inkMap, .9);
    ctx.beginPath();
    ctx.moveTo(RX + Math.cos(a) * 40, RY + Math.sin(a) * 40);
    ctx.lineTo(RX + Math.cos(a + 2.6) * 12, RY + Math.sin(a + 2.6) * 12);
    ctx.lineTo(RX + Math.cos(a - 2.6) * 12, RY + Math.sin(a - 2.6) * 12);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
  // char band + glowing edge + flame licks along the front
  if (bx < MX + MW) {
    ctx.fillStyle = rgba(PAL.char, .95);
    ctx.beginPath();
    withSeed(453, () => {
      ctx.moveTo(bx + rnd(-16, 10), MY + 8);
      for (let y = MY + 8; y < MY + MH - 8; y += 42) ctx.lineTo(bx + rnd(-16, 10), y + 21);
    });
    ctx.lineTo(bx + 30, MY + MH - 6); ctx.lineTo(bx + 30, MY + 8);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = `rgba(242,106,30,${.75 + .25 * Math.sin(t * 11)})`;
    ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    withSeed(453, () => {
      ctx.moveTo(bx + rnd(-16, 10) + 8, MY + 8);
      for (let y = MY + 8; y < MY + MH - 8; y += 42) ctx.lineTo(bx + rnd(-16, 10) + 8, y + 21);
    });
    ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const y = MY + 60 + i * 86 + Math.sin(t * 6 + i * 2.1) * 8;
      flame(bx + 26, y + 44, 44, 96 + 26 * Math.sin(t * 8 + i * 1.9), PAL.flameOut, t, i * 1.3);
      flame(bx + 24, y + 44, 26, 62 + 16 * Math.cos(t * 9 + i * 2.4), PAL.flameIn, t, i * 2.7);
    }
    // curling charred flap lifting off the front
    ctx.fillStyle = rgba(PAL.char, .9);
    ctx.beginPath();
    ctx.moveTo(bx + 28, MY + 120);
    ctx.quadraticCurveTo(bx + 108, MY + 180 + Math.sin(t * 3.2) * 10, bx + 92, MY + 300);
    ctx.quadraticCurveTo(bx + 52, MY + 250, bx + 30, MY + 300);
    ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
// ---------- desk + brass compass (the way forward) + rising embers ----------
function drawDesk(t, cx, cy) {
  ctx.fillStyle = rgba(PAL.desk, .98);
  ctx.fillRect(0, 1420 + cy, W, 500);
  ctx.fillStyle = rgba(PAL.deskTop, .98);
  ctx.fillRect(0, 1420 + cy, W, 26);
  // scattered old letters / a rolled map that stays
  ctx.fillStyle = rgba(PAL.parchDark, .9);
  ctx.save(); ctx.translate(196 - cx, 1510 + cy); ctx.rotate(-.12);
  ctx.fillRect(-86, -52, 172, 104); ctx.restore();
  ctx.save(); ctx.translate(880 - cx, 1496 + cy); ctx.rotate(.3);
  ctx.fillStyle = rgba(PAL.parch, .92);
  ctx.beginPath(); ctx.roundRect(-110, -20, 220, 40, 19); ctx.fill();
  ctx.fillStyle = rgba(PAL.route, .85); ctx.fillRect(-8, -20, 14, 40);
  ctx.restore();
  // brass compass centre-foreground, needle settling north
  const CX2 = 470 - cx, CY2 = 1546 + cy;
  const glow = ss(seg(t, 37, 46));
  if (glow > 0) {
    const gg = ctx.createRadialGradient(CX2, CY2, 8, CX2, CY2, 190);
    gg.addColorStop(0, `rgba(232,201,106,${.4 * glow})`);
    gg.addColorStop(1, 'rgba(232,201,106,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(CX2, CY2, 190, 0, 7); ctx.fill();
  }
  ctx.fillStyle = rgba(PAL.brass, .98);
  ctx.beginPath(); ctx.arc(CX2, CY2, 74, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.compassFace, .98);
  ctx.beginPath(); ctx.arc(CX2, CY2, 60, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.brassHi, .9); ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(CX2, CY2, 67, 0, 7); ctx.stroke();
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6;
    ctx.strokeStyle = rgba(PAL.inkMap, .8); ctx.lineWidth = k % 3 ? 2 : 3.4;
    ctx.beginPath();
    ctx.moveTo(CX2 + Math.cos(a) * 48, CY2 + Math.sin(a) * 48);
    ctx.lineTo(CX2 + Math.cos(a) * 56, CY2 + Math.sin(a) * 56);
    ctx.stroke();
  }
  const na = -Math.PI / 2 + Math.sin(t * 2.2) * .3 * (1 - glow) + Math.sin(t * 5) * .03;
  ctx.fillStyle = rgba(PAL.needle, .97);
  ctx.beginPath();
  ctx.moveTo(CX2 + Math.cos(na) * 50, CY2 + Math.sin(na) * 50);
  ctx.lineTo(CX2 + Math.cos(na + 2.7) * 11, CY2 + Math.sin(na + 2.7) * 11);
  ctx.lineTo(CX2 + Math.cos(na - 2.7) * 11, CY2 + Math.sin(na - 2.7) * 11);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.inkMap, .9);
  ctx.beginPath();
  ctx.moveTo(CX2 - Math.cos(na) * 42, CY2 - Math.sin(na) * 42);
  ctx.lineTo(CX2 + Math.cos(na + 2.7) * 11, CY2 + Math.sin(na + 2.7) * 11);
  ctx.lineTo(CX2 + Math.cos(na - 2.7) * 11, CY2 + Math.sin(na - 2.7) * 11);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.brass, .98);
  ctx.beginPath(); ctx.arc(CX2, CY2, 8, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.route, .95);
  ctx.font = '700 24px "IBM Plex Mono"'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('N', CX2, CY2 - 40);
}
function drawEmbers(t, cx, cy) {
  for (const e of EMBERS) {
    const cyc = ((t * e.sp + e.ph * 90) % 760);
    const y = e.y0 - cyc + cy;
    const x = e.x + Math.sin(t * 1.8 + e.ph) * 26 - cx;
    const a = Math.sin(Math.PI * cyc / 760);
    ctx.globalAlpha = a * (.55 + .45 * Math.sin(t * 9 + e.ph * 3));
    ctx.fillStyle = rgba(PAL.ember, .95);
    ctx.beginPath(); ctx.arc(x, y, e.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
// ---------- mono label ----------
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 25.5, 26.5)) * (1 - ss(seg(t, 30.5, 31.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba(PAL.halo, .9); ctx.shadowBlur = 8;
  ctx.fillText('ONLY THE WAY BACK BURNS.', 540 - cx, 520 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE ink, max 4 ----------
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
function drawNotes(t, cx, cy) {
  note(t, 9.0, 15.0, 716 - cx, 728 + cy, 420, 520, 'the old route back', { align: 'left', bend: 26, size: 30 });
  note(t, 20.0, 26.0, 330 - cx, 760 + cy, 96, 540, 'drawn by who you were', { align: 'left', bend: 26, size: 30 });
  note(t, 32.0, 38.0, burnX(t) + 20 - cx, 920 + cy, 120, 540, 'only the way back burns', { align: 'left', bend: 26, size: 30 });
  note(t, 38.0, 45.0, 470 - cx, 1480 + cy, 640, 1360, 'trust the compass', { align: 'left', bend: 26, size: 30 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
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
  ctx.fillStyle = 'rgba(16,12,38,0.74)';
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


// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawRoom(t, cx, cy);
  drawFireplace(t, cx, cy);
  drawMap(t, cx, cy);
  drawDesk(t, cx, cy);
  drawEmbers(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
