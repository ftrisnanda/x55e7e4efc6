// The Storm Passes. You Remain. — film 52 (SERIES 2, batch 3, 15 Dec 2026)
// House in a night storm, dark navy + warm window. HOOK: window already
// glowing bright in heavy rain at t=0. Rain eases, dawn hints by the end.
// Pale ink notes over dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.888, "Look outside your window tonight, friend. The storm is loud, and it feels completely endless."],
  ['v02', 6.5, 5.033, "But storms have never once stayed forever. Not one single storm in all of history."],
  ['v03', 13.0, 5.287, "Your little house is still standing tonight, warm light in the window, heart still beating."],
  ['v04', 19.0, 5.172, "You have survived every hard night so far. Look at you. Your record is perfect."],
  ['v05', 25.0, 5.184, "The rain will slow down. The wind will tire. The sky will remember blue again."],
  ['v06', 31.0, 5.332, "And when the dark clouds finally move on, you will still be here, breathing and growing."],
  ['v07', 37.0, 5.5, "So hold on through this loud, dark hour. Morning is already quietly on its way."],
  ['v08', 52.0, 1.963, "The storm passes. You remain."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#141c30', skyBot: '#2a3854', cloud: '#1d2740', cloudHi: '#33456a',
  ground: '#1c2638', groundWet: '#26334c', path: '#3a4a66',
  wall: '#4a4238', wallDark: '#3a332b', roof: '#2e2a33', roofHi: '#453f4d',
  trim: '#d8cbb2', door: '#6e3b2e', brick: '#5a4038',
  winGlow: '#ffca6a', winHot: '#ffe9b0', winFrame: '#2c2620', silhouette: '#4a2c1c',
  tree: '#141a26', rain: '#a8c4e0', puddle: '#46608a', lamp: '#ffd98a',
  dawn: '#e8a06a',
  ink: '#f2ead8', note: '#f2ead8', mono: '#e8dcc2', subInk: '#fdf3e0', halo: '#0c101c',
  subBand: 'rgba(14,18,30,0.78)',
};
const MONO_TXT = 'YOU REMAIN.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 470;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const RAIN = [], SPLASH = [], CLOUDS = [];
function build() {
  withSeed(52, () => {
    for (let i = 0; i < 150; i++) RAIN.push({ x: rnd(-200, 1280), y: rnd(0, 1920), sp: rnd(900, 1400), len: rnd(34, 64), a: rnd(.25, .6) });
    for (let i = 0; i < 40; i++) SPLASH.push({ x: rnd(40, 1040), y: rnd(1500, 1860), ph: rnd(0, 1) });
    for (let i = 0; i < 7; i++) CLOUDS.push({ x: rnd(-300, 1100), y: rnd(60, 420), r: rnd(150, 300), sp: rnd(14, 30) });
  });
  window.PL_COUNTS = { storm: 16, house: 14, window: 6, rain: 150, splashes: 40, tree: 8, fence: 10, notes: 4, mono: 1, totalObjects: 58 };
}
// storm strength: full until ~38 s, easing to a drizzle + dawn by 60 s
const stormK = t => 1 - .78 * ss(seg(t, 38, 58));
function drawSky(t, cx, cy) {
  const dawn = ss(seg(t, 44, 60));
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(mixc(PAL.skyTop, '#3a4470', dawn * .7), .99));
  g.addColorStop(.55, rgba(mixc(PAL.skyBot, '#7a6a7e', dawn * .55), .99));
  g.addColorStop(.78, rgba(mixc(PAL.ground, '#4a4450', dawn * .4), .99));
  g.addColorStop(1, rgba(PAL.ground, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // dawn glow low on the horizon, growing late
  if (dawn > 0) {
    const dg = ctx.createRadialGradient(540, 1420, 60, 540, 1420, 900);
    dg.addColorStop(0, `rgba(232,160,106,${.34 * dawn})`); dg.addColorStop(1, 'rgba(232,160,106,0)');
    ctx.fillStyle = dg; ctx.fillRect(0, 0, W, H);
  }
  // moon behind cloud, emerging as storm eases
  ctx.globalAlpha = .25 + .65 * (1 - stormK(t));
  ctx.fillStyle = 'rgba(240,244,250,0.92)';
  ctx.beginPath(); ctx.arc(856 - cx, 252 + cy, 56, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(mixc(PAL.skyTop, '#3a4470', dawn * .7), .9);
  ctx.beginPath(); ctx.arc(828 - cx, 236 + cy, 48, 0, 7); ctx.fill();
  ctx.globalAlpha = 1;
  // racing storm clouds
  for (const c of CLOUDS) {
    const x = ((c.x + t * c.sp * (0.4 + stormK(t))) % 1600) - 260 - cx;
    ctx.fillStyle = rgba(PAL.cloud, .82);
    for (const [dx, dy, r] of [[0, 0, 1], [-.55, .18, .7], [.55, .15, .75], [.1, -.3, .62]]) {
      ctx.beginPath(); ctx.ellipse(x + dx * c.r, c.y + dy * c.r * .5 + cy, c.r * r, c.r * r * .42, 0, 0, 7); ctx.fill();
    }
    ctx.fillStyle = rgba(PAL.cloudHi, .35);
    ctx.beginPath(); ctx.ellipse(x, c.y - c.r * .22 + cy, c.r * .8, c.r * .3, 0, Math.PI, 7); ctx.fill();
  }
  // distant hills + neighbour rooftops, dark
  ctx.fillStyle = rgba('#182136', .95);
  ctx.beginPath();
  ctx.moveTo(0, 1330 + cy); ctx.quadraticCurveTo(260 - cx, 1240 + cy, 520 - cx, 1310 + cy);
  ctx.quadraticCurveTo(800 - cx, 1380 + cy, 1080, 1300 + cy); ctx.lineTo(1080, 1920); ctx.lineTo(0, 1920);
  ctx.closePath(); ctx.fill();
  // ground
  ctx.fillStyle = rgba(PAL.groundWet, .98); ctx.fillRect(0, 1460 + cy, W, 460);
  ctx.fillStyle = rgba(PAL.ground, .9); ctx.fillRect(0, 1460 + cy, W, 26);
}
function drawHouse(t, cx, cy) {
  const HX = 540 - cx, base = 1470 + cy;
  // warm light spill on wet ground
  const spill = ctx.createRadialGradient(HX - 60, base - 260, 40, HX - 60, base - 60, 640);
  spill.addColorStop(0, 'rgba(255,190,100,0.30)'); spill.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = spill; ctx.fillRect(0, 700, W, 1220);
  // path to door with puddle reflections
  ctx.fillStyle = rgba(PAL.path, .9);
  ctx.beginPath();
  ctx.moveTo(HX + 96, base); ctx.lineTo(HX + 196, base); ctx.lineTo(HX + 300, 1920); ctx.lineTo(HX + 40, 1920);
  ctx.closePath(); ctx.fill();
  for (const [px, py, pr] of [[HX - 260, 1600, 130], [HX + 190, 1700, 150], [HX - 90, 1800, 190], [HX + 330, 1580, 96]]) {
    ctx.fillStyle = rgba(PAL.puddle, .55);
    ctx.beginPath(); ctx.ellipse(px, py + cy, pr, pr * .22, 0, 0, 7); ctx.fill();
    ctx.fillStyle = `rgba(255,205,120,${.20 + .08 * Math.sin(t * 3 + px)})`;
    ctx.beginPath(); ctx.ellipse(px - 20, py + cy, pr * .5, pr * .1, 0, 0, 7); ctx.fill();
  }
  // house body
  const wallG = ctx.createLinearGradient(HX - 300, base - 560, HX + 300, base);
  wallG.addColorStop(0, rgba(PAL.wall, .99)); wallG.addColorStop(1, rgba(PAL.wallDark, .99));
  ctx.fillStyle = wallG; ctx.fillRect(HX - 296, base - 540, 592, 540);
  // siding lines
  ctx.strokeStyle = 'rgba(20,16,12,0.35)'; ctx.lineWidth = 3;
  for (let i = 1; i < 9; i++) { ctx.beginPath(); ctx.moveTo(HX - 296, base - 540 + i * 60); ctx.lineTo(HX + 296, base - 540 + i * 60); ctx.stroke(); }
  // roof
  ctx.fillStyle = rgba(PAL.roof, .99);
  ctx.beginPath();
  ctx.moveTo(HX - 356, base - 530); ctx.lineTo(HX, base - 830); ctx.lineTo(HX + 356, base - 530);
  ctx.lineTo(HX + 316, base - 530); ctx.lineTo(HX, base - 786); ctx.lineTo(HX - 316, base - 530);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.roofHi, .8); ctx.lineWidth = 5;
  for (let i = 1; i < 5; i++) {
    const f = i / 5;
    ctx.beginPath(); ctx.moveTo(HX - 356 + 356 * f, base - 530 - 300 * f); ctx.lineTo(HX + 356 - 356 * f, base - 530 - 300 * f); ctx.stroke();
  }
  // gable triangle + round attic window (dim)
  ctx.fillStyle = rgba(PAL.wallDark, .99);
  ctx.beginPath(); ctx.moveTo(HX - 296, base - 540); ctx.lineTo(HX, base - 800); ctx.lineTo(HX + 296, base - 540); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,205,120,0.55)';
  ctx.beginPath(); ctx.arc(HX, base - 640, 42, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.winFrame, .98); ctx.lineWidth = 9;
  ctx.beginPath(); ctx.arc(HX, base - 640, 42, 0, 7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(HX - 42, base - 640); ctx.lineTo(HX + 42, base - 640); ctx.moveTo(HX, base - 682); ctx.lineTo(HX, base - 598); ctx.stroke();
  // chimney + smoke torn sideways by wind
  ctx.fillStyle = rgba(PAL.brick, .99); ctx.fillRect(HX + 176, base - 856, 76, 170);
  ctx.fillStyle = rgba(PAL.roof, .99); ctx.fillRect(HX + 164, base - 872, 100, 24);
  const wind = stormK(t);
  for (let i = 0; i < 6; i++) {
    const ph = ((t * .24 + i / 6) % 1);
    const sx = HX + 214 + ph * (120 + 340 * wind), sy = base - 886 - ph * 130 + Math.sin(ph * 9 + i) * 12;
    ctx.fillStyle = `rgba(190,200,220,${(1 - ph) * .34})`;
    ctx.beginPath(); ctx.ellipse(sx, sy, 26 + ph * 66, 16 + ph * 30, -.3 * wind, 0, 7); ctx.fill();
  }
  // THE WINDOW — focus: already glowing bright at t=0
  const WX = HX - 196, WY = base - 470, WW = 252, WH = 320;
  const flick = .94 + .06 * Math.sin(t * 7.3) * Math.sin(t * 3.1);
  const glow = ctx.createRadialGradient(WX + WW / 2, WY + WH / 2, 30, WX + WW / 2, WY + WH / 2, 460);
  glow.addColorStop(0, `rgba(255,200,105,${.5 * flick})`); glow.addColorStop(1, 'rgba(255,200,105,0)');
  ctx.fillStyle = glow; ctx.fillRect(WX - 460, WY - 460, WW + 920, WH + 920);
  ctx.fillStyle = rgba(PAL.trim, .99); ctx.fillRect(WX - 16, WY - 16, WW + 32, WH + 32);
  const wg = ctx.createLinearGradient(WX, WY, WX, WY + WH);
  wg.addColorStop(0, rgba(PAL.winHot, .99)); wg.addColorStop(1, rgba(PAL.winGlow, .99));
  ctx.fillStyle = wg; ctx.fillRect(WX, WY, WW, WH);
  // curtains
  ctx.fillStyle = 'rgba(190,90,70,0.85)';
  ctx.beginPath(); ctx.moveTo(WX, WY); ctx.quadraticCurveTo(WX + 66, WY + WH * .5, WX + 30, WY + WH); ctx.lineTo(WX, WY + WH); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(WX + WW, WY); ctx.quadraticCurveTo(WX + WW - 66, WY + WH * .5, WX + WW - 30, WY + WH); ctx.lineTo(WX + WW, WY + WH); ctx.closePath(); ctx.fill();
  // silhouette: person with a warm mug, cat on the sill
  const bob = Math.sin(t * 1.4) * 3;
  ctx.fillStyle = rgba(PAL.silhouette, .96);
  ctx.beginPath(); ctx.arc(WX + 118, WY + 168 + bob, 40, 0, 7); ctx.fill(); // head
  ctx.beginPath(); ctx.ellipse(WX + 118, WY + WH + 6, 74, 96, 0, Math.PI, 7); ctx.fill(); // shoulders
  ctx.beginPath(); ctx.roundRect(WX + 158, WY + 226 + bob, 34, 28, 6); ctx.fill(); // mug
  ctx.strokeStyle = 'rgba(255,240,210,0.85)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) { // mug steam
    const ph = ((t * .5 + i * .5) % 1);
    ctx.globalAlpha = (1 - ph) * .8;
    ctx.beginPath(); ctx.moveTo(WX + 168 + i * 12, WY + 220 + bob - ph * 34);
    ctx.quadraticCurveTo(WX + 160 + i * 12, WY + 204 + bob - ph * 34, WX + 172 + i * 12, WY + 190 + bob - ph * 34); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // cat silhouette sitting on sill, tail flicking
  const catX = WX + 196, catY = WY + WH - 6;
  ctx.fillStyle = rgba(PAL.silhouette, .96);
  ctx.beginPath(); ctx.ellipse(catX, catY - 30, 30, 36, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(catX, catY - 76, 21, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.moveTo(catX - 18, catY - 88); ctx.lineTo(catX - 12, catY - 108); ctx.lineTo(catX - 2, catY - 90); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(catX + 18, catY - 88); ctx.lineTo(catX + 12, catY - 108); ctx.lineTo(catX + 2, catY - 90); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.silhouette, .96); ctx.lineWidth = 11;
  ctx.beginPath(); ctx.moveTo(catX + 26, catY - 8);
  ctx.quadraticCurveTo(catX + 62, catY - 26, catX + 56 + Math.sin(t * 2.6) * 12, catY - 66); ctx.stroke();
  // window frame cross + sill
  ctx.strokeStyle = rgba(PAL.winFrame, .98); ctx.lineWidth = 13;
  ctx.strokeRect(WX, WY, WW, WH);
  ctx.beginPath(); ctx.moveTo(WX + WW / 2, WY); ctx.lineTo(WX + WW / 2, WY + WH); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(WX, WY + WH / 2); ctx.lineTo(WX + WW, WY + WH / 2); ctx.stroke();
  ctx.fillStyle = rgba(PAL.trim, .99); ctx.fillRect(WX - 26, WY + WH + 14, WW + 52, 20);
  // door + porch lamp right
  const DX = HX + 118, DY = base - 400;
  ctx.fillStyle = rgba(PAL.trim, .99); ctx.fillRect(DX - 12, DY - 12, 164, 412);
  ctx.fillStyle = rgba(PAL.door, .99); ctx.fillRect(DX, DY, 140, 400);
  ctx.fillStyle = 'rgba(255,205,120,0.8)'; ctx.fillRect(DX + 34, DY + 36, 72, 96); // door glass
  ctx.strokeStyle = rgba(PAL.winFrame, .9); ctx.lineWidth = 7; ctx.strokeRect(DX + 34, DY + 36, 72, 96);
  ctx.fillStyle = rgba(PAL.lamp, .98); ctx.beginPath(); ctx.arc(DX + 112, DY + 216, 11, 0, 7); ctx.fill(); // knob
  const lampF = .9 + .1 * Math.sin(t * 11) * stormK(t);
  const lg = ctx.createRadialGradient(DX + 196, DY + 60, 8, DX + 196, DY + 60, 190);
  lg.addColorStop(0, `rgba(255,215,140,${.55 * lampF})`); lg.addColorStop(1, 'rgba(255,215,140,0)');
  ctx.fillStyle = lg; ctx.fillRect(DX, DY - 130, 390, 390);
  ctx.strokeStyle = rgba(PAL.winFrame, .98); ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(DX + 168, DY + 8); ctx.lineTo(DX + 196, DY + 8); ctx.lineTo(DX + 196, DY + 34); ctx.stroke();
  ctx.fillStyle = `rgba(255,217,138,${.95 * lampF})`;
  ctx.beginPath(); ctx.roundRect(DX + 176, DY + 34, 40, 56, 8); ctx.fill();
  ctx.fillStyle = rgba(PAL.winFrame, .98); ctx.fillRect(DX + 170, DY + 26, 52, 12); ctx.fillRect(DX + 170, DY + 90, 52, 10);
  // fence + mailbox foreground
  ctx.fillStyle = rgba('#232c40', .98);
  for (let i = 0; i < 6; i++) {
    const fx = 30 + i * 86 - cx;
    if (fx > HX - 330 && fx < HX + 330) continue;
    ctx.beginPath(); ctx.moveTo(fx, 1560 + cy); ctx.lineTo(fx + 17, 1526 + cy); ctx.lineTo(fx + 34, 1560 + cy); ctx.lineTo(fx + 34, 1660 + cy); ctx.lineTo(fx, 1660 + cy); ctx.closePath(); ctx.fill();
  }
  ctx.fillRect(0, 1586 + cy, 250 - cx, 16); ctx.fillRect(830 - cx, 1586 + cy, 250, 16);
  ctx.fillStyle = rgba('#2c3850', .99);
  ctx.fillRect(884 - cx, 1560 + cy, 18, 150);
  ctx.beginPath(); ctx.roundRect(842 - cx, 1496 + cy, 104, 66, 30); ctx.fill();
  ctx.fillStyle = rgba(PAL.heart || '#b8483a', .95); ctx.fillRect(938 - cx, 1478 + cy, 10, 44);
  ctx.fillStyle = '#b8483a'; ctx.fillRect(938 - cx, 1478 + cy, 34, 20);
}
function drawTree(t, cx, cy) {
  // wind-bent tree left, leaves streaming
  const bend = stormK(t) * (26 + 14 * Math.sin(t * 1.9));
  const TX = 128 - cx, TY = 1480 + cy;
  ctx.strokeStyle = rgba(PAL.tree, .99); ctx.lineCap = 'round';
  ctx.lineWidth = 44;
  ctx.beginPath(); ctx.moveTo(TX, TY); ctx.quadraticCurveTo(TX + bend * .4, TY - 320, TX + bend, TY - 560); ctx.stroke();
  ctx.lineWidth = 20;
  const branches = [[-120, -700], [60, -760], [170, -640], [-40, -820], [120, -840]];
  for (const [dx, dy] of branches) {
    ctx.beginPath(); ctx.moveTo(TX + bend * .8, TY - 500);
    ctx.quadraticCurveTo(TX + bend + dx * .5, TY + dy * .8, TX + bend * 1.5 + dx, TY + dy); ctx.stroke();
  }
  withSeed(521, () => {
    for (let i = 0; i < 46; i++) {
      const a = rnd(0, 6.28), r = rnd(30, 210);
      const lx = TX + bend * 1.4 + 30 + Math.cos(a) * r * 1.25 + Math.sin(t * 3 + i) * 8 * stormK(t);
      const ly = TY - 740 + Math.sin(a) * r * .72;
      ctx.fillStyle = rgba(pick(['#1e2c22', '#26382a', '#182420']), .92);
      ctx.beginPath(); ctx.ellipse(lx, ly, rnd(16, 30), rnd(10, 18), a, 0, 7); ctx.fill();
    }
    // leaves torn off, streaming right
    for (let i = 0; i < 16; i++) {
      const ph = ((t * .16 * (0.4 + stormK(t)) + i / 16) % 1);
      const lx = TX + 120 + ph * 900, ly = TY - 760 + ph * 420 + Math.sin(ph * 14 + i * 2) * 44;
      ctx.globalAlpha = (1 - ph) * .85;
      ctx.fillStyle = rgba('#2e4632', .95);
      ctx.beginPath(); ctx.ellipse(lx, ly, 13, 7, ph * 9 + i, 0, 7); ctx.fill();
    }
    ctx.globalAlpha = 1;
  });
}
function drawRain(t, cx, cy) {
  const k = stormK(t);
  const slant = 240 * k + 40;
  ctx.lineCap = 'round';
  for (const r of RAIN) {
    const y = ((r.y + t * r.sp) % 2100) - 90;
    const x = r.x + (y / 2100) * slant - cx;
    ctx.strokeStyle = `rgba(168,196,224,${r.a * (0.25 + 0.75 * k)})`;
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(x, y + cy);
    ctx.lineTo(x - slant / r.sp * r.len, y + r.len + cy); ctx.stroke();
  }
  // splashes on the wet ground
  for (const s of SPLASH) {
    const ph = ((t * 1.6 + s.ph) % 1);
    ctx.strokeStyle = `rgba(190,214,240,${(1 - ph) * .5 * (0.3 + 0.7 * k)})`;
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(s.x - cx, s.y + cy, 6 + ph * 26, 2.5 + ph * 8, 0, 0, 7); ctx.stroke();
  }
  // occasional soft lightning brightening (never a hard flash)
  const flash = Math.max(0, Math.sin(t * .83) - .985) * 40 * k + Math.max(0, Math.sin(t * .47 + 2) - .99) * 30 * k;
  if (flash > 0) { ctx.fillStyle = `rgba(200,214,245,${Math.min(.22, flash)})`; ctx.fillRect(0, 0, W, H); }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSky(t, cx, cy);
  drawTree(t, cx, cy);
  drawHouse(t, cx, cy);
  drawRain(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 400 - cx, 1060 + cy, 96, 880, 'storms never stay', { size: 34 });
  note(t, 20.0, 26.0, 470 - cx, 1150 + cy, 110, 1300, 'still standing', { size: 34 });
  note(t, 32.0, 38.0, 610 - cx, 1000 + cy, 700, 850, 'your record is perfect', { size: 32 });
  note(t, 38.0, 45.0, 540 - cx, 760 + cy, 660, 600, 'morning is coming', { size: 34 });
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
