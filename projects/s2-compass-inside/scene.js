// The Compass Inside You — film 54 (SERIES 2, batch 3, 15 Dec 2026)
// Desert night, indigo star map: an open brass compass cupped in two
// hands, needle steadying north under the North Star. HOOK: compass
// already open at t=0, needle already pointing north. Pale ink notes.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.691, "You feel lost tonight, and everyone else seems to know exactly where they are going."],
  ['v02', 6.5, 5.674, "But look closer, friend. The compass inside you was never broken. It was only shaking."],
  ['v03', 13.0, 5.795, "Fear makes the needle tremble. Noise makes it spin. Stillness lets it settle north again."],
  ['v04', 19.0, 4.194, "You do not need the whole map tonight. You only need your next true direction."],
  ['v05', 25.0, 5.651, "The stars have guided lost travelers home for thousands of years. They shine for you too."],
  ['v06', 31.0, 5.332, "So breathe deep, get quiet, and ask your heart which way feels honest and kind."],
  ['v07', 37.0, 4.757, "Then take one small, brave step that way. Your north will keep finding you."],
  ['v08', 52.0, 1.586, "Trust the compass inside you."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#131a38', skyMid: '#232c56', skyBot: '#3a3a66',
  duneFar: '#2c2c50', duneMid: '#3c3460', duneNear: '#4c3f66', sandHi: '#6a5680',
  cactus: '#1c2438', rock: '#2a2c48',
  brass: '#c9a13c', brassDark: '#9c7a2a', brassHi: '#e8c86a',
  face: '#f4ead2', faceShade: '#e2d2ae', needleRed: '#c9403a', needleWhite: '#f4f1e4',
  skin: '#9a6a44', skinDark: '#7d5434', sleeve: '#3a4468',
  star: '#f4f1e4', northStar: '#ffe9b0', fire: '#f28a3c',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#fdf3e0', halo: '#0c1024',
  subBand: 'rgba(16,20,44,0.78)',
};
const MONO_TXT = 'TRUE NORTH.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 560;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const STARS = [], SAND = [];
function build() {
  withSeed(54, () => {
    for (let i = 0; i < 220; i++) STARS.push({ x: rnd(0, 1080), y: rnd(0, 1250), r: rnd(.8, 2.6), ph: rnd(0, 6.28) });
    for (let i = 0; i < 40; i++) SAND.push({ x: rnd(40, 1040), y: rnd(1420, 1880), r: rnd(1, 2.6), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { desert: 16, stars: 220, compass: 10, hands: 6, cacti: 6, fire: 5, notes: 4, mono: 1, totalObjects: 56 };
}
function star4(x, y, r, col, a) {
  ctx.save(); ctx.translate(x, y); ctx.fillStyle = rgba(col, a);
  ctx.beginPath();
  for (let k = 0; k < 8; k++) {
    const ang = k * Math.PI / 4, rr = k % 2 ? r * .3 : r;
    k ? ctx.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : ctx.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr);
  }
  ctx.closePath(); ctx.fill(); ctx.restore();
}
function drawDesert(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.skyTop, .99)); g.addColorStop(.5, rgba(PAL.skyMid, .99));
  g.addColorStop(.78, rgba(PAL.skyBot, .99)); g.addColorStop(1, rgba(PAL.duneNear, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // milky way band
  ctx.save(); ctx.translate(540, 560); ctx.rotate(-.62);
  const mg = ctx.createLinearGradient(-260, 0, 260, 0);
  mg.addColorStop(0, 'rgba(200,205,240,0)'); mg.addColorStop(.5, 'rgba(200,205,240,0.16)'); mg.addColorStop(1, 'rgba(200,205,240,0)');
  ctx.fillStyle = mg; ctx.fillRect(-260, -900, 520, 1800);
  ctx.restore();
  // stars twinkling
  for (const s of STARS) {
    ctx.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * 1.3 + s.ph));
    ctx.fillStyle = rgba(PAL.star, .95);
    ctx.beginPath(); ctx.arc(s.x - cx * .3, s.y + cy * .3, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // constellation (little dipper-ish) with faint lines, upper left
  const cons = [[150, 300], [230, 360], [300, 330], [360, 400], [430, 380], [470, 460], [400, 500]];
  ctx.strokeStyle = 'rgba(200,210,245,0.4)'; ctx.lineWidth = 2.4;
  ctx.beginPath();
  cons.forEach(([x, y], i) => i ? ctx.lineTo(x - cx * .3, y + cy * .3) : ctx.moveTo(x - cx * .3, y + cy * .3));
  ctx.stroke();
  for (const [x, y] of cons) star4(x - cx * .3, y + cy * .3, 11, PAL.star, .9);
  // THE NORTH STAR, bright, upper centre-right
  const NSX = 700 - cx * .3, NSY = 330 + cy * .3;
  const ng = ctx.createRadialGradient(NSX, NSY, 4, NSX, NSY, 190);
  ng.addColorStop(0, 'rgba(255,233,176,0.55)'); ng.addColorStop(1, 'rgba(255,233,176,0)');
  ctx.fillStyle = ng; ctx.beginPath(); ctx.arc(NSX, NSY, 190, 0, 7); ctx.fill();
  star4(NSX, NSY, 44 + Math.sin(t * 2.2) * 5, PAL.northStar, .98);
  star4(NSX, NSY, 20, '#fffaf0', .98);
  // crescent moon top-left
  ctx.fillStyle = 'rgba(240,240,225,0.95)';
  ctx.beginPath(); ctx.arc(150 - cx * .3, 170 + cy * .3, 52, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.skyTop, .96);
  ctx.beginPath(); ctx.arc(178 - cx * .3, 152 + cy * .3, 46, 0, 7); ctx.fill();
  // shooting star now and then
  const shoot = (t % 17) / 17;
  if (shoot < .06) {
    const p = shoot / .06, sx = 880 - p * 420, sy = 180 + p * 190;
    ctx.strokeStyle = `rgba(255,250,235,${(1 - p) * .9})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + 110, sy - 50); ctx.stroke();
    star4(sx, sy, 13, '#fffaf0', (1 - p) * .95);
  }
  // dune layers
  const dune = (baseY, amp, col, seed) => {
    ctx.fillStyle = rgba(col, .99);
    ctx.beginPath(); ctx.moveTo(0, 1920);
    for (let x = 0; x <= 1080; x += 60) {
      const y = baseY + Math.sin((x + seed) * .004) * amp + Math.sin((x + seed) * .011) * amp * .35 + cy;
      ctx.lineTo(x - cx * .5, y);
    }
    ctx.lineTo(1080, 1920); ctx.closePath(); ctx.fill();
  };
  dune(1240, 70, PAL.duneFar, 100);
  dune(1360, 80, PAL.duneMid, 420);
  // cactus silhouettes on mid dune
  const cactus = (x, y, s) => {
    ctx.strokeStyle = rgba(PAL.cactus, .98); ctx.lineCap = 'round'; ctx.lineWidth = 34 * s;
    ctx.beginPath(); ctx.moveTo(x - cx, y + cy); ctx.lineTo(x - cx, y - 210 * s + cy); ctx.stroke();
    ctx.lineWidth = 24 * s;
    ctx.beginPath(); ctx.moveTo(x - cx, y - 130 * s + cy); ctx.quadraticCurveTo(x - 64 * s - cx, y - 130 * s + cy, x - 64 * s - cx, y - 196 * s + cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x - cx, y - 96 * s + cy); ctx.quadraticCurveTo(x + 58 * s - cx, y - 96 * s + cy, x + 58 * s - cx, y - 158 * s + cy); ctx.stroke();
  };
  cactus(150, 1406, 1); cactus(952, 1388, .78); cactus(856, 1440, .5);
  dune(1500, 66, PAL.duneNear, 760);
  // dune crest highlight
  ctx.strokeStyle = rgba(PAL.sandHi, .5); ctx.lineWidth = 4;
  ctx.beginPath();
  for (let x = 0; x <= 1080; x += 60) {
    const y = 1500 + Math.sin((x + 760) * .004) * 66 + Math.sin((x + 760) * .011) * 23 + cy;
    x ? ctx.lineTo(x - cx * .5, y) : ctx.moveTo(x - cx * .5, y);
  }
  ctx.stroke();
  // small campfire left with stones + sparks
  const FX = 196 - cx, FY = 1566 + cy;
  const fg = ctx.createRadialGradient(FX, FY - 30, 8, FX, FY - 30, 260);
  fg.addColorStop(0, `rgba(255,170,80,${.4 + .08 * Math.sin(t * 8)})`); fg.addColorStop(1, 'rgba(255,170,80,0)');
  ctx.fillStyle = fg; ctx.beginPath(); ctx.arc(FX, FY - 30, 260, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.rock, .99);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; ctx.beginPath(); ctx.ellipse(FX + Math.cos(a) * 74, FY + Math.sin(a) * 20, 24, 16, a, 0, 7); ctx.fill(); }
  ctx.strokeStyle = rgba('#3a2a1c', .99); ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(FX - 52, FY + 8); ctx.lineTo(FX + 48, FY - 12); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(FX + 52, FY + 10); ctx.lineTo(FX - 44, FY - 16); ctx.stroke();
  const fl = 1 + .16 * Math.sin(t * 9.3) * Math.sin(t * 5.1);
  for (const [w2, h2, col] of [[44, 104, '#e86a2e'], [30, 78, PAL.fire], [17, 50, '#ffca6a']]) {
    ctx.fillStyle = rgba(col, .95);
    ctx.beginPath();
    ctx.moveTo(FX - w2, FY - 4);
    ctx.quadraticCurveTo(FX - w2 * .7, FY - h2 * .6 * fl, FX + Math.sin(t * 6) * 7, FY - h2 * fl);
    ctx.quadraticCurveTo(FX + w2 * .7, FY - h2 * .6 * fl, FX + w2, FY - 4);
    ctx.closePath(); ctx.fill();
  }
  withSeed(541, () => {
    for (let i = 0; i < 12; i++) {
      const ph = ((t * .3 + i / 12) % 1);
      ctx.globalAlpha = (1 - ph) * .9;
      ctx.fillStyle = 'rgba(255,200,110,0.95)';
      ctx.beginPath(); ctx.arc(FX + Math.sin(ph * 9 + i * 2) * 26, FY - 60 - ph * 150, 3.2 - ph * 1.8, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  });
  // backpack + rolled map right
  ctx.fillStyle = rgba('#4a3a5e', .98);
  ctx.beginPath(); ctx.roundRect(856 - cx, 1486 + cy, 118, 150, 34); ctx.fill();
  ctx.fillStyle = rgba('#5e4a78', .98);
  ctx.beginPath(); ctx.roundRect(878 - cx, 1452 + cy, 74, 62, 24); ctx.fill();
  ctx.strokeStyle = rgba(PAL.brass, .9); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(856 - cx, 1560 + cy); ctx.lineTo(974 - cx, 1560 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.face, .96);
  ctx.save(); ctx.translate(828 - cx, 1610 + cy); ctx.rotate(.5);
  ctx.beginPath(); ctx.roundRect(-16, -86, 32, 172, 15); ctx.fill();
  ctx.fillStyle = rgba(PAL.needleRed, .9); ctx.fillRect(-16, -12, 32, 16);
  ctx.restore();
  for (const s of SAND) {
    ctx.globalAlpha = .15 + .3 * Math.abs(Math.sin(t * 1.8 + s.ph));
    ctx.fillStyle = rgba(PAL.sandHi, .95);
    ctx.beginPath(); ctx.arc(s.x - cx, s.y + cy, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawCompass(t, cx, cy) {
  const CX = 540 - cx, CY = 1180 + cy, R = 252;
  // dotted guide line from compass to the North Star, fading in
  const guide = ss(seg(t, 14, 26));
  if (guide > 0) {
    ctx.save(); ctx.globalAlpha = guide * .75;
    ctx.strokeStyle = 'rgba(255,233,176,0.9)'; ctx.lineWidth = 4; ctx.setLineDash([2, 16]); ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(CX + 60, CY - R - 10);
    ctx.quadraticCurveTo(CX + 190, 760 + cy, 700 - cx * .3, 386 + cy * .3); ctx.stroke();
    ctx.setLineDash([]); ctx.restore();
  }
  // cupped hands holding from below
  const breathe = Math.sin(t * 1.1) * 5;
  ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 118;
  ctx.beginPath(); ctx.moveTo(120 - cx, 1920); ctx.quadraticCurveTo(240 - cx, 1560 + cy, CX - 218, CY + 196 + breathe); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(960 - cx, 1920); ctx.quadraticCurveTo(840 - cx, 1560 + cy, CX + 218, CY + 196 + breathe); ctx.stroke();
  // palms cupping the compass base
  for (const side of [-1, 1]) {
    ctx.fillStyle = rgba(PAL.skin, .99);
    ctx.beginPath(); ctx.ellipse(CX + side * 196, CY + 178 + breathe, 128, 84, side * -.5, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineWidth = 34;
    for (let f = 0; f < 4; f++) {
      const fx = CX + side * (128 + f * 44), fy = CY + 128 + f * 26 + breathe;
      ctx.beginPath(); ctx.moveTo(fx, fy + 56);
      ctx.quadraticCurveTo(fx + side * 16, fy, fx - side * 8, fy - 52); ctx.stroke();
    }
    ctx.strokeStyle = rgba(PAL.skinDark, .8); ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(CX + side * 196, CY + 178 + breathe, 128, 84, side * -.5, .4, 2.4); ctx.stroke();
  }
  // open lid behind, tilted back, star engraved
  ctx.save(); ctx.translate(CX, CY - R + 26); ctx.rotate(-.16);
  const lidG = ctx.createRadialGradient(-60, -190, 30, 0, -150, 280);
  lidG.addColorStop(0, rgba(PAL.brassHi, .99)); lidG.addColorStop(1, rgba(PAL.brassDark, .99));
  ctx.fillStyle = lidG;
  ctx.beginPath(); ctx.ellipse(0, -128, R * .94, R * .62, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.brassDark, .95); ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(0, -128, R * .8, R * .5, 0, 0, 7); ctx.stroke();
  star4(0, -140, 40, PAL.brassDark, .85);
  ctx.restore();
  // compass body: brass ring
  const bg = ctx.createRadialGradient(CX - 80, CY - 90, 60, CX, CY, R + 26);
  bg.addColorStop(0, rgba(PAL.brassHi, .99)); bg.addColorStop(.75, rgba(PAL.brass, .99)); bg.addColorStop(1, rgba(PAL.brassDark, .99));
  ctx.fillStyle = bg; ctx.beginPath(); ctx.arc(CX, CY, R + 24, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.brassDark, .95); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(CX, CY, R + 24, 0, 7); ctx.stroke();
  // crown loop on top
  ctx.strokeStyle = rgba(PAL.brass, .99); ctx.lineWidth = 15;
  ctx.beginPath(); ctx.arc(CX, CY - R - 52, 34, 0, 7); ctx.stroke();
  // face
  const fg2 = ctx.createRadialGradient(CX - 60, CY - 70, 40, CX, CY, R);
  fg2.addColorStop(0, rgba(PAL.face, .99)); fg2.addColorStop(1, rgba(PAL.faceShade, .99));
  ctx.fillStyle = fg2; ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7); ctx.fill();
  // warm glow from the face onto hands
  const glow = ctx.createRadialGradient(CX, CY, R * .4, CX, CY, R * 2.1);
  glow.addColorStop(0, 'rgba(255,214,150,0.20)'); glow.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(CX, CY, R * 2.1, 0, 7); ctx.fill();
  // degree ticks
  ctx.strokeStyle = 'rgba(90,70,40,0.75)';
  for (let k = 0; k < 72; k++) {
    const a = k * Math.PI / 36, long = k % 6 === 0;
    ctx.lineWidth = long ? 5 : 2.6;
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(a) * (R - (long ? 34 : 20)), CY + Math.sin(a) * (R - (long ? 34 : 20)));
    ctx.lineTo(CX + Math.cos(a) * (R - 8), CY + Math.sin(a) * (R - 8));
    ctx.stroke();
  }
  // compass rose
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4 - Math.PI / 2, len = k % 2 ? R * .42 : R * .62;
    ctx.fillStyle = k % 2 ? 'rgba(156,122,42,0.55)' : 'rgba(156,122,42,0.8)';
    ctx.beginPath();
    ctx.moveTo(CX + Math.cos(a) * len, CY + Math.sin(a) * len);
    ctx.lineTo(CX + Math.cos(a + .16) * R * .16, CY + Math.sin(a + .16) * R * .16);
    ctx.lineTo(CX + Math.cos(a - .16) * R * .16, CY + Math.sin(a - .16) * R * .16);
    ctx.closePath(); ctx.fill();
  }
  // cardinal letters (mono)
  ctx.fillStyle = '#6a4a1c'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '700 54px "IBM Plex Mono"';
  ctx.fillStyle = rgba(PAL.needleRed, .98); ctx.fillText('N', CX, CY - R + 66);
  ctx.fillStyle = '#6a4a1c';
  ctx.fillText('S', CX, CY + R - 62);
  ctx.fillText('E', CX + R - 60, CY);
  ctx.fillText('W', CX - R + 60, CY);
  ctx.font = '400 30px "IBM Plex Mono"'; ctx.fillStyle = 'rgba(106,74,28,0.85)';
  ctx.fillText('NE', CX + R * .66, CY - R * .66);
  ctx.fillText('SW', CX - R * .66, CY + R * .66);
  ctx.fillText('NW', CX - R * .66, CY - R * .66);
  ctx.fillText('SE', CX + R * .66, CY + R * .66);
  // THE NEEDLE — trembling early, settling true north as stillness comes
  const calm = ss(seg(t, 16, 40));
  const tremble = (1 - calm) * (Math.sin(t * 7.7) * .09 + Math.sin(t * 3.1) * .13) + Math.sin(t * 1.4) * .012;
  const na = -Math.PI / 2 + tremble;
  const nLen = R * .78;
  // shadow
  ctx.fillStyle = 'rgba(90,70,40,0.35)';
  ctx.save(); ctx.translate(CX + 7, CY + 10); ctx.rotate(na);
  ctx.beginPath(); ctx.moveTo(nLen, 0); ctx.lineTo(0, 20); ctx.lineTo(-nLen * .72, 0); ctx.lineTo(0, -20); ctx.closePath(); ctx.fill();
  ctx.restore();
  ctx.save(); ctx.translate(CX, CY); ctx.rotate(na);
  ctx.fillStyle = rgba(PAL.needleRed, .99); // north half
  ctx.beginPath(); ctx.moveTo(nLen, 0); ctx.lineTo(0, 21); ctx.lineTo(0, -21); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.needleWhite, .99); // south half
  ctx.beginPath(); ctx.moveTo(-nLen * .72, 0); ctx.lineTo(0, 21); ctx.lineTo(0, -21); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(90,70,40,0.7)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(nLen, 0); ctx.lineTo(0, 21); ctx.lineTo(-nLen * .72, 0); ctx.lineTo(0, -21); ctx.closePath(); ctx.stroke();
  ctx.restore();
  // centre pin
  ctx.fillStyle = rgba(PAL.brassDark, .99); ctx.beginPath(); ctx.arc(CX, CY, 27, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.brassHi, .99); ctx.beginPath(); ctx.arc(CX - 6, CY - 7, 11, 0, 7); ctx.fill();
  // glass glint sweeping slowly
  ctx.save();
  ctx.beginPath(); ctx.arc(CX, CY, R, 0, 7); ctx.clip();
  const gx = CX - R + ((t * 26) % (R * 2.6));
  const gl = ctx.createLinearGradient(gx - 90, 0, gx + 90, 0);
  gl.addColorStop(0, 'rgba(255,255,255,0)'); gl.addColorStop(.5, 'rgba(255,255,255,0.13)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gl;
  ctx.save(); ctx.translate(CX, CY); ctx.rotate(.5); ctx.fillRect(gx - CX - 90, -R - 60, 180, R * 2 + 120); ctx.restore();
  ctx.restore();
  // north glow pulse once needle settles
  if (calm > .5) {
    ctx.globalAlpha = (calm - .5) * 1.4 * (.6 + .4 * Math.sin(t * 2.4));
    star4(CX, CY - R + 66, 30, PAL.northStar, .9);
    ctx.globalAlpha = 1;
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawDesert(t, cx, cy);
  drawCompass(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 430 - cx, 1010 + cy, 84, 820, 'never broken, only shaking', { size: 32 });
  note(t, 20.0, 26.0, 600 - cx, 960 + cy, 690, 780, 'stillness settles it', { size: 34 });
  note(t, 32.0, 38.0, 540 - cx, 900 + cy, 110, 700, 'next true direction', { size: 34 });
  note(t, 38.0, 45.0, 660 - cx, 1040 + cy, 730, 1240, 'your north finds you', { size: 34 });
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
