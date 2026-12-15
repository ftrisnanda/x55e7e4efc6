// Keep Walking, the Fog Will Lift — film 79 (SERIES 2, batch 8, 15 Dec 2026)
// Foggy moor, silver grey: fog already parted ahead, path already visible,
// boots already mid-step. HOOK complete at t=0. Fog thins + sun grows.
// Light scene: dark ink notes/end card, pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.731, "Some mornings you cannot see the road ahead, friend, only fog and your feet."],
  ['v02', 6.0, 5.673, "Waiting for perfect clarity feels safe, but the fog rarely lifts for those standing still."],
  ['v03', 13.0, 4.958, "Take one step. The path reveals itself one honest step at a time, always."],
  ['v04', 19.0, 4.452, "Every step you take teaches your feet what your eyes cannot see yet today."],
  ['v05', 24.5, 4.317, "The fog is not a wall, friend. It is only weather, and weather passes."],
  ['v06', 30.0, 4.537, "Others have walked this same white silence and found sunlight on the other side."],
  ['v07', 36.0, 4.306, "Keep your pace gentle, keep your heart steady, and trust the ground beneath you."],
  ['v08', 52.0, 4.608, "Keep walking, friend. The fog will lift, and the road was there all along."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  sky: '#cfd4d6', skyLite: '#e8ebea', moor: '#8a927f', moorDark: '#67715c',
  path: '#c9bfa4', pathDark: '#a89a7c', boot: '#6e4a2e', bootDark: '#4e331e',
  trouser: '#4c5a66', stone: '#9aa0a2', wood: '#7a6248', sun: '#f2d492',
  ink: '#33393c', note: '#33393c', mono: '#4c5a52', halo: '#f2f4f2',
  subInk: '#fdf6e8', subBand: 'rgba(52,60,62,0.88)',
};
const MONO_TXT = 'KEEP WALKING', MONO_T0 = 26.5, MONO_T1 = 32.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { moor: 1, hills: 3, sun: 1, path: 1, boots: 2, fencePosts: 10, grassTufts: 24, stones: 9, puddles: 3, fogBands: 7, birds: 3, notes: 4, mono: 1, totalObjects: 55 };
}
function drawMoor(t, cx, cy) {
  const clear = ss(seg(t, 10, 56)); // fog lifts across the film
  const g = ctx.createLinearGradient(0, 0, 0, 1100);
  g.addColorStop(0, mixc('#c3c9cc', '#dce8ec', clear));
  g.addColorStop(1, mixc('#e2e5e2', '#f4ecd4', clear));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun glow growing behind the hill as fog lifts
  const sunX = 700 - cx, sunY = 640 + cy;
  const sg = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 340 + clear * 260);
  sg.addColorStop(0, `rgba(250,226,160,${.22 + .73 * clear})`);
  sg.addColorStop(1, 'rgba(250,226,160,0)');
  ctx.fillStyle = sg; ctx.fillRect(sunX - 620, sunY - 620, 1240, 1240);
  ctx.fillStyle = `rgba(252,236,190,${.14 + .8 * clear})`;
  ctx.beginPath(); ctx.arc(sunX, sunY, 52 + clear * 22, 0, 7); ctx.fill();
  // distant birds appearing as it clears
  ctx.strokeStyle = `rgba(60,70,74,${.15 + .55 * clear})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const bx = 240 + i * 130 + Math.sin(t * .4 + i * 2) * 26 - cx, by = 470 + i * 56 + cy + Math.cos(t * .6 + i) * 10;
    const flap = Math.sin(t * 5 + i * 2.1) * 9;
    ctx.beginPath();
    ctx.moveTo(bx - 26, by + flap); ctx.quadraticCurveTo(bx - 8, by - 10, bx, by);
    ctx.quadraticCurveTo(bx + 8, by - 10, bx + 26, by + flap);
    ctx.stroke();
  }
  // layered hills
  const hills = [
    [820, mixc('#aeb6ac', '#9db08e', clear), 90],
    [960, mixc('#98a28e', '#82966e', clear), 130],
    [1120, mixc('#7f8c72', '#67795a', clear), 170],
  ];
  hills.forEach(([baseY, col, amp], hi) => {
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, baseY + cy);
    for (let x = 0; x <= W; x += 90) {
      ctx.lineTo(x, baseY - Math.sin(x * .004 + hi * 2.2) * amp - Math.sin(x * .011 + hi) * amp * .3 + cy);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  });
  // THE path winding from foreground to the sun hill
  const pg = ctx.createLinearGradient(0, 1000, 0, 1920);
  pg.addColorStop(0, PAL.pathDark); pg.addColorStop(1, PAL.path);
  ctx.fillStyle = pg;
  ctx.beginPath();
  ctx.moveTo(668 - cx, 1010 + cy);
  ctx.quadraticCurveTo(560 - cx, 1260 + cy, 470 - cx, 1500 + cy);
  ctx.quadraticCurveTo(420 - cx, 1680 + cy, 330 - cx, 1920);
  ctx.lineTo(800 - cx, 1920);
  ctx.quadraticCurveTo(700 - cx, 1660 + cy, 660 - cx, 1460 + cy);
  ctx.quadraticCurveTo(640 - cx, 1240 + cy, 716 - cx, 1010 + cy);
  ctx.closePath(); ctx.fill();
  // stepping stones + puddles on the path
  for (let i = 0; i < 9; i++) {
    const ph = i / 8, y = 1080 + ph * 760 + cy;
    const x = 690 - ph * 130 + Math.sin(i * 2.4) * (16 + ph * 60) - cx;
    ctx.fillStyle = rgba(PAL.stone, .95);
    ctx.beginPath(); ctx.ellipse(x, y, 20 + ph * 44, 8 + ph * 15, hash(i) * .6 - .3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath(); ctx.ellipse(x - 8 - ph * 14, y - 3 - ph * 5, 8 + ph * 16, 3 + ph * 5, -.3, 0, 7); ctx.fill();
  }
  for (let i = 0; i < 3; i++) {
    const x = 300 + i * 260 + hash(i * 5) * 90 - cx, y = 1420 + i * 150 + cy;
    ctx.fillStyle = 'rgba(190,205,212,0.85)';
    ctx.beginPath(); ctx.ellipse(x, y, 74 + i * 18, 17 + i * 4, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineWidth = 3;
    const rp = (t * .5 + i / 3) % 1;
    ctx.globalAlpha = .7 * (1 - rp);
    ctx.beginPath(); ctx.ellipse(x, y, 12 + rp * 52, 3 + rp * 11, 0, 0, 7); ctx.stroke();
    ctx.globalAlpha = 1;
  }
  // fence posts receding along the path, both sides
  for (let i = 0; i < 5; i++) {
    const ph = i / 4, y = 1060 + ph * 560 + cy, h = 56 + ph * 150, w = 9 + ph * 17;
    for (const s of [-1, 1]) {
      const x = 692 - ph * 118 + s * (96 + ph * 250) - cx;
      ctx.fillStyle = rgba(PAL.wood, .97);
      ctx.save(); ctx.translate(x, y); ctx.rotate(s * .03 + (hash(i * 3 + s) - .5) * .05);
      ctx.fillRect(-w / 2, -h, w, h);
      ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(0, -h - w * .8); ctx.lineTo(w / 2, -h); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
  }
  // grass tufts (moor grass, not leaves)
  ctx.strokeStyle = rgba(PAL.moorDark, .9); ctx.lineCap = 'round';
  for (let i = 0; i < 24; i++) {
    const x = 40 + hash(i * 8.3) * 1000 - cx, y = 1180 + hash(i * 4.9) * 640 + cy;
    const s = .5 + (y - 1180) / 640;
    if (Math.abs(x - (620 - (y - 1180) * .16 - cx)) < 120 * s) continue;
    ctx.lineWidth = 3.4 * s;
    for (let k = -2; k <= 2; k++) {
      const sway = Math.sin(t * 1.3 + i + k) * 5 * s;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + k * 9 * s, y - 30 * s, x + k * 17 * s + sway, y - 52 * s);
      ctx.stroke();
    }
  }
  // drifting fog bands — thick at t=0 sides, thinning as clear grows;
  // the path ahead stays parted (bands hug the edges)
  for (let i = 0; i < 7; i++) {
    const y = 760 + i * 150 + cy + Math.sin(t * .35 + i * 1.8) * 16;
    const drift = Math.sin(t * .16 + i * 2.4) * 90;
    const a = (.46 - i * .025) * (1 - clear * .82);
    for (const s of [-1, 1]) {
      const x = 540 + s * (430 + i * 26) + drift - cx;
      const fg2 = ctx.createRadialGradient(x, y, 10, x, y, 380);
      fg2.addColorStop(0, `rgba(244,246,244,${a})`);
      fg2.addColorStop(1, 'rgba(244,246,244,0)');
      ctx.fillStyle = fg2;
      ctx.save(); ctx.translate(x, y); ctx.scale(1, .34); ctx.translate(-x, -y);
      ctx.fillRect(x - 380, y - 380, 760, 760);
      ctx.restore();
    }
  }
}
function boot(x, y, s, lift, tilt) {
  ctx.save(); ctx.translate(x, y - lift); ctx.rotate(tilt); ctx.scale(s, 1);
  // trouser leg coming from above
  ctx.fillStyle = rgba(PAL.trouser, .99);
  ctx.beginPath(); ctx.moveTo(-52, -430); ctx.lineTo(46, -430);
  ctx.lineTo(38, -96); ctx.lineTo(-44, -96); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.14)';
  ctx.fillRect(-52, -430, 22, 334);
  // boot shaft + foot
  const bg = ctx.createLinearGradient(-60, 0, 150, 0);
  bg.addColorStop(0, PAL.bootDark); bg.addColorStop(.5, PAL.boot); bg.addColorStop(1, PAL.bootDark);
  ctx.fillStyle = bg;
  ctx.beginPath(); ctx.moveTo(-56, -150); ctx.lineTo(52, -150);
  ctx.lineTo(52, -34);
  ctx.quadraticCurveTo(150, -26, 168, 6);
  ctx.quadraticCurveTo(172, 30, 138, 32);
  ctx.lineTo(-56, 32);
  ctx.closePath(); ctx.fill();
  // sole + heel
  ctx.fillStyle = '#33241a';
  ctx.fillRect(-60, 30, 236, 22);
  ctx.fillRect(-60, 52, 62, 26);
  // laces
  ctx.strokeStyle = 'rgba(240,226,200,0.9)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const ly = -128 + i * 30;
    ctx.beginPath(); ctx.moveTo(-30, ly); ctx.lineTo(30, ly + 16); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(30, ly); ctx.lineTo(-30, ly + 16); ctx.stroke();
  }
  // mud splatters
  ctx.fillStyle = 'rgba(90,72,50,0.8)';
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse(-40 + hash(i * 7 + x) * 180, 8 + hash(i * 3) * 22, 9 + hash(i) * 13, 5, hash(i) * 3, 0, 7);
    ctx.fill();
  }
  ctx.restore();
}
function drawBoots(t, cx, cy) {
  // walking cycle: boots alternate lift, gentle bob; already mid-step at t=0
  const cyc = t * .85;
  const liftL = Math.max(0, Math.sin(cyc * Math.PI * 2)) * 54;
  const liftR = Math.max(0, Math.sin(cyc * Math.PI * 2 + Math.PI)) * 54;
  const bob = Math.abs(Math.sin(cyc * Math.PI * 2)) * 10;
  const baseY = 1560 + cy - bob;
  // soft shadows
  ctx.fillStyle = 'rgba(70,80,66,0.35)';
  ctx.beginPath(); ctx.ellipse(420 - cx, 1660 + cy, 170 - liftL * .5, 26, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(668 - cx, 1660 + cy, 170 - liftR * .5, 26, 0, 0, 7); ctx.fill();
  boot(420 - cx, baseY, 1, liftL, -.05 - liftL * .0012);
  boot(668 - cx, baseY, 1, liftR, -.05 - liftR * .0012);
  // low fog wisps curling around the boots
  for (let i = 0; i < 6; i++) {
    const ph = (hash(i * 5.3) + t * .07) % 1;
    const x = 240 + ph * 620 - cx, y = 1600 + Math.sin(i * 2.2 + t * .5) * 26 + cy;
    ctx.fillStyle = `rgba(246,248,246,${.4 * Math.sin(Math.PI * ph)})`;
    ctx.beginPath(); ctx.ellipse(x, y, 130, 24, 0, 0, 7); ctx.fill();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawMoor(t, cx, cy);
  drawBoots(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 668 - cx, 980 + cy, 700, 820 + cy, 'the path ahead', { size: 37 });
  note(t, 20.0, 26.0, 420 - cx, 1420 + cy, 100, 1240 + cy, 'one honest step', { size: 37 });
  note(t, 32.0, 38.0, 700 - cx, 720 + cy, 760, 560 + cy, 'sunlight, other side', { size: 36 });
  note(t, 39.0, 46.0, 300 - cx, 1300 + cy, 96, 1050 + cy, 'trust the ground', { size: 37 });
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
