// Fall Seven Times, Stand Eight — film 55 (SERIES 2, batch 3, 15 Dec 2026)
// Dojo, wood + white gi: a figure presses one hand into the tatami and
// rises, slowly, all the way to standing. HOOK: hand already pressing
// the mat at t=0, body already half-risen. Dark ink notes, light halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.774, "You fell again today, and a quiet voice whispered that maybe you should stay down."],
  ['v02', 6.5, 5.909, "But falling is not the opposite of progress, friend. Falling is how every master began."],
  ['v03', 13.0, 6.193, "The old proverb says it plainly: fall seven times, stand up eight. That is the whole secret."],
  ['v04', 19.6, 4.805, "Nobody counts how gracefully you rise. They only notice that you rise at all."],
  ['v05', 25.0, 5.356, "Your knees may shake and your pride may sting. Rise anyway, friend, rise anyway."],
  ['v06', 31.0, 4.091, "Every time you get back up, you are teaching your heart a brand new strength."],
  ['v07', 37.0, 4.473, "So press your hands into the floor, breathe deep, and stand one more time."],
  ['v08', 52.0, 2.194, "Fall seven times. Stand eight."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wallTop: '#e8dcc4', wallBot: '#dcc9a4', beam: '#6e4a2e', beamDark: '#553822',
  shoji: '#f7efdc', shojiGlow: '#fdf6e2', frame: '#8a6238',
  floor: '#b0824e', floorDark: '#96683c', tatami: '#c2b87e', tatamiDark: '#a89c62', tatamiEdge: '#4a5a3e',
  gi: '#faf6ec', giShade: '#e4dcc8', giLine: '#c9bda0', belt: '#b8402e', beltDark: '#93301f',
  skin: '#c98d5f', skinDark: '#a8703f', hair: '#2c2118',
  leaf: '#4a7a45', leafDark: '#3a6338', pot: '#7a4a34', scroll: '#f4ecd8', enso: '#33302c',
  ink: '#4a3826', note: '#4a3826', mono: '#8a4a2e', subInk: '#fdf3e0', halo: '#fdf3d8',
  subBand: 'rgba(62,44,26,0.78)',
};
const MONO_TXT = 'FALL SEVEN. STAND EIGHT.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const DUST = [];
function build() {
  withSeed(55, () => {
    for (let i = 0; i < 28; i++) DUST.push({ x: rnd(80, 1000), y: rnd(260, 1400), r: rnd(1.3, 3.2), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { dojo: 20, tatami: 6, figure: 12, hand: 4, bonsai: 6, scroll: 3, dust: 28, notes: 4, mono: 1, totalObjects: 56 };
}
function drawDojo(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.wallTop, .99)); g.addColorStop(.62, rgba(PAL.wallBot, .99)); g.addColorStop(1, rgba(PAL.floor, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // shoji screens across the back, soft daylight
  for (let i = 0; i < 4; i++) {
    const SX = 36 + i * 262 - cx, SY = 150 + cy;
    ctx.fillStyle = rgba(PAL.frame, .98); ctx.fillRect(SX - 8, SY - 8, 246, 616);
    const sg = ctx.createLinearGradient(SX, SY, SX, SY + 600);
    sg.addColorStop(0, rgba(PAL.shojiGlow, .99)); sg.addColorStop(1, rgba(PAL.shoji, .99));
    ctx.fillStyle = sg; ctx.fillRect(SX, SY, 230, 600);
    ctx.strokeStyle = 'rgba(138,98,56,0.75)'; ctx.lineWidth = 6;
    for (let r = 1; r < 5; r++) { ctx.beginPath(); ctx.moveTo(SX, SY + r * 120); ctx.lineTo(SX + 230, SY + r * 120); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(SX + 115, SY); ctx.lineTo(SX + 115, SY + 600); ctx.stroke();
  }
  // soft silhouettes behind shoji: bamboo shadows swaying
  ctx.strokeStyle = 'rgba(120,130,90,0.4)'; ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (const bx of [180, 700, 900]) {
    const sway = Math.sin(t * .8 + bx) * 10;
    ctx.beginPath(); ctx.moveTo(bx - cx, 750 + cy);
    ctx.quadraticCurveTo(bx + sway - cx, 460 + cy, bx + sway * 1.6 - cx, 180 + cy); ctx.stroke();
    ctx.lineWidth = 5;
    for (let i = 0; i < 5; i++) {
      const ly = 260 + i * 96;
      ctx.beginPath(); ctx.moveTo(bx + sway - cx, ly + cy);
      ctx.quadraticCurveTo(bx + 60 + sway - cx, ly - 26 + cy, bx + 96 + sway - cx, ly - 6 + cy); ctx.stroke();
    }
    ctx.lineWidth = 9;
  }
  // beams
  ctx.fillStyle = rgba(PAL.beam, .99); ctx.fillRect(0, 96 + cy, W, 44);
  ctx.fillStyle = rgba(PAL.beamDark, .99); ctx.fillRect(0, 132 + cy, W, 10);
  ctx.fillRect(0, 758 + cy, W, 34);
  // hanging scroll with enso, right
  const SCX = 872 - cx, SCY = 820 + cy;
  ctx.fillStyle = rgba(PAL.scroll, .98); ctx.fillRect(SCX, SCY, 150, 300);
  ctx.strokeStyle = rgba(PAL.frame, .9); ctx.lineWidth = 5; ctx.strokeRect(SCX, SCY, 150, 300);
  ctx.fillStyle = rgba(PAL.beamDark, .99); ctx.fillRect(SCX - 12, SCY - 16, 174, 18); ctx.fillRect(SCX - 12, SCY + 298, 174, 18);
  ctx.strokeStyle = rgba(PAL.enso, .92); ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    ctx.lineWidth = 17 - k * 5;
    ctx.beginPath(); ctx.arc(SCX + 75, SCY + 118, 52 - k * 3, -2.4 + k * .14, 2.9 - k * .1); ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.belt, .95); ctx.fillRect(SCX + 104, SCY + 236, 30, 30);
  ctx.fillStyle = rgba(PAL.scroll, .98); ctx.font = '700 22px Caveat'; ctx.textAlign = 'center';
  ctx.fillText('8', SCX + 119, SCY + 259); ctx.textAlign = 'left';
  // bonsai on a stand, left
  const BX = 150 - cx, BY = 1120 + cy;
  ctx.fillStyle = rgba(PAL.beam, .99); ctx.fillRect(BX - 96, BY + 66, 192, 18);
  ctx.fillRect(BX - 80, BY + 84, 16, 120); ctx.fillRect(BX + 64, BY + 84, 16, 120);
  ctx.fillStyle = rgba(PAL.pot, .99);
  ctx.beginPath(); ctx.moveTo(BX - 78, BY + 6); ctx.lineTo(BX + 78, BY + 6); ctx.lineTo(BX + 58, BY + 66); ctx.lineTo(BX - 58, BY + 66); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba('#4a3626', .99); ctx.lineWidth = 21; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(BX, BY + 8); ctx.quadraticCurveTo(BX - 34, BY - 70, BX + 16, BY - 128); ctx.stroke();
  ctx.lineWidth = 12;
  ctx.beginPath(); ctx.moveTo(BX - 8, BY - 62); ctx.quadraticCurveTo(BX - 74, BY - 96, BX - 104, BY - 140); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(BX + 10, BY - 104); ctx.quadraticCurveTo(BX + 70, BY - 128, BX + 96, BY - 168); ctx.stroke();
  withSeed(551, () => {
    for (const [lx, ly, lr] of [[-104, -152, 56], [16, -152, 66], [96, -180, 54], [-30, -196, 48]]) {
      for (let i = 0; i < 22; i++) {
        const a = rnd(0, 6.28), r = Math.sqrt(rnd()) * lr;
        ctx.fillStyle = rgba(pick([PAL.leaf, PAL.leafDark, '#5c8f52']), .92);
        ctx.beginPath(); ctx.ellipse(BX + lx + Math.cos(a) * r * 1.25, BY + ly + Math.sin(a) * r * .55, rnd(11, 19), rnd(7, 12), a, 0, 7); ctx.fill();
      }
    }
  });
  // wooden floor
  ctx.fillStyle = rgba(PAL.floor, .99); ctx.fillRect(0, 1270 + cy, W, 650);
  ctx.strokeStyle = 'rgba(110,72,38,0.5)'; ctx.lineWidth = 4;
  for (const x of [-200, 60, 320, 580, 840, 1100]) { ctx.beginPath(); ctx.moveTo(540 + (x - 540) * .6 - cx, 1270 + cy); ctx.lineTo(x - cx, 1920); ctx.stroke(); }
  for (const y of [1400, 1560, 1760]) { ctx.beginPath(); ctx.moveTo(0, y + cy); ctx.lineTo(W, y + cy); ctx.stroke(); }
  // tatami mats centre (3), perspective quads
  const mat = (x0, x1, y0, y1) => {
    ctx.fillStyle = rgba(PAL.tatami, .99);
    ctx.beginPath(); ctx.moveTo(x0 - cx, y0 + cy); ctx.lineTo(x1 - cx, y0 + cy); ctx.lineTo(x1 + 26 - cx, y1 + cy); ctx.lineTo(x0 - 26 - cx, y1 + cy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = rgba(PAL.tatamiEdge, .95); ctx.lineWidth = 13; ctx.stroke();
    ctx.strokeStyle = 'rgba(140,128,74,0.55)'; ctx.lineWidth = 3;
    for (let i = 1; i < 6; i++) {
      const yy = y0 + (y1 - y0) * i / 6;
      ctx.beginPath(); ctx.moveTo(x0 - 26 * i / 6 - cx, yy + cy); ctx.lineTo(x1 + 26 * i / 6 - cx, yy + cy); ctx.stroke();
    }
  };
  mat(150, 462, 1296, 1506);
  mat(474, 786, 1296, 1506);
  mat(306, 618, 1518, 1760);
  // light shaft from shoji
  const lg = ctx.createLinearGradient(300, 200, 760, 1500);
  lg.addColorStop(0, 'rgba(255,244,210,0.30)'); lg.addColorStop(1, 'rgba(255,244,210,0)');
  ctx.fillStyle = lg;
  ctx.beginPath(); ctx.moveTo(120 - cx, 760 + cy); ctx.lineTo(760 - cx, 760 + cy); ctx.lineTo(980 - cx, 1520 + cy); ctx.lineTo(300 - cx, 1520 + cy); ctx.closePath(); ctx.fill();
  for (const d of DUST) {
    ctx.globalAlpha = .18 + .3 * Math.abs(Math.sin(t * .7 + d.ph));
    ctx.fillStyle = 'rgba(255,240,200,0.95)';
    ctx.beginPath(); ctx.arc(d.x + Math.sin(t * .5 + d.ph) * 14 - cx, d.y + cy, d.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function limb(x0, y0, x1, y1, x2, y2, w, col) {
  ctx.strokeStyle = rgba(col, .99); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  ctx.strokeStyle = 'rgba(160,145,115,0.55)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(x0 + w * .3, y0); ctx.lineTo(x1 + w * .3, y1); ctx.lineTo(x2 + w * .3, y2); ctx.stroke();
}
function drawFigure(t, cx, cy) {
  // rise: kneeling half-risen -> standing tall, with early struggle wobble
  let p = ss(seg(t, 2, 46));
  p = clamp(p + (1 - p) * Math.sin(t * 2.6) * .012);
  const MAT = 1396 + cy;
  const hipX = lerp(496, 540, p) - cx, hipY = lerp(1178, 902, p) + cy;
  const lean = lerp(.86, .07, p); // torso tilt from vertical, radians
  const torsoLen = 330;
  const shX = hipX + Math.sin(lean) * torsoLen, shY = hipY - Math.cos(lean) * torsoLen;
  const headX = shX + Math.sin(lean) * 86, headY = shY - Math.cos(lean) * 86;
  // shadow on tatami
  ctx.fillStyle = 'rgba(80,66,36,0.35)';
  ctx.beginPath(); ctx.ellipse(540 - cx, MAT + 26, lerp(300, 190, p), 34, 0, 0, 7); ctx.fill();
  // back leg: kneeling shin on mat -> standing
  const bkX = lerp(392, 512, p) - cx, bkY = lerp(MAT - 16, 1150 + cy, p);
  const bfX = lerp(316, 500, p) - cx, bfY = MAT;
  limb(hipX - 16, hipY + 16, bkX, bkY, bfX, bfY - 8, 74, PAL.giShade);
  // front leg: knee up, foot planted -> standing
  const fkX = lerp(648, 576, p) - cx, fkY = lerp(1246, 1150, p) + cy;
  const ffX = lerp(656, 592, p) - cx, ffY = MAT;
  limb(hipX + 20, hipY + 14, fkX, fkY, ffX, ffY - 8, 78, PAL.gi);
  // bare feet
  for (const [fx, fy] of [[bfX, bfY], [ffX, ffY]]) {
    ctx.fillStyle = rgba(PAL.skin, .99);
    ctx.beginPath(); ctx.ellipse(fx + 22, fy - 4, 44, 17, 0, 0, 7); ctx.fill();
    for (let toe = 0; toe < 4; toe++) { ctx.beginPath(); ctx.arc(fx + 58 - toe * 4, fy - 8 + toe * 5, 7 - toe, 0, 7); ctx.fill(); }
  }
  // far arm resting on front knee -> hangs at side
  const faHX = lerp(fkX - 6, hipX - 88, p), faHY = lerp(fkY - 26, hipY + 128, p);
  limb(shX - 26, shY + 22, lerp(shX + 60, hipX - 96, p), lerp(shY + 150, hipY - 60, p), faHX, faHY, 56, PAL.giShade);
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(faHX, faHY + 12, 30, 24, .4, 0, 7); ctx.fill();
  // torso gi: tapered shape hip->shoulders
  const px = Math.cos(lean), py = Math.sin(lean); // perpendicular
  ctx.fillStyle = rgba(PAL.gi, .99);
  ctx.beginPath();
  ctx.moveTo(hipX - px * 88, hipY - py * 88);
  ctx.lineTo(shX - px * 104, shY - py * 104);
  ctx.quadraticCurveTo(shX + Math.sin(lean) * 40, shY - Math.cos(lean) * 40, shX + px * 104, shY + py * 104);
  ctx.lineTo(hipX + px * 92, hipY + py * 92);
  ctx.quadraticCurveTo(hipX - Math.sin(lean) * 30, hipY + Math.cos(lean) * 30 + 40, hipX - px * 88, hipY - py * 88);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.giLine, .9); ctx.lineWidth = 5; ctx.stroke();
  // gi skirt flaps over hips
  ctx.fillStyle = rgba(PAL.giShade, .98);
  ctx.beginPath();
  ctx.moveTo(hipX - px * 92, hipY - py * 92); ctx.lineTo(hipX + px * 96, hipY + py * 96);
  ctx.lineTo(hipX + px * 80 + 14, hipY + py * 80 + 118); ctx.lineTo(hipX - px * 76 + 6, hipY - py * 76 + 112);
  ctx.closePath(); ctx.fill();
  // V collar
  ctx.strokeStyle = rgba(PAL.giLine, .95); ctx.lineWidth = 9; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(shX - px * 62 + Math.sin(lean) * 6, shY - py * 62 - Math.cos(lean) * 6);
  ctx.lineTo(shX + Math.sin(lean) * 128, shY - Math.cos(lean) * 128 + 128);
  ctx.lineTo(shX + px * 62 + Math.sin(lean) * 6, shY + py * 62 - Math.cos(lean) * 6);
  ctx.stroke();
  // belt, red, knot + tails swaying
  ctx.save(); ctx.translate(hipX, hipY - 6); ctx.rotate(lean * .55);
  ctx.fillStyle = rgba(PAL.belt, .99); ctx.fillRect(-96, -21, 192, 42);
  ctx.fillStyle = rgba(PAL.beltDark, .99); ctx.fillRect(-96, 10, 192, 11);
  ctx.fillStyle = rgba(PAL.belt, .99);
  ctx.beginPath(); ctx.roundRect(28, -26, 52, 52, 10); ctx.fill();
  const sway = Math.sin(t * 2.2) * 9;
  ctx.strokeStyle = rgba(PAL.belt, .99); ctx.lineWidth = 21;
  ctx.beginPath(); ctx.moveTo(48, 22); ctx.quadraticCurveTo(58 + sway, 78, 46 + sway * 1.6, 128); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(72, 22); ctx.quadraticCurveTo(88 + sway, 70, 82 + sway * 1.6, 112); ctx.stroke();
  ctx.restore();
  // head: skin, hair bun, calm profile-ish face
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.arc(headX, headY, 57, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.hair, .99);
  ctx.beginPath(); ctx.arc(headX - 8, headY - 22, 56, Math.PI * .95, Math.PI * 2.05); ctx.fill();
  ctx.beginPath(); ctx.arc(headX - 44, headY - 58, 25, 0, 7); ctx.fill(); // bun
  ctx.strokeStyle = rgba(PAL.belt, .95); ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(headX - 44, headY - 58, 26, .4, 2.6); ctx.stroke();
  // closed calm eye + brow (determination softening)
  ctx.strokeStyle = 'rgba(60,40,26,0.9)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(headX + 30, headY + 2, 11, .25, 2.7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(headX + 16, headY - 20); ctx.quadraticCurveTo(headX + 32, headY - 26, headX + 46, headY - 19); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(headX + 34, headY + 32); ctx.quadraticCurveTo(headX + 44, headY + 36, headX + 52, headY + 31); ctx.stroke();
  // THE FOCUS ARM: hand pressing the tatami, pushing up; lifts off late
  const press = 1 - ss(seg(t, 30, 44));
  const handX = lerp(hipX + 104, 428 - cx, press);
  const handY = lerp(hipY + 140, MAT - 14, press);
  const elbX = lerp(shX + 108, (shX + handX) / 2 + 66, press);
  const elbY = lerp(shY + 170, (shY + handY) / 2 - 10, press);
  limb(shX + 34, shY + 30, elbX, elbY, handX + 26, handY - 44, 60, PAL.gi);
  // pressing hand, fingers spread on the mat (focus)
  ctx.save(); ctx.translate(handX, handY); ctx.rotate(lerp(.5, 0, press));
  ctx.fillStyle = 'rgba(80,66,36,0.3)';
  ctx.beginPath(); ctx.ellipse(4, 16, 62, 15, 0, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(0, -12, 47, 34, -.15, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineCap = 'round';
  const fingers = [[-40, 8, -74, 26], [-18, 16, -38, 40], [6, 18, 2, 46], [30, 14, 42, 40]];
  for (const [x0, y0, x1, y1] of fingers) {
    ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + 4, x1, y1); ctx.stroke();
  }
  ctx.lineWidth = 19; // thumb
  ctx.beginPath(); ctx.moveTo(40, -16); ctx.quadraticCurveTo(72, -8, 82, 14); ctx.stroke();
  ctx.strokeStyle = 'rgba(140,95,60,0.8)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(-4, -14, 26, .5, 2.5); ctx.stroke();
  ctx.restore();
  // effort lines around the pressing hand early on
  if (press > .4) {
    ctx.strokeStyle = `rgba(138,74,46,${(press - .4) * .9})`; ctx.lineWidth = 5; ctx.lineCap = 'round';
    for (const [dx, dy] of [[-96, -52], [-70, -96], [96, -60]]) {
      const wob = Math.sin(t * 6 + dx) * 5;
      ctx.beginPath(); ctx.moveTo(handX + dx, handY + dy + wob);
      ctx.lineTo(handX + dx * 1.22, handY + dy * 1.3 + wob); ctx.stroke();
    }
  }
  // standing tall: soft light ring at the end
  const tall = ss(seg(t, 46, 54));
  if (tall > 0) {
    ctx.strokeStyle = `rgba(255,220,150,${tall * .55})`; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(540 - cx, MAT + 20, 240 + Math.sin(t * 2) * 8, 42, 0, 0, 7); ctx.stroke();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawDojo(t, cx, cy);
  drawFigure(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 470 - cx, 1150 + cy, 84, 940, 'falling is how masters began', { size: 32 });
  note(t, 20.0, 26.0, 600 - cx, 1010 + cy, 700, 860, 'stand up eight', { size: 36 });
  note(t, 32.0, 38.0, 540 - cx, 920 + cy, 110, 760, 'rise anyway', { size: 36 });
  note(t, 38.0, 45.0, 450 - cx, 1360 + cy, 120, 1560, 'one more time', { size: 34 });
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
