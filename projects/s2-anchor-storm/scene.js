// The Anchor Holds in the Storm — film 74 (SERIES 2, batch 7, 15 Dec 2026)
// Deep teal seabed: anchor already buried in the sand, chain taut up
// into the storm light. HOOK complete at t=0.
// Dark scene: pale ink notes/end card, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 3.989, "The storm never asks how strong you feel today, my dear friend."],
  ['v02', 6.5, 4.843, "The waves will test every rope you own, and some nights will feel truly endless."],
  ['v03', 12.5, 4.757, "But deep below all the noise, your anchor is already holding fast in the dark."],
  ['v04', 19.0, 4.279, "It never fights the sea. It simply refuses to drift away from home."],
  ['v05', 25.5, 5.182, "Your values are that anchor. Your people. Your quiet promises you made to yourself."],
  ['v06', 32.5, 3.899, "Hold them close in calm weather, so they hold you steady in the storm."],
  ['v07', 38.5, 4.82, "And when the sky finally clears, you will still be here, unmoved and grateful."],
  ['v08', 52.0, 4.094, "The anchor holds in the storm. So will you, my brave, steady friend."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  deepTop: '#0d3a4a', deepBot: '#06222e', sand: '#8a7a52', sandLite: '#a89468',
  iron: '#2c343c', ironLite: '#4a565f', rust: '#8a5a3a', chain: '#39434c',
  kelp: '#1f6a4e', rock: '#24333a', ray: '#bfe8e0', bubble: '#cfeef2',
  ink: '#eef6f2', note: '#eef6f2', mono: '#9ad8cc', halo: '#04202c',
  subInk: '#fdf6e8', subBand: 'rgba(4,26,34,0.86)',
};
const MONO_TXT = 'THE ANCHOR HOLDS', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
function build() {
  window.PL_COUNTS = { seabed: 1, anchor: 1, chainLinks: 16, rocks: 7, kelp: 8, bubbles: 26, fish: 9, shells: 6, rays: 5, notes: 4, mono: 1, totalObjects: 55 };
}
function drawSea(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, '#14506a'); g.addColorStop(.45, PAL.deepTop); g.addColorStop(1, PAL.deepBot);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // storm surface far above: bright churning band
  ctx.fillStyle = 'rgba(190,232,224,0.20)';
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 90 + cy);
  for (let x = W; x >= 0; x -= 60) ctx.lineTo(x, 90 + Math.sin(x * .02 + t * 2.2) * 26 + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(220,248,242,0.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const wy = 46 + i * 17 + cy, off = Math.sin(t * 1.6 + i * 2.1) * 30;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 40) {
      const yy = wy + Math.sin(x * .018 + t * 2.4 + i) * 10;
      x ? ctx.lineTo(x + off - cx * .4, yy) : ctx.moveTo(x + off - cx * .4, yy);
    }
    ctx.globalAlpha = .5 - i * .055; ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // slanting god rays swaying with the swell
  for (let i = 0; i < 5; i++) {
    const rx = 130 + i * 210 + Math.sin(t * .5 + i * 1.8) * 34 - cx * .5;
    const rg = ctx.createLinearGradient(rx, 0, rx + 260, 1560);
    rg.addColorStop(0, 'rgba(191,232,224,0.20)'); rg.addColorStop(1, 'rgba(191,232,224,0.01)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.moveTo(rx, 60); ctx.lineTo(rx + 84, 60);
    ctx.lineTo(rx + 420, 1580 + cy); ctx.lineTo(rx + 220, 1580 + cy);
    ctx.closePath(); ctx.fill();
  }
  // distant fish silhouettes drifting
  ctx.fillStyle = 'rgba(10,40,52,0.75)';
  for (let i = 0; i < 9; i++) {
    const dir = i % 2 ? 1 : -1;
    const fx = ((hash(i * 7.9) * 1300 + dir * t * (14 + hash(i) * 16)) % 1300 + 1300) % 1300 - 110 - cx * .5;
    const fy = 420 + hash(i * 4.3) * 560 + Math.sin(t * 1.8 + i * 2.4) * 14 + cy * .5;
    const fs = 17 + hash(i * 2.2) * 15;
    ctx.save(); ctx.translate(fx, fy); ctx.scale(dir, 1);
    ctx.beginPath(); ctx.ellipse(0, 0, fs, fs * .42, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-fs * .9, 0); ctx.lineTo(-fs * 1.55, -fs * .55);
    ctx.lineTo(-fs * 1.55, fs * .55); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  // seabed sand with ripples
  const sg = ctx.createLinearGradient(0, 1400, 0, 1920);
  sg.addColorStop(0, PAL.sandLite); sg.addColorStop(.35, PAL.sand); sg.addColorStop(1, '#5e5136');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.moveTo(0, 1460 + cy);
  ctx.quadraticCurveTo(300 - cx, 1380 + cy, 560 - cx, 1446 + cy);
  ctx.quadraticCurveTo(830 - cx, 1506 + cy, 1080, 1430 + cy);
  ctx.lineTo(1080, 1920); ctx.lineTo(0, 1920); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(70,58,36,0.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) {
    const ry = 1520 + i * 46 + cy;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 40) {
      const yy = ry + Math.sin(x * .03 + i * 2.2) * 7;
      x ? ctx.lineTo(x - cx, yy) : ctx.moveTo(x - cx, yy);
    }
    ctx.globalAlpha = .55 - i * .04; ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // rocks
  for (let i = 0; i < 7; i++) {
    const rx = 70 + hash(i * 9.1) * 940 - cx, ry = 1450 + hash(i * 5.3) * 130 + cy;
    const rs = 34 + hash(i * 3.7) * 58;
    ctx.fillStyle = PAL.rock;
    ctx.beginPath();
    ctx.moveTo(rx - rs, ry + rs * .4);
    ctx.quadraticCurveTo(rx - rs * .7, ry - rs * .7, rx, ry - rs * .85);
    ctx.quadraticCurveTo(rx + rs * .8, ry - rs * .6, rx + rs, ry + rs * .4);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(191,232,224,0.16)';
    ctx.beginPath(); ctx.ellipse(rx - rs * .25, ry - rs * .45, rs * .42, rs * .2, -.4, 0, 7); ctx.fill();
  }
  // kelp strands at the sides, swaying
  ctx.lineCap = 'round';
  for (let i = 0; i < 8; i++) {
    const kx = (i < 4 ? 66 + i * 52 : 1024 - (i - 4) * 52) - cx;
    const kh = 380 + hash(i * 6.1) * 330;
    ctx.strokeStyle = rgba(PAL.kelp, .9); ctx.lineWidth = 17;
    ctx.beginPath(); ctx.moveTo(kx, 1520 + cy);
    ctx.quadraticCurveTo(kx + Math.sin(t * .9 + i * 1.7) * 44, 1520 - kh * .55 + cy,
      kx + Math.sin(t * .9 + i * 1.7 + .8) * 74, 1520 - kh + cy);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(90,200,150,0.5)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(kx - 4, 1520 + cy);
    ctx.quadraticCurveTo(kx - 4 + Math.sin(t * .9 + i * 1.7) * 44, 1520 - kh * .55 + cy,
      kx - 4 + Math.sin(t * .9 + i * 1.7 + .8) * 74, 1520 - kh + cy);
    ctx.stroke();
  }
  // shells + starfish on the sand
  for (let i = 0; i < 6; i++) {
    const sx = 120 + hash(i * 8.3) * 840 - cx, sy = 1560 + hash(i * 4.9) * 190 + cy;
    if (i % 2) {
      ctx.fillStyle = '#d98a5a';
      ctx.save(); ctx.translate(sx, sy); ctx.rotate(hash(i) * 3);
      for (let a = 0; a < 5; a++) {
        ctx.save(); ctx.rotate(a / 5 * Math.PI * 2);
        ctx.beginPath(); ctx.ellipse(0, -17, 8, 19, 0, 0, 7); ctx.fill(); ctx.restore();
      }
      ctx.restore();
    } else {
      ctx.fillStyle = '#e8dcc4';
      ctx.beginPath(); ctx.arc(sx, sy, 19, Math.PI, 0); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = 'rgba(150,120,84,0.8)'; ctx.lineWidth = 3;
      for (let a = -2; a <= 2; a++) {
        ctx.beginPath(); ctx.moveTo(sx, sy);
        ctx.lineTo(sx + Math.sin(a * .5) * 18, sy - Math.cos(a * .5) * 18); ctx.stroke();
      }
    }
  }
}
function drawAnchor(t, cx, cy) {
  const ax = 540 - cx, topY = 700 + cy, botY = 1460 + cy;
  const sway = Math.sin(t * .55) * 7;
  // taut chain from the ring up out of frame, links alternating
  ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) {
    const ph = i / 15;
    const lx = ax + sway * (1 - ph) + ph * ph * 150;
    const ly = topY - 60 - ph * 660;
    ctx.save(); ctx.translate(lx, ly); ctx.rotate(ph * .5 + (i % 2 ? .5 : -.1));
    ctx.strokeStyle = rgba(PAL.chain, .98); ctx.lineWidth = 13;
    ctx.beginPath(); ctx.ellipse(0, 0, 17, 27, 0, 0, 7); ctx.stroke();
    ctx.strokeStyle = 'rgba(191,232,224,0.35)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(-4, -6, 12, 20, 0, Math.PI * .9, Math.PI * 1.7); ctx.stroke();
    ctx.restore();
  }
  // shank
  ctx.strokeStyle = rgba(PAL.iron, .99); ctx.lineWidth = 54;
  ctx.beginPath(); ctx.moveTo(ax + sway, topY); ctx.lineTo(ax, botY - 90); ctx.stroke();
  ctx.strokeStyle = 'rgba(191,232,224,0.28)'; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(ax + sway - 14, topY + 16); ctx.lineTo(ax - 14, botY - 110); ctx.stroke();
  // ring at the top
  ctx.strokeStyle = rgba(PAL.ironLite, .99); ctx.lineWidth = 19;
  ctx.beginPath(); ctx.arc(ax + sway, topY - 52, 47, 0, 7); ctx.stroke();
  // stock (crossbar) near the top
  ctx.strokeStyle = rgba(PAL.iron, .99); ctx.lineWidth = 40;
  ctx.beginPath(); ctx.moveTo(ax - 196 + sway, topY + 96); ctx.lineTo(ax + 196 + sway, topY + 96); ctx.stroke();
  ctx.fillStyle = rgba(PAL.ironLite, .99);
  ctx.beginPath(); ctx.arc(ax - 206 + sway, topY + 96, 30, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(ax + 206 + sway, topY + 96, 30, 0, 7); ctx.fill();
  // arms curving out to flukes, half-buried
  ctx.strokeStyle = rgba(PAL.iron, .99); ctx.lineWidth = 50;
  ctx.beginPath(); ctx.moveTo(ax, botY - 120);
  ctx.quadraticCurveTo(ax - 250, botY - 60, ax - 318, botY - 262); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(ax, botY - 120);
  ctx.quadraticCurveTo(ax + 250, botY - 60, ax + 318, botY - 262); ctx.stroke();
  // fluke arrowheads
  for (const s of [-1, 1]) {
    ctx.fillStyle = rgba(PAL.ironLite, .99);
    ctx.beginPath();
    ctx.moveTo(ax + s * 318, botY - 336);
    ctx.lineTo(ax + s * 398, botY - 196);
    ctx.lineTo(ax + s * 262, botY - 182);
    ctx.closePath(); ctx.fill();
  }
  // rust patches + barnacles
  for (let i = 0; i < 9; i++) {
    const bx = ax + (hash(i * 7.3) - .5) * 420, by = topY + 140 + hash(i * 4.1) * 560;
    ctx.fillStyle = rgba(PAL.rust, .5);
    ctx.beginPath(); ctx.ellipse(bx, by, 15 + hash(i) * 20, 9 + hash(i * 2) * 12, hash(i) * 3, 0, 7); ctx.fill();
  }
  ctx.fillStyle = 'rgba(232,220,196,0.9)';
  for (let i = 0; i < 12; i++) {
    const bx = ax + (hash(i * 9.7) - .5) * 560, by = botY - 60 - hash(i * 5.9) * 300;
    ctx.beginPath(); ctx.arc(bx, by, 5 + hash(i * 3) * 6, 0, 7); ctx.fill();
  }
  // sand mound burying the crown
  ctx.fillStyle = rgba(PAL.sandLite, .97);
  ctx.beginPath(); ctx.ellipse(ax, botY + 16, 300, 66, 0, Math.PI, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(70,58,36,0.4)';
  ctx.beginPath(); ctx.ellipse(ax, botY + 30, 340, 40, 0, 0, Math.PI); ctx.closePath(); ctx.fill();
  // bubbles rising from the anchor
  for (let i = 0; i < 26; i++) {
    const ph = (hash(i * 6.7) + t * .045 * (1 + hash(i))) % 1;
    const bx = ax + (hash(i * 8.9) - .5) * 620 + Math.sin(t * 2.2 + i * 2.6) * 17 - cx * 0;
    const by = 1480 - ph * 1180 + cy;
    const br = 4 + hash(i * 3.3) * 10;
    ctx.strokeStyle = rgba(PAL.bubble, .65 * (1 - ph * .6)); ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(bx, by, br, 0, 7); ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${.7 * (1 - ph)})`;
    ctx.beginPath(); ctx.arc(bx - br * .34, by - br * .34, br * .24, 0, 7); ctx.fill();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSea(t, cx, cy);
  drawAnchor(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 540 - cx, 760 + cy, 120, 560 + cy, 'already holding', { size: 37 });
  note(t, 20.0, 26.0, 858 - cx, 1200 + cy, 640, 640 + cy, 'refuses to drift', { size: 37 });
  note(t, 32.0, 38.0, 540 - cx, 1400 + cy, 84, 1080 + cy, 'buried deep, holding fast', { size: 35 });
  note(t, 39.0, 46.0, 690 - cx, 300 + cy, 560, 1040 + cy, 'still here after the storm', { size: 35 });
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
