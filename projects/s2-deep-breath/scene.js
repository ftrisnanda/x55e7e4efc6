// One Deep Breath Changes Everything — film 68 (SERIES 2, batch 6, 15 Dec 2026)
// Open ocean underwater: diver already floating calm in god rays, bubbles
// already rising. Deep blue gradient. Dark scene: pale ink, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.904, "Before you answer in anger, before you quit in panic, do one small thing first."],
  ['v02', 6.5, 5.608, "Breathe. One deep breath, slow and full, the way divers calm themselves under water."],
  ['v03', 13.5, 6.045, "Under the surface, everything slows down. The noise fades. Your heartbeat finds its rhythm."],
  ['v04', 20.5, 4.642, "A single breath will not fix your life, but it changes the person facing it."],
  ['v05', 26.0, 6.304, "Decisions made in panic rarely survive the morning. Decisions made in calm usually do."],
  ['v06', 33.0, 5.091, "So pause before the message, before the meeting, before the moment you cannot undo."],
  ['v07', 39.5, 4.467, "Fill your lungs, let the storm settle, and choose from the calmest part of you."],
  ['v08', 52.0, 3.659, "One deep breath changes everything. Start there, right now."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 40.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  surf: '#7fd4d9', mid: '#1e7d9e', deep: '#0b3d63', abyss: '#062540',
  ray: 'rgba(200,240,245,0.13)', suit: '#10283e', suitLite: '#1c4258',
  tank: '#c9d4d8', skin: '#c98f6a', fin: '#e8b34b', bubble: 'rgba(220,245,250,0.85)',
  fish: 'rgba(16,52,80,0.85)', coral: '#d97b6a', coral2: '#e8a35c', kelp: '#1e6e5a',
  ink: '#eaf6f8', note: '#eaf6f8', mono: '#bfe8ee', subInk: '#f2fbfd', halo: '#062540',
  subBand: 'rgba(6,32,56,0.85)',
};
const MONO_TXT = 'BREATHE FIRST', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { water: 1, rays: 5, diver: 1, bubbles: 18, fish: 14, plankton: 30, turtle: 1, coral: 6, kelp: 6, notes: 4, mono: 1, totalObjects: 58 };
}
function drawOcean(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, PAL.surf); g.addColorStop(.32, PAL.mid);
  g.addColorStop(.68, PAL.deep); g.addColorStop(1, PAL.abyss);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // surface shimmer
  ctx.fillStyle = 'rgba(240,255,255,0.5)';
  for (let i = 0; i < 22; i++) {
    const x = hash(i * 4.3) * 1080 - cx + Math.sin(t * .9 + i) * 18;
    const y = 26 + hash(i * 8.1) * 90 + cy;
    ctx.globalAlpha = .25 + .45 * Math.abs(Math.sin(t * 1.7 + i * 2.2));
    ctx.beginPath(); ctx.ellipse(x, y, 46 + hash(i) * 60, 6, 0, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // god rays (translucent polygons, no shadowBlur)
  for (let i = 0; i < 5; i++) {
    const rx = 90 + i * 215 - cx + Math.sin(t * .35 + i * 1.6) * 26;
    const rg = ctx.createLinearGradient(0, 0, 0, 1500);
    rg.addColorStop(0, 'rgba(210,245,250,0.20)'); rg.addColorStop(1, 'rgba(210,245,250,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(rx, -20); ctx.lineTo(rx + 96, -20);
    ctx.lineTo(rx + 330, 1500 + cy); ctx.lineTo(rx + 130, 1500 + cy);
    ctx.closePath(); ctx.fill();
  }
  // plankton sparkles drifting
  ctx.fillStyle = 'rgba(230,250,252,0.8)';
  for (let i = 0; i < 30; i++) {
    const x = (hash(i * 6.7) * 1080 + Math.sin(t * .4 + i * 1.9) * 22) - cx;
    const y = ((hash(i * 3.3) * 1700 + t * 14) % 1800) + 60 + cy;
    ctx.globalAlpha = .18 + .5 * Math.abs(Math.sin(t * 1.3 + i * 2.6));
    ctx.beginPath(); ctx.arc(x, y, 2.6, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // distant turtle gliding
  const tx = 830 - cx + Math.sin(t * .22) * 60, ty = 560 + cy + Math.sin(t * .8) * 16;
  ctx.fillStyle = 'rgba(14,60,72,0.75)';
  ctx.beginPath(); ctx.ellipse(tx, ty, 86, 40, -.12, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(tx - 96, ty + 6, 20, 0, 7); ctx.fill();
  const flip = Math.sin(t * 1.6) * 18;
  ctx.beginPath(); ctx.ellipse(tx - 44, ty + 44 + flip * .4, 44, 15, .7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(tx + 52, ty + 42 - flip * .4, 44, 15, -.7, 0, 7); ctx.fill();
  // fish school streaming past
  ctx.fillStyle = PAL.fish;
  for (let i = 0; i < 14; i++) {
    const ph = ((t * .045 + i * .07) % 1.25);
    const x = -140 + ph * 1360 - cx;
    const y = 1240 + Math.sin(i * 2.4) * 90 + Math.sin(t * 2 + i) * 10 + cy;
    const sc = .7 + hash(i * 5) * .6;
    ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc);
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 13, 0, 0, 7); ctx.fill();
    const wag = Math.sin(t * 9 + i * 1.7) * 7;
    ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-54, -14 + wag); ctx.lineTo(-54, 14 + wag);
    ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // kelp strands at the edges
  ctx.strokeStyle = rgba(PAL.kelp, .8); ctx.lineCap = 'round';
  for (const [kx, kh, ph] of [[66, 620, 0], [128, 480, 1.4], [952, 560, 2.6], [1014, 700, 4.0], [36, 420, 5.2], [1050, 460, 3.3]]) {
    ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(kx - cx, 1920);
    for (let s = 1; s <= 5; s++) {
      ctx.lineTo(kx - cx + Math.sin(t * .8 + ph + s * .9) * 30 * s / 5, 1920 - kh * s / 5 + cy);
    }
    ctx.stroke();
    ctx.fillStyle = rgba(PAL.kelp, .75);
    for (let s = 1; s <= 4; s++) {
      const lx = kx - cx + Math.sin(t * .8 + ph + s * .9) * 30 * s / 5;
      const ly = 1920 - kh * s / 5 + cy;
      ctx.beginPath(); ctx.ellipse(lx + (s % 2 ? 26 : -26), ly, 30, 11, s % 2 ? .6 : -.6, 0, 7); ctx.fill();
    }
  }
  // coral + rocks on the floor corners
  for (const [rx, ry, sc] of [[150, 1830, 1], [930, 1850, 1.15], [300, 1890, .8], [790, 1900, .85]]) {
    ctx.fillStyle = 'rgba(10,44,70,0.95)';
    ctx.beginPath(); ctx.ellipse(rx - cx, ry + cy, 150 * sc, 62 * sc, 0, 0, 7); ctx.fill();
  }
  for (const [px, py, col, ph] of [[170, 1796, PAL.coral, 0], [240, 1830, PAL.coral2, 1.2], [900, 1816, PAL.coral, 2.4], [968, 1852, PAL.coral2, 3.6], [120, 1858, PAL.coral2, 4.8], [846, 1866, PAL.coral, 5.9]]) {
    ctx.strokeStyle = rgba(col, .92); ctx.lineCap = 'round';
    for (let b = -2; b <= 2; b++) {
      ctx.lineWidth = 13 - Math.abs(b) * 2;
      ctx.beginPath(); ctx.moveTo(px - cx, py + cy);
      ctx.quadraticCurveTo(px + b * 26 - cx, py - 52 + cy, px + b * 40 + Math.sin(t + ph + b) * 5 - cx, py - 96 + Math.abs(b) * 16 + cy);
      ctx.stroke();
      ctx.fillStyle = rgba(col, .95);
      ctx.beginPath(); ctx.arc(px + b * 40 + Math.sin(t + ph + b) * 5 - cx, py - 96 + Math.abs(b) * 16 + cy, 10, 0, 7); ctx.fill();
    }
  }
}
function drawDiver(t, cx, cy) {
  const bob = Math.sin(t * .85) * 22;
  const dx = 540 - cx, dy = 940 + cy + bob;
  const tilt = Math.sin(t * .85 + .6) * .045;
  ctx.save(); ctx.translate(dx, dy); ctx.rotate(tilt);
  // fins (slow alternate kick)
  for (const s of [-1, 1]) {
    const kick = Math.sin(t * 2.1 + (s > 0 ? Math.PI : 0)) * 20;
    ctx.fillStyle = rgba(PAL.fin, .96);
    ctx.save(); ctx.translate(238, s * 34 + kick * .4); ctx.rotate(s * .16 + kick * .004);
    ctx.beginPath();
    ctx.moveTo(0, -17); ctx.lineTo(168, -30); ctx.quadraticCurveTo(196, 0, 168, 30);
    ctx.lineTo(0, 17); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // legs
  ctx.strokeStyle = rgba(PAL.suit, .99); ctx.lineCap = 'round'; ctx.lineWidth = 46;
  ctx.beginPath(); ctx.moveTo(96, -26); ctx.quadraticCurveTo(180, -40, 246, -30 + Math.sin(t * 2.1) * 9); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(96, 30); ctx.quadraticCurveTo(180, 46, 246, 38 + Math.sin(t * 2.1 + Math.PI) * 9); ctx.stroke();
  // torso (horizontal, floating)
  const tg = ctx.createLinearGradient(-170, -70, 130, 80);
  tg.addColorStop(0, rgba(PAL.suitLite, .99)); tg.addColorStop(1, rgba(PAL.suit, .99));
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(-168, -34);
  ctx.quadraticCurveTo(-60, -78, 70, -56);
  ctx.quadraticCurveTo(150, -40, 148, 6);
  ctx.quadraticCurveTo(146, 58, 60, 70);
  ctx.quadraticCurveTo(-80, 82, -160, 44);
  ctx.quadraticCurveTo(-196, 4, -168, -34);
  ctx.closePath(); ctx.fill();
  // air tank on the back
  ctx.fillStyle = rgba(PAL.tank, .98);
  ctx.save(); ctx.translate(-26, -82); ctx.rotate(-.05);
  ctx.beginPath();
  ctx.moveTo(-118, -26); ctx.lineTo(96, -26);
  ctx.quadraticCurveTo(132, -26, 132, 0); ctx.quadraticCurveTo(132, 26, 96, 26);
  ctx.lineTo(-118, 26); ctx.quadraticCurveTo(-146, 0, -118, -26);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8fa5ad'; ctx.fillRect(-30, -28, 20, 56); ctx.fillRect(52, -28, 20, 56);
  ctx.fillStyle = '#5c6e76'; ctx.fillRect(-152, -10, 22, 20);
  ctx.restore();
  // weight belt + chest strap
  ctx.fillStyle = '#e8b34b'; ctx.fillRect(66, -58, 17, 126);
  ctx.fillStyle = 'rgba(232,179,75,0.85)'; ctx.fillRect(-96, -66, 14, 138);
  // arms: one reaching forward slow, one trailing
  ctx.strokeStyle = rgba(PAL.suit, .99); ctx.lineWidth = 38;
  ctx.beginPath(); ctx.moveTo(-128, 26);
  ctx.quadraticCurveTo(-216, 66 + Math.sin(t * .85) * 10, -282, 40 + Math.sin(t * .85 + 1) * 14); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-116, -38);
  ctx.quadraticCurveTo(-60, -96, 26, -88 + Math.sin(t * .85 + 2) * 8); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .98);
  ctx.beginPath(); ctx.arc(-288, 40 + Math.sin(t * .85 + 1) * 14, 21, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(34, -88 + Math.sin(t * .85 + 2) * 8, 20, 0, 7); ctx.fill();
  // head with mask + snorkel/regulator
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.arc(-206, -18, 46, 0, 7); ctx.fill();
  ctx.fillStyle = '#24303a';
  ctx.beginPath(); ctx.arc(-214, -34, 44, Math.PI * .95, Math.PI * 1.95); ctx.fill();
  ctx.fillStyle = 'rgba(20,40,58,0.96)';
  ctx.beginPath(); ctx.ellipse(-226, -14, 40, 27, -.15, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(170,225,240,0.9)';
  ctx.beginPath(); ctx.ellipse(-238, -16, 24, 17, -.15, 0, 7); ctx.fill();
  ctx.strokeStyle = '#24303a'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-196, 16); ctx.quadraticCurveTo(-150, 44, -104, 30); ctx.stroke();
  ctx.fillStyle = '#24303a';
  ctx.beginPath(); ctx.arc(-202, 20, 17, 0, 7); ctx.fill();
  ctx.restore();
  // breath bubbles rising from the regulator (already flowing at t=0)
  for (let i = 0; i < 18; i++) {
    const ph = ((t * .16 + i / 18) % 1);
    const bx = dx - 206 + Math.sin(ph * 14 + i * 2.2) * (16 + ph * 44) - ph * 60;
    const by = dy + 8 - ph * 760;
    const r = 5 + ph * 17 + hash(i * 3) * 5;
    ctx.globalAlpha = Math.sin(Math.min(1, ph * 1.15) * Math.PI) * .9;
    ctx.strokeStyle = PAL.bubble; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(bx, by, r, 0, 7); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.75)';
    ctx.beginPath(); ctx.arc(bx - r * .35, by - r * .35, r * .26, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // soft light halo around the diver
  const hg = ctx.createRadialGradient(dx, dy, 60, dx, dy, 520);
  hg.addColorStop(0, 'rgba(190,235,242,0.20)'); hg.addColorStop(1, 'rgba(190,235,242,0)');
  ctx.fillStyle = hg; ctx.fillRect(dx - 520, dy - 520, 1040, 1040);
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawOcean(t, cx, cy);
  drawDiver(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 360 - cx, 880 + cy, 84, 640 + cy, 'one deep breath', { size: 37 });
  note(t, 20.0, 26.0, 700 - cx, 1240 + cy, 640, 640 + cy, 'let the noise sink', { size: 35 });
  note(t, 32.0, 38.0, 470 - cx, 1010 + cy, 84, 1080 + cy, 'calm is a choice', { size: 36 });
  note(t, 40.0, 47.0, 640 - cx, 700 + cy, 660, 1040 + cy, 'surface slowly', { size: 36 });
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
