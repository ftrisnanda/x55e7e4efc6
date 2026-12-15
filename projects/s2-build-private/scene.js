// What You Build in Private, the World Sees in Public — film 80 (SERIES 2,
// batch 8 FINAL, 15 Dec 2026). Sculptor studio, white marble + gold dust:
// chisel already striking, marble chips already flying. HOOK complete t=0.
// Light scene: dark ink notes/end card, pale halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 6.434, "Nobody applauds the sculptor at midnight, friend, alone with marble dust and quiet patience."],
  ['v02', 7.5, 4.762, "The world only sees the statue later, standing finished in the bright public square."],
  ['v03', 13.5, 4.581, "But every smooth curve was earned in private, one careful strike at a time."],
  ['v04', 19.5, 4.927, "Your unseen hours work the same way, building something the world cannot see yet."],
  ['v05', 25.5, 5.086, "Do not rush to be noticed. Let the work become undeniable before the unveiling."],
  ['v06', 32.0, 6.067, "Private discipline is the chisel. Public success is only the statue it slowly reveals."],
  ['v07', 39.5, 5.255, "One day people will call it talent, never knowing the thousand quiet nights behind it."],
  ['v08', 52.0, 5.089, "What you build in private, the world sees in public. Keep building, friend, tonight."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wall: '#e6e0d2', wallDark: '#c9bfa8', marble: '#f4f1e8', marbleShade: '#cfc8b8',
  marbleDark: '#a89e88', gold: '#c8a24a', wood: '#7a5a3c', woodDark: '#5c422a',
  steel: '#7d838c', skin: '#c98f6a', sleeve: '#5e4a5e', cloth: '#b8b0a0',
  ink: '#3a332a', note: '#3a332a', mono: '#8a6c2a', halo: '#f6f0e0',
  subInk: '#fdf6e8', subBand: 'rgba(58,50,40,0.88)',
};
const MONO_TXT = 'BUILD IN PRIVATE', MONO_T0 = 26.5, MONO_T1 = 32.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { studio: 1, statue: 1, chisel: 1, mallet: 1, hands: 2, chips: 24, goldDust: 26, window: 1, coveredStatues: 2, sketches: 4, toolsTable: 1, tools: 6, marbleBlocks: 3, ladder: 1, notes: 4, mono: 1, totalObjects: 58 };
}
function drawStudio(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1500);
  g.addColorStop(0, '#f0eadc'); g.addColorStop(.55, PAL.wall); g.addColorStop(1, PAL.wallDark);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // tall arched window left, golden shaft
  const wx = 218 - cx, wy = 620 + cy;
  const wg = ctx.createRadialGradient(wx, wy, 30, wx, wy, 620);
  wg.addColorStop(0, 'rgba(255,238,196,0.9)'); wg.addColorStop(1, 'rgba(255,238,196,0)');
  ctx.fillStyle = wg; ctx.fillRect(wx - 620, wy - 620, 1240, 1240);
  ctx.fillStyle = '#fdf3d8';
  ctx.beginPath(); ctx.moveTo(wx - 118, wy + 300); ctx.lineTo(wx - 118, wy - 180);
  ctx.arc(wx, wy - 180, 118, Math.PI, 0); ctx.lineTo(wx + 118, wy + 300); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.woodDark, .92); ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(wx - 118, wy + 300); ctx.lineTo(wx - 118, wy - 180);
  ctx.arc(wx, wy - 180, 118, Math.PI, 0); ctx.lineTo(wx + 118, wy + 300); ctx.stroke();
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.moveTo(wx, wy - 298); ctx.lineTo(wx, wy + 300);
  ctx.moveTo(wx - 118, wy - 60); ctx.lineTo(wx + 118, wy - 60);
  ctx.moveTo(wx - 118, wy + 130); ctx.lineTo(wx + 118, wy + 130); ctx.stroke();
  // light shaft slanting to the statue
  ctx.fillStyle = 'rgba(255,240,200,0.20)';
  ctx.beginPath(); ctx.moveTo(wx - 60, wy - 240); ctx.lineTo(wx + 130, wy - 120);
  ctx.lineTo(860 - cx, 1420 + cy); ctx.lineTo(430 - cx, 1500 + cy); ctx.closePath(); ctx.fill();
  // pinned sketches right (main layer)
  for (let i = 0; i < 4; i++) {
    const px = 812 + (i % 2) * 8 - cx, py = 430 + i * 196 + cy;
    ctx.save(); ctx.translate(px + 86, py + 78); ctx.rotate((hash(i * 3) - .5) * .07);
    ctx.fillStyle = '#faf6ea'; ctx.fillRect(-86, -78, 172, 156);
    ctx.strokeStyle = 'rgba(90,80,66,0.75)'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(0, -34, 24, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-16, -8); ctx.quadraticCurveTo(-34, 44, -20, 66);
    ctx.moveTo(16, -8); ctx.quadraticCurveTo(36, 40, 24, 66); ctx.stroke();
    ctx.fillStyle = rgba(PAL.gold, .95);
    ctx.beginPath(); ctx.arc(0, -78, 7, 0, 7); ctx.fill();
    ctx.restore();
  }
  // covered statues (sheet-draped shapes) flanking
  for (const [sx, sh] of [[168, 560], [922, 500]]) {
    const x = sx - cx, base = 1520 + cy;
    ctx.fillStyle = rgba(PAL.cloth, .96);
    ctx.beginPath(); ctx.moveTo(x - 96, base);
    ctx.quadraticCurveTo(x - 84, base - sh * .55, x - 40, base - sh * .8);
    ctx.quadraticCurveTo(x - 26, base - sh, x + 6, base - sh);
    ctx.quadraticCurveTo(x + 52, base - sh * .92, x + 66, base - sh * .6);
    ctx.quadraticCurveTo(x + 96, base - sh * .3, x + 92, base);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(120,110,92,0.55)'; ctx.lineWidth = 4;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 38, base - sh * .82);
      ctx.quadraticCurveTo(x + i * 48, base - sh * .4, x + i * 56, base - 8); ctx.stroke();
    }
    ctx.fillStyle = rgba(PAL.marbleShade, .98); ctx.fillRect(x - 104, base, 208, 34);
  }
  // floor with marble dust + chips scattered
  const fg = ctx.createLinearGradient(0, 1540, 0, 1920);
  fg.addColorStop(0, '#c4b89e'); fg.addColorStop(1, '#a29376');
  ctx.fillStyle = fg; ctx.fillRect(0, 1540 + cy, W, 400);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = `rgba(244,241,232,${.3 + hash(i) * .4})`;
    ctx.beginPath();
    ctx.ellipse(90 + hash(i * 8.7) * 900 - cx, 1580 + hash(i * 4.3) * 280 + cy, 14 + hash(i * 2) * 30, 6 + hash(i) * 9, hash(i) * 3, 0, 7);
    ctx.fill();
  }
  // marble blocks bottom-left, ladder right
  for (let i = 0; i < 3; i++) {
    const bx = 120 + i * 118 - cx, by = 1508 + cy - (i === 1 ? 74 : 0);
    ctx.fillStyle = rgba(PAL.marble, .98); ctx.fillRect(bx, by, 108, 82);
    ctx.strokeStyle = rgba(PAL.marbleDark, .8); ctx.lineWidth = 4; ctx.strokeRect(bx, by, 108, 82);
    ctx.strokeStyle = 'rgba(168,158,136,0.6)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx + 12, by + 60); ctx.quadraticCurveTo(bx + 52, by + 30, bx + 96, by + 44); ctx.stroke();
  }
  ctx.strokeStyle = rgba(PAL.wood, .97); ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(856 - cx, 1560 + cy); ctx.lineTo(916 - cx, 900 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(956 - cx, 1560 + cy); ctx.lineTo(1000 - cx, 900 + cy); ctx.stroke();
  ctx.lineWidth = 11;
  for (let i = 0; i < 5; i++) {
    const ly = 1000 + i * 122 + cy;
    ctx.beginPath(); ctx.moveTo(906 - i * 11 - cx, ly); ctx.lineTo(990 - i * 8 - cx, ly); ctx.stroke();
  }
  // tools table bottom-right with chisels
  ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(688 - cx, 1468 + cy, 300, 30);
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.fillRect(716 - cx, 1498 + cy, 26, 96); ctx.fillRect(934 - cx, 1498 + cy, 26, 96);
  for (let i = 0; i < 6; i++) {
    const tx = 724 + i * 44 - cx, ty = 1462 + cy;
    ctx.strokeStyle = rgba(PAL.steel, .97); ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx + 16, ty - 58 - hash(i) * 26); ctx.stroke();
    ctx.fillStyle = rgba(PAL.woodDark, .98);
    ctx.beginPath(); ctx.ellipse(tx + 18, ty - 66 - hash(i) * 26, 10, 17, .3, 0, 7); ctx.fill();
  }
  // gold dust motes drifting in the shaft
  for (let i = 0; i < 26; i++) {
    const ph = (hash(i * 6.3) + t * .014 * (1 + hash(i))) % 1;
    const x = 260 + ph * 560 + Math.sin(t * .6 + i * 2.2) * 34 + (hash(i * 4.1) - .5) * 200 - cx;
    const y = 420 + ph * 980 + Math.cos(t * .5 + i * 1.7) * 22 + cy;
    ctx.fillStyle = `rgba(216,178,92,${.2 + .55 * Math.abs(Math.sin(t * 1.5 + i * 2.3))})`;
    ctx.beginPath(); ctx.arc(x, y, 3.2, 0, 7); ctx.fill();
  }
}
function drawStatue(t, cx, cy) {
  const sx = 540 - cx, baseY = 1500 + cy;
  // pedestal
  ctx.fillStyle = 'rgba(90,78,60,0.3)';
  ctx.beginPath(); ctx.ellipse(sx, baseY + 96, 280, 32, 0, 0, 7); ctx.fill();
  const pg = ctx.createLinearGradient(sx - 170, 0, sx + 170, 0);
  pg.addColorStop(0, PAL.marbleShade); pg.addColorStop(.45, PAL.marble); pg.addColorStop(1, PAL.marbleShade);
  ctx.fillStyle = pg;
  ctx.fillRect(sx - 196, baseY - 36, 392, 44);
  ctx.fillRect(sx - 158, baseY + 8, 316, 88);
  ctx.strokeStyle = rgba(PAL.marbleDark, .8); ctx.lineWidth = 4;
  ctx.strokeRect(sx - 196, baseY - 36, 392, 44);
  // THE statue: robed figure, one arm raised holding a small flame/star;
  // rough (unfinished) lower-left, smooth elsewhere; sheen grows with time
  const sheen = .25 + .5 * ss(seg(t, 4, 52));
  const mg = ctx.createLinearGradient(sx - 220, 0, sx + 220, 0);
  mg.addColorStop(0, PAL.marbleShade); mg.addColorStop(.42, PAL.marble);
  mg.addColorStop(.68, '#fbf8f0'); mg.addColorStop(1, PAL.marbleShade);
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(sx - 168, baseY - 36);
  ctx.quadraticCurveTo(sx - 176, baseY - 330, sx - 128, baseY - 520);
  ctx.quadraticCurveTo(sx - 104, baseY - 640, sx - 58, baseY - 700);
  ctx.lineTo(sx + 58, baseY - 700);
  ctx.quadraticCurveTo(sx + 116, baseY - 636, sx + 136, baseY - 500);
  ctx.quadraticCurveTo(sx + 172, baseY - 320, sx + 168, baseY - 36);
  ctx.closePath(); ctx.fill();
  // robe folds
  ctx.strokeStyle = 'rgba(168,158,136,0.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath();
    ctx.moveTo(sx + i * 34, baseY - 640 + Math.abs(i) * 26);
    ctx.quadraticCurveTo(sx + i * 46, baseY - 360, sx + i * 52, baseY - 52);
    ctx.stroke();
  }
  // sash diagonal
  ctx.strokeStyle = 'rgba(200,162,74,0.55)'; ctx.lineWidth = 26;
  ctx.beginPath(); ctx.moveTo(sx - 96, baseY - 660);
  ctx.quadraticCurveTo(sx, baseY - 520, sx + 104, baseY - 400); ctx.stroke();
  // head with hair bun, serene profile-ish front
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.ellipse(sx, baseY - 782, 74, 92, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(sx, baseY - 884, 40, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(168,158,136,0.8)'; ctx.lineWidth = 4;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.arc(sx + i * 6, baseY - 884, 34 - Math.abs(i) * 5, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
  }
  // closed eyes + calm mouth (carved lines)
  ctx.strokeStyle = 'rgba(120,110,92,0.9)'; ctx.lineWidth = 4.5;
  for (const s of [-1, 1]) {
    ctx.beginPath(); ctx.arc(sx + s * 30, baseY - 792, 15, Math.PI * .15, Math.PI * .85); ctx.stroke();
  }
  ctx.beginPath(); ctx.arc(sx, baseY - 742, 17, Math.PI * .2, Math.PI * .8); ctx.stroke();
  // raised right arm holding a gold flame
  ctx.strokeStyle = rgba(PAL.marble, .99); ctx.lineCap = 'round'; ctx.lineWidth = 56;
  ctx.beginPath(); ctx.moveTo(sx + 92, baseY - 664);
  ctx.quadraticCurveTo(sx + 196, baseY - 740, sx + 216, baseY - 872); ctx.stroke();
  ctx.strokeStyle = 'rgba(168,158,136,0.7)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(sx + 116, baseY - 660);
  ctx.quadraticCurveTo(sx + 204, baseY - 736, sx + 224, baseY - 856); ctx.stroke();
  const fx = sx + 218, fy = baseY - 916 + Math.sin(t * 2.4) * 4;
  const fg2 = ctx.createRadialGradient(fx, fy, 4, fx, fy, 130);
  fg2.addColorStop(0, 'rgba(255,214,120,0.95)'); fg2.addColorStop(1, 'rgba(255,214,120,0)');
  ctx.fillStyle = fg2; ctx.fillRect(fx - 130, fy - 130, 260, 260);
  ctx.fillStyle = '#e8b44a';
  ctx.beginPath(); ctx.moveTo(fx, fy - 62);
  ctx.quadraticCurveTo(fx + 34, fy - 6, fx + 18, fy + 30);
  ctx.quadraticCurveTo(fx, fy + 46, fx - 18, fy + 30);
  ctx.quadraticCurveTo(fx - 34, fy - 6, fx, fy - 62);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#fdf0c0';
  ctx.beginPath(); ctx.ellipse(fx, fy + 12, 12, 24, 0, 0, 7); ctx.fill();
  // left arm lowered, open hand
  ctx.strokeStyle = rgba(PAL.marble, .99); ctx.lineWidth = 52;
  ctx.beginPath(); ctx.moveTo(sx - 92, baseY - 664);
  ctx.quadraticCurveTo(sx - 188, baseY - 540, sx - 196, baseY - 420); ctx.stroke();
  ctx.fillStyle = rgba(PAL.marble, .99);
  ctx.beginPath(); ctx.ellipse(sx - 198, baseY - 398, 30, 44, .2, 0, 7); ctx.fill();
  // unfinished rough patch lower-left of robe (chisel marks)
  ctx.strokeStyle = 'rgba(140,130,110,0.8)'; ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) {
    const rx = sx - 150 + hash(i * 3.7) * 110, ry = baseY - 300 + hash(i * 6.1) * 230;
    ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx + 26, ry + 12); ctx.stroke();
  }
  // sheen sweep
  ctx.fillStyle = `rgba(255,252,244,${sheen * .5})`;
  ctx.beginPath(); ctx.ellipse(sx - 52, baseY - 470, 40, 300, .1, 0, 7); ctx.fill();
  // sculptor hands: chisel at the robe edge + mallet striking in rhythm
  const strike = Math.max(0, Math.sin(t * Math.PI * 1.7)) ** 3;
  const chX = sx + 196, chY = baseY - 330;
  ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 72;
  ctx.beginPath(); ctx.moveTo(1010 - cx, 1560 + cy);
  ctx.quadraticCurveTo(920 - cx, 1380 + cy, chX + 96, chY + 66); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1040 - cx, 1240 + cy);
  ctx.quadraticCurveTo(960 - cx, 1120 + cy, chX + 150 - strike * 66, chY - 120 + strike * 58); ctx.stroke();
  // chisel
  ctx.save(); ctx.translate(chX, chY); ctx.rotate(-.7);
  ctx.fillStyle = rgba(PAL.steel, .99); ctx.fillRect(-11, -128, 22, 128);
  ctx.beginPath(); ctx.moveTo(-11, 0); ctx.lineTo(11, 0); ctx.lineTo(0, 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.woodDark, .99); ctx.fillRect(-15, -168, 30, 44);
  ctx.restore();
  // mallet
  const mX = chX + 168 - strike * 74, mY = chY - 138 + strike * 66;
  ctx.save(); ctx.translate(mX, mY); ctx.rotate(-.9 + strike * .55);
  ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(-13, -30, 26, 150);
  ctx.fillStyle = rgba(PAL.woodDark, .99);
  ctx.beginPath(); ctx.ellipse(0, -58, 46, 38, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,240,210,0.3)';
  ctx.beginPath(); ctx.ellipse(-16, -70, 16, 12, -.5, 0, 7); ctx.fill();
  ctx.restore();
  // hands
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(chX + 84, chY + 52, 38, 50, .7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(mX + 6, mY + 96, 36, 48, .5, 0, 7); ctx.fill();
  for (let f = 0; f < 4; f++) {
    ctx.beginPath(); ctx.ellipse(chX + 56 + f * 16, chY + 16 + f * 8, 12, 22, .7, 0, 7); ctx.fill();
  }
  // marble chips bursting from the chisel point on each strike
  for (let i = 0; i < 24; i++) {
    const ph = (hash(i * 7.1) + t * .85) % 1;
    const a = -2.4 + hash(i * 3.9) * 1.9;
    const r = ph * 240;
    const x = chX - 16 + Math.cos(a) * r;
    const y = chY + 18 + Math.sin(a) * r + ph * ph * 190;
    ctx.fillStyle = `rgba(244,241,232,${.95 * (1 - ph)})`;
    ctx.save(); ctx.translate(x, y); ctx.rotate(ph * 7 + i);
    ctx.fillRect(-6, -4, 12 + hash(i) * 10, 7);
    ctx.restore();
  }
  // impact sparkle at strike moment
  if (strike > .55) {
    ctx.strokeStyle = `rgba(255,220,140,${(strike - .55) * 1.8})`; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 0; i < 5; i++) {
      const a = i * 1.26 + .4;
      ctx.beginPath();
      ctx.moveTo(chX - 16 + Math.cos(a) * 16, chY + 18 + Math.sin(a) * 16);
      ctx.lineTo(chX - 16 + Math.cos(a) * 44, chY + 18 + Math.sin(a) * 44);
      ctx.stroke();
    }
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawStudio(t, cx, cy);
  drawStatue(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 736 - cx, 1170 + cy, 780, 1000 + cy, 'one careful strike', { size: 36 });
  note(t, 20.0, 26.0, 540 - cx, 720 + cy, 120, 900 + cy, 'unseen hours', { size: 37 });
  note(t, 32.0, 38.0, 758 - cx, 600 + cy, 800, 760 + cy, 'the gold flame', { size: 37 });
  note(t, 39.0, 46.0, 380 - cx, 1200 + cy, 110, 1080 + cy, 'a thousand quiet nights', { size: 35 });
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
