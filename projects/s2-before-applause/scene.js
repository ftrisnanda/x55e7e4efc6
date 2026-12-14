// Begin Before the Applause — film 66 (SERIES 2, batch 6, 15 Dec 2026)
// Dusk plaza, violet sky: street musician already playing guitar to an
// empty plaza, one coin already falling into his open case. HOOK complete
// at t=0. Dark scene: pale ink notes/end card, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.011, "You keep waiting for a crowd before you begin, as if permission comes with applause."],
  ['v02', 6.5, 4.734, "Look at the street musician at dusk, playing to an empty plaza and the pigeons."],
  ['v03', 12.5, 4.545, "He does not wait for an audience. He tunes his strings and plays his first song."],
  ['v04', 18.5, 5.312, "Then one coin falls, from one stranger who stopped, and that is enough to continue."],
  ['v05', 25.0, 4.875, "Your work does not need a stadium to matter. It needs one honest beginning today."],
  ['v06', 31.5, 4.557, "Play your song in the empty plaza. Sing it like the whole city is listening."],
  ['v07', 38.0, 6.212, "Because audiences are not found, friend. They gather, slowly, around people who already started."],
  ['v08', 52.0, 3.236, "Begin before the applause. The applause will find you."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#2c2150', skyMid: '#6b3a7a', skyLow: '#c65d7b', horizon: '#e8a35c',
  bldg: '#38264e', bldgFar: '#4a3164', window: '#f2c66d',
  ground: '#4a2c44', groundLow: '#33203a', cobble: 'rgba(240,200,160,0.16)',
  figure: '#241832', rim: '#e8a35c', guitar: '#b06a34', guitarDark: '#7c4622',
  caseIn: '#5c2e3e', coin: '#f2c66d', lamp: '#ffd98a',
  ink: '#f6e8d8', note: '#f6e8d8', mono: '#f2d8a8', subInk: '#fdf6e8', halo: '#241638',
  subBand: 'rgba(30,18,48,0.85)',
};
const MONO_TXT = 'BEGIN BEFORE THE APPLAUSE', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { sky: 1, buildings: 6, windows: 14, stringLights: 3, lamps: 2, musician: 1, guitar: 1, case: 1, coin: 1, pigeons: 7, passersby: 3, musicNotes: 6, notes: 4, mono: 1, totalObjects: 56 };
}
function drawPlaza(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1120);
  g.addColorStop(0, PAL.skyTop); g.addColorStop(.45, PAL.skyMid);
  g.addColorStop(.78, PAL.skyLow); g.addColorStop(1, PAL.horizon);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 1120);
  // early stars in the violet
  ctx.fillStyle = 'rgba(255,244,220,0.85)';
  for (let i = 0; i < 26; i++) {
    const x = hash(i * 3.1) * 1080 - cx, y = hash(i * 7.7) * 420 + cy;
    ctx.globalAlpha = .25 + .6 * Math.abs(Math.sin(t * 1.6 + i * 2.3)) * (1 - y / 460);
    ctx.beginPath(); ctx.arc(x, y, 2.2, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // distant rooftops
  ctx.fillStyle = rgba(PAL.bldgFar, .9);
  ctx.beginPath(); ctx.moveTo(0, 1080 + cy);
  const roof = [[0, 900], [150, 900], [190, 840], [330, 840], [370, 920], [520, 920], [560, 860], [700, 860], [740, 930], [880, 930], [920, 850], [1080, 850], [1080, 1080]];
  for (const [x, y] of roof) ctx.lineTo(x - cx * .5, y + cy);
  ctx.closePath(); ctx.fill();
  // side buildings with lit windows
  for (const side of [-1, 1]) {
    ctx.fillStyle = rgba(PAL.bldg, .99);
    const bx = side < 0 ? -40 - cx : 880 - cx;
    ctx.fillRect(bx, 560 + cy, 240, 620);
    ctx.beginPath();
    ctx.moveTo(bx - 8, 560 + cy); ctx.lineTo(bx + 120, 470 + cy); ctx.lineTo(bx + 248, 560 + cy);
    ctx.closePath(); ctx.fill();
    for (let r = 0; r < 4; r++) for (let c = 0; c < 2; c++) {
      const wx = bx + 42 + c * 104, wy = 640 + r * 128 + cy;
      const lit = hash(side * 10 + r * 3 + c * 7) > .3;
      ctx.fillStyle = lit ? rgba(PAL.window, .92) : 'rgba(30,20,48,0.9)';
      ctx.fillRect(wx, wy, 56, 78);
      ctx.strokeStyle = 'rgba(20,12,34,0.8)'; ctx.lineWidth = 4;
      ctx.strokeRect(wx, wy, 56, 78);
      ctx.beginPath(); ctx.moveTo(wx + 28, wy); ctx.lineTo(wx + 28, wy + 78); ctx.stroke();
    }
  }
  // string lights across the plaza
  for (let s = 0; s < 3; s++) {
    const y0 = 400 + s * 108 + cy, sag = 92 - s * 14;
    ctx.strokeStyle = 'rgba(24,14,40,0.75)'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(-20 - cx, y0);
    ctx.quadraticCurveTo(540 - cx, y0 + sag * 2, 1100 - cx, y0 - 26); ctx.stroke();
    for (let i = 0; i <= 12; i++) {
      const u = i / 12;
      const x = (1 - u) * (1 - u) * -20 + 2 * (1 - u) * u * 540 + u * u * 1100 - cx;
      const y = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * (y0 + sag * 2) + u * u * (y0 - 26);
      const tw = .75 + .25 * Math.sin(t * 3 + i * 1.7 + s * 2);
      const bg = ctx.createRadialGradient(x, y + 16, 2, x, y + 16, 34);
      bg.addColorStop(0, `rgba(255,217,138,${.55 * tw})`); bg.addColorStop(1, 'rgba(255,217,138,0)');
      ctx.fillStyle = bg; ctx.fillRect(x - 34, y - 18, 68, 68);
      ctx.fillStyle = rgba(PAL.lamp, .98);
      ctx.beginPath(); ctx.arc(x, y + 16, 7, 0, 7); ctx.fill();
    }
  }
  // plaza ground with cobblestone arcs
  const gg = ctx.createLinearGradient(0, 1060, 0, 1920);
  gg.addColorStop(0, PAL.ground); gg.addColorStop(1, PAL.groundLow);
  ctx.fillStyle = gg; ctx.fillRect(0, 1060 + cy, W, 900);
  ctx.strokeStyle = PAL.cobble; ctx.lineWidth = 4;
  for (let r = 0; r < 7; r++) {
    const y = 1120 + r * 118 + cy;
    ctx.beginPath(); ctx.ellipse(540 - cx, y + 260, 240 + r * 150, 300, 0, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
  }
  for (let i = -5; i <= 5; i++) {
    ctx.beginPath(); ctx.moveTo(540 + i * 66 - cx, 1080 + cy);
    ctx.lineTo(540 + i * 190 - cx, 1920); ctx.stroke();
  }
  // warm pool of light around the musician
  const pool = ctx.createRadialGradient(540 - cx, 1300 + cy, 40, 540 - cx, 1300 + cy, 520);
  pool.addColorStop(0, 'rgba(255,190,110,0.34)'); pool.addColorStop(1, 'rgba(255,190,110,0)');
  ctx.fillStyle = pool; ctx.fillRect(20 - cx, 780 + cy, 1040, 1040);
  // lamp posts
  for (const lx of [150, 930]) {
    ctx.strokeStyle = '#1e1430'; ctx.lineWidth = 11; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(lx - cx, 1400 + cy); ctx.lineTo(lx - cx, 880 + cy); ctx.stroke();
    const lg = ctx.createRadialGradient(lx - cx, 852 + cy, 6, lx - cx, 852 + cy, 150);
    lg.addColorStop(0, 'rgba(255,217,138,0.75)'); lg.addColorStop(1, 'rgba(255,217,138,0)');
    ctx.fillStyle = lg; ctx.fillRect(lx - 150 - cx, 702 + cy, 300, 300);
    ctx.fillStyle = rgba(PAL.lamp, .99);
    ctx.beginPath(); ctx.arc(lx - cx, 852 + cy, 24, 0, 7); ctx.fill();
    ctx.fillStyle = '#1e1430';
    ctx.beginPath(); ctx.moveTo(lx - 34 - cx, 838 + cy); ctx.lineTo(lx - cx, 800 + cy); ctx.lineTo(lx + 34 - cx, 838 + cy); ctx.closePath(); ctx.fill();
  }
  // blurred passersby at the edges (nobody stopping — yet)
  ctx.fillStyle = 'rgba(30,20,48,0.55)';
  for (const [px, py, sc, ph] of [[96, 1330, 1, 0], [982, 1300, .92, 2.4], [872, 1420, 1.08, 4.1]]) {
    const x = px + Math.sin(t * .5 + ph) * 26 - cx, bob = Math.abs(Math.sin(t * 3.4 + ph)) * 7;
    ctx.beginPath(); ctx.arc(x, py - 150 * sc - bob + cy, 30 * sc, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x, py - 52 * sc - bob + cy, 42 * sc, 78 * sc, 0, 0, 7); ctx.fill();
    ctx.fillRect(x - 30 * sc, py + 8 * sc + cy, 22 * sc, 92 * sc);
    ctx.fillRect(x + 10 * sc, py + 8 * sc + cy, 22 * sc, 92 * sc);
  }
}
function drawMusician(t, cx, cy) {
  const mx = 540 - cx, my = 1090 + cy;
  const sway = Math.sin(t * 1.9) * 6;
  // stool + seated figure silhouette with amber rim
  ctx.fillStyle = '#1a1228';
  ctx.fillRect(mx - 66, my + 196, 132, 20);
  ctx.fillRect(mx - 56, my + 216, 16, 128); ctx.fillRect(mx + 40, my + 216, 16, 128);
  // legs
  ctx.strokeStyle = rgba(PAL.figure, .99); ctx.lineCap = 'round'; ctx.lineWidth = 44;
  ctx.beginPath(); ctx.moveTo(mx - 30, my + 180); ctx.lineTo(mx - 118, my + 252); ctx.lineTo(mx - 112, my + 356); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mx + 44, my + 180); ctx.lineTo(mx + 128, my + 240); ctx.lineTo(mx + 140, my + 356); ctx.stroke();
  // torso leaning into the song
  ctx.fillStyle = rgba(PAL.figure, .99);
  ctx.beginPath();
  ctx.moveTo(mx - 78 + sway, my + 196);
  ctx.quadraticCurveTo(mx - 96 + sway, my + 30, mx - 40 + sway, my - 66);
  ctx.quadraticCurveTo(mx + 30 + sway, my - 96, mx + 78 + sway, my - 40);
  ctx.quadraticCurveTo(mx + 96 + sway, my + 90, mx + 70, my + 196);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.rim, .8); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(mx - 40 + sway, my - 66);
  ctx.quadraticCurveTo(mx - 96 + sway, my + 30, mx - 78 + sway, my + 196); ctx.stroke();
  // head + flat cap
  ctx.fillStyle = '#8a5a44';
  ctx.beginPath(); ctx.arc(mx + 6 + sway, my - 128, 47, 0, 7); ctx.fill();
  ctx.fillStyle = '#3a2a52';
  ctx.beginPath(); ctx.ellipse(mx + 2 + sway, my - 162, 56, 26, -.08, Math.PI, 0); ctx.fill();
  ctx.fillRect(mx - 54 + sway, my - 166, 128, 13);
  // guitar: big warm body (the focus), neck up-left
  const gx = mx + 66 + sway, gy = my + 96;
  ctx.save(); ctx.translate(gx, gy); ctx.rotate(-.32);
  const ggr = ctx.createLinearGradient(-150, -130, 150, 150);
  ggr.addColorStop(0, '#c97e3e'); ggr.addColorStop(.6, rgba(PAL.guitar, .99)); ggr.addColorStop(1, rgba(PAL.guitarDark, .99));
  ctx.fillStyle = ggr;
  ctx.beginPath(); ctx.ellipse(0, 26, 148, 132, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(-16, -96, 104, 92, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#2a1a12';
  ctx.beginPath(); ctx.arc(-8, -52, 44, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(255,220,170,0.85)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(-8, -52, 52, 0, 7); ctx.stroke();
  ctx.fillStyle = '#4a2c18'; ctx.fillRect(-56, 74, 96, 20);
  // neck + headstock
  ctx.save(); ctx.translate(-40, -150); ctx.rotate(-.5);
  ctx.fillStyle = '#5c3a20'; ctx.fillRect(-17, -268, 34, 280);
  ctx.fillStyle = '#3a2412'; ctx.fillRect(-21, -330, 42, 70);
  ctx.strokeStyle = 'rgba(255,240,210,0.75)'; ctx.lineWidth = 2.4;
  for (let s = -1; s <= 1; s++) {
    ctx.beginPath(); ctx.moveTo(s * 9, -322); ctx.lineTo(s * 9, 108); ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
  // fretting hand on the neck, strumming arm over the sound hole
  ctx.strokeStyle = rgba(PAL.figure, .99); ctx.lineWidth = 38; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(mx - 52 + sway, my - 30);
  ctx.quadraticCurveTo(mx - 168 + sway, my - 60, mx - 196 + sway, my - 176); ctx.stroke();
  ctx.fillStyle = '#8a5a44';
  ctx.beginPath(); ctx.arc(mx - 196 + sway, my - 182, 25, 0, 7); ctx.fill();
  const strum = Math.sin(t * 7.2) * 30;
  ctx.strokeStyle = rgba(PAL.figure, .99); ctx.lineWidth = 40;
  ctx.beginPath(); ctx.moveTo(mx + 72 + sway, my - 24);
  ctx.quadraticCurveTo(mx + 168 + sway, my + 44, gx - 6, gy - 58 + strum); ctx.stroke();
  ctx.fillStyle = '#8a5a44';
  ctx.beginPath(); ctx.arc(gx - 4, gy - 54 + strum, 24, 0, 7); ctx.fill();
  // floating music notes rising from the guitar
  for (let i = 0; i < 6; i++) {
    const ph = ((t * .14 + i / 6) % 1);
    const nx = gx - 30 + Math.sin(ph * 9 + i * 2.4) * 66 + ph * 120;
    const ny = gy - 130 - ph * 430;
    ctx.globalAlpha = Math.sin(ph * Math.PI) * .9;
    ctx.fillStyle = '#f2d8a8';
    ctx.beginPath(); ctx.ellipse(nx, ny, 15, 11, -.4, 0, 7); ctx.fill();
    ctx.fillRect(nx + 11, ny - 52, 5, 52);
    ctx.beginPath(); ctx.moveTo(nx + 11, ny - 52);
    ctx.quadraticCurveTo(nx + 40, ny - 44, nx + 34, ny - 16);
    ctx.quadraticCurveTo(nx + 26, ny - 34, nx + 16, ny - 38);
    ctx.closePath(); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // open guitar case on the cobblestones, coins inside
  const kx = 540 - cx, ky = 1530 + cy;
  ctx.fillStyle = 'rgba(16,10,28,0.5)';
  ctx.beginPath(); ctx.ellipse(kx, ky + 66, 300, 44, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#241832';
  ctx.beginPath(); ctx.ellipse(kx - 190, ky - 96, 150, 104, -.5, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.caseIn, .9);
  ctx.beginPath(); ctx.ellipse(kx - 190, ky - 96, 124, 82, -.5, 0, 7); ctx.fill();
  ctx.fillStyle = '#2c1e3e';
  ctx.beginPath(); ctx.ellipse(kx, ky, 292, 92, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.caseIn, .99);
  ctx.beginPath(); ctx.ellipse(kx, ky - 8, 262, 76, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#7c3a4e';
  ctx.beginPath(); ctx.ellipse(kx, ky - 14, 226, 60, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 9; i++) {
    const px = kx - 170 + hash(i * 5.3) * 340, py = ky - 34 + hash(i * 9.1) * 52;
    const glint = .6 + .4 * Math.sin(t * 4 + i * 2.1);
    ctx.fillStyle = rgba(PAL.coin, glint);
    ctx.beginPath(); ctx.ellipse(px, py, 19, 7, hash(i) - .5, 0, 7); ctx.fill();
  }
  // THE coin: falling in a loop, mid-air already at t=0
  const cph = ((t + 0.9) % 6) / 6;
  const fall = Math.min(1, cph / .3);
  const coinX = kx + 300 - fall * 190, coinY = ky - 430 + fall * fall * 392;
  if (cph < .42) {
    ctx.strokeStyle = 'rgba(242,198,109,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(coinX + 44, coinY - 96);
    ctx.quadraticCurveTo(coinX + 26, coinY - 40, coinX + 6, coinY - 14); ctx.stroke();
    ctx.save(); ctx.translate(coinX, coinY); ctx.rotate(fall * 5.2);
    ctx.fillStyle = rgba(PAL.coin, .99);
    ctx.beginPath(); ctx.ellipse(0, 0, 25, 25 * Math.abs(Math.cos(fall * 9)) + 5, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = '#c98f3a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 16 * Math.abs(Math.cos(fall * 9)) + 3, 0, 0, 7); ctx.stroke();
    ctx.restore();
    const sp = .5 + .5 * Math.sin(t * 14);
    ctx.strokeStyle = `rgba(255,240,200,${.85 * sp})`; ctx.lineWidth = 4;
    for (const a of [0, Math.PI / 2]) {
      ctx.beginPath();
      ctx.moveTo(coinX + Math.cos(a) * 38, coinY + Math.sin(a) * 38);
      ctx.lineTo(coinX - Math.cos(a) * 38, coinY - Math.sin(a) * 38); ctx.stroke();
    }
  } else if (cph < .55) {
    // landing ripple of light in the case
    const rp = (cph - .42) / .13;
    ctx.strokeStyle = `rgba(242,198,109,${.8 * (1 - rp)})`; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(kx + 110, ky - 30, 30 + rp * 90, 10 + rp * 26, 0, 0, 7); ctx.stroke();
  }
  // pigeons: the only audience so far
  for (const [px, py, sc, ph] of [[238, 1478, 1, 0], [330, 1562, 1.15, 1.8], [792, 1506, 1.05, 3.3], [866, 1590, 1.2, 5.0], [196, 1608, 1.25, 2.6]]) {
    const peck = Math.max(0, Math.sin(t * 2.6 + ph)) ** 3 * 16;
    const x = px - cx + Math.sin(t * .8 + ph) * 12, y = py + cy;
    ctx.fillStyle = 'rgba(120,116,150,0.95)';
    ctx.beginPath(); ctx.ellipse(x, y, 34 * sc, 24 * sc, -.25, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x - 26 * sc, y - 8 * sc);
    ctx.lineTo(x - 62 * sc, y + 12 * sc); ctx.lineTo(x - 24 * sc, y + 14 * sc); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(88,96,140,0.98)';
    ctx.beginPath(); ctx.arc(x + 30 * sc, y - 22 * sc + peck, 14 * sc, 0, 7); ctx.fill();
    ctx.fillStyle = '#e8a35c';
    ctx.beginPath(); ctx.moveTo(x + 42 * sc, y - 24 * sc + peck);
    ctx.lineTo(x + 56 * sc, y - 18 * sc + peck); ctx.lineTo(x + 42 * sc, y - 14 * sc + peck); ctx.closePath(); ctx.fill();
  }
  // two pigeons circling above the plaza
  ctx.strokeStyle = 'rgba(40,28,60,0.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const [bx, by, ph] of [[330, 700, 0], [720, 640, 2.2]]) {
    const x = bx + Math.sin(t * .55 + ph) * 90 - cx, y = by + Math.sin(t * 1.4 + ph) * 22 + cy;
    const flap = Math.sin(t * 9 + ph) * 14;
    ctx.beginPath(); ctx.moveTo(x - 30, y + flap); ctx.quadraticCurveTo(x - 8, y - 10, x, y);
    ctx.quadraticCurveTo(x + 10, y - 10, x + 32, y + flap); ctx.stroke();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawPlaza(t, cx, cy);
  drawMusician(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 430 - cx, 1000 + cy, 84, 760 + cy, 'no crowd yet', { size: 37 });
  note(t, 20.0, 26.0, 650 - cx, 1496 + cy, 640, 640 + cy, 'one coin, one believer', { size: 34 });
  note(t, 32.0, 38.0, 470 - cx, 1220 + cy, 84, 1080 + cy, 'play anyway', { size: 37 });
  note(t, 39.0, 46.0, 700 - cx, 560 + cy, 660, 1040 + cy, 'the applause finds you', { size: 34 });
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
