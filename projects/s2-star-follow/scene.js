// The Star You Follow Is Already There — film 78 (SERIES 2, batch 8, 15 Dec 2026)
// Night sea, navy + starlight: guiding star already mapped above, sextant
// already raised toward it. HOOK complete at t=0.
// Dark scene: pale ink notes/end card, dark halo.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.744, "Sailors crossed whole oceans, friend, guided by one steady star in a dark sky."],
  ['v02', 7.0, 4.101, "They never reached that star. They only needed it to stay exactly there."],
  ['v03', 12.5, 5.396, "Your guiding light works the same way, quiet, patient, and already above you tonight."],
  ['v04', 19.0, 4.748, "You do not need a new direction every time the waves push you sideways."],
  ['v05', 25.0, 4.837, "Check your star, correct your course by one small degree, and sail on again."],
  ['v06', 31.0, 4.357, "Clouds will hide it some nights. Hidden is not the same as gone, friend."],
  ['v07', 36.5, 4.628, "When morning comes, the star is still there, exactly where you left it waiting."],
  ['v08', 52.0, 4.492, "The star you follow is already there. Look up, friend, and steer by it."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  sky: '#141e38', skyLite: '#24365e', sea: '#16283e', seaLite: '#2a4a66',
  star: '#ffe9b0', brass: '#c8a24a', brassDark: '#8a6c2a', wood: '#4a3626',
  sail: '#d8d2c0', skin: '#c98f6a', sleeve: '#33415e', ink: '#eef0e2',
  note: '#eef0e2', mono: '#d8dcbc', halo: '#0c1424',
  subInk: '#fdf6e8', subBand: 'rgba(14,22,40,0.88)',
};
const MONO_TXT = 'STEER BY IT', MONO_T0 = 26.5, MONO_T1 = 32.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const STAR_X = 700, STAR_Y = 470;
function build() {
  window.PL_COUNTS = { sky: 1, stars: 64, guideStar: 1, moon: 1, clouds: 5, sea: 1, waves: 18, boat: 1, mast: 1, sails: 2, lantern: 1, sextant: 1, hands: 2, sightLine: 1, sparkles: 20, notes: 4, mono: 1, totalObjects: 58 };
}
function drawSky(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1300);
  g.addColorStop(0, '#0d1526'); g.addColorStop(.6, PAL.sky); g.addColorStop(1, PAL.skyLite);
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // stars, twinkling
  for (let i = 0; i < 64; i++) {
    const x = hash(i * 3.7) * 1040 + 20 - cx * .4;
    const y = 60 + hash(i * 7.9) * 980 + cy * .5;
    if (Math.hypot(x - (STAR_X - cx), y - (STAR_Y + cy)) < 130) continue;
    ctx.fillStyle = `rgba(240,244,255,${.35 + .6 * Math.abs(Math.sin(t * 1.1 + i * 2.4))})`;
    ctx.beginPath(); ctx.arc(x, y, 1.6 + hash(i) * 2.4, 0, 7); ctx.fill();
  }
  // crescent moon top-left
  const mx = 196 - cx, my = 430 + cy;
  const mg = ctx.createRadialGradient(mx, my, 10, mx, my, 190);
  mg.addColorStop(0, 'rgba(240,240,220,0.5)'); mg.addColorStop(1, 'rgba(240,240,220,0)');
  ctx.fillStyle = mg; ctx.fillRect(mx - 190, my - 190, 380, 380);
  ctx.fillStyle = '#f0ecd8';
  ctx.beginPath(); ctx.arc(mx, my, 56, 0, 7); ctx.fill();
  ctx.fillStyle = '#101a30';
  ctx.beginPath(); ctx.arc(mx + 30, my - 14, 50, 0, 7); ctx.fill();
  // slow clouds drifting (one crosses near the star mid-film, never covers it)
  for (let i = 0; i < 5; i++) {
    const drift = ((hash(i * 9.1) + t * .006 * (1 + i * .2)) % 1.3) - .15;
    const x = drift * 1200 - cx * .5, y = 560 + i * 150 + cy + Math.sin(t * .3 + i) * 8;
    ctx.fillStyle = `rgba(52,68,102,${.5 - i * .05})`;
    for (let k = 0; k < 4; k++) {
      ctx.beginPath();
      ctx.ellipse(x + k * 74 - 110, y + Math.sin(k * 2.2 + i) * 14, 86 - k * 9, 30 - k * 3, 0, 0, 7);
      ctx.fill();
    }
  }
  // THE guiding star: bright core, rays, halo, gentle pulse
  const sx = STAR_X - cx, sy = STAR_Y + cy;
  const pulse = 1 + Math.sin(t * 1.6) * .08;
  const hg = ctx.createRadialGradient(sx, sy, 4, sx, sy, 230 * pulse);
  hg.addColorStop(0, 'rgba(255,233,176,0.95)');
  hg.addColorStop(.25, 'rgba(255,220,150,0.45)');
  hg.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = hg; ctx.fillRect(sx - 240, sy - 240, 480, 480);
  ctx.strokeStyle = 'rgba(255,238,190,0.9)'; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    const a = i * Math.PI / 2 + .4, L = (i % 2 ? 86 : 128) * pulse;
    ctx.lineWidth = i % 2 ? 5 : 8;
    ctx.beginPath();
    ctx.moveTo(sx - Math.cos(a) * L, sy - Math.sin(a) * L);
    ctx.lineTo(sx + Math.cos(a) * L, sy + Math.sin(a) * L);
    ctx.stroke();
  }
  ctx.fillStyle = '#fff6da';
  ctx.beginPath(); ctx.arc(sx, sy, 17 * pulse, 0, 7); ctx.fill();
  // small companion stars of its constellation
  const comp = [[-190, 90], [-120, -130], [150, -96], [196, 116], [60, 196]];
  ctx.strokeStyle = 'rgba(216,220,188,0.4)'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  comp.forEach(([dx, dy], i) => { i ? ctx.lineTo(sx + dx, sy + dy) : ctx.moveTo(sx + dx, sy + dy); });
  ctx.stroke();
  for (const [dx, dy] of comp) {
    ctx.fillStyle = 'rgba(255,240,200,0.95)';
    ctx.beginPath(); ctx.arc(sx + dx, sy + dy, 6, 0, 7); ctx.fill();
  }
}
function drawSea(t, cx, cy) {
  const horizon = 1240 + cy;
  const g = ctx.createLinearGradient(0, horizon, 0, 1920);
  g.addColorStop(0, PAL.seaLite); g.addColorStop(.35, PAL.sea); g.addColorStop(1, '#0c1828');
  ctx.fillStyle = g; ctx.fillRect(0, horizon, W, 1920 - horizon);
  // starlight path on the water under the guiding star
  const sx = STAR_X - cx;
  for (let i = 0; i < 20; i++) {
    const ph = (hash(i * 6.1) + t * .12) % 1;
    const y = horizon + 26 + ph * 560;
    const w = 26 + ph * 130;
    const x = sx + Math.sin(t * 1.4 + i * 2.6) * (14 + ph * 46) + (hash(i * 3.3) - .5) * w;
    ctx.fillStyle = `rgba(255,233,176,${.5 * (1 - ph) + .12})`;
    ctx.beginPath(); ctx.ellipse(x, y, w * .32, 4.5, 0, 0, 7); ctx.fill();
  }
  // wave crests rolling
  ctx.strokeStyle = 'rgba(150,190,220,0.5)'; ctx.lineCap = 'round';
  for (let r = 0; r < 6; r++) {
    const y = horizon + 70 + r * 104;
    ctx.lineWidth = 4 + r;
    for (let i = 0; i < 3; i++) {
      const x = ((hash(r * 7 + i * 3) + t * .03 * (1 + r * .3)) % 1.2 - .1) * 1200 - cx;
      ctx.beginPath();
      ctx.moveTo(x - 80 - r * 16, y);
      ctx.quadraticCurveTo(x, y - 18 - r * 3, x + 80 + r * 16, y);
      ctx.stroke();
    }
  }
  // boat silhouette left, bobbing; mast + two sails + lantern
  const bob = Math.sin(t * .9) * 9, tiltB = Math.sin(t * .7) * .02;
  ctx.save(); ctx.translate(300 - cx, 1330 + bob + cy); ctx.rotate(tiltB);
  ctx.fillStyle = '#1c1410';
  ctx.beginPath(); ctx.moveTo(-216, 0); ctx.lineTo(216, 0);
  ctx.quadraticCurveTo(168, 86, 60, 104); ctx.lineTo(-120, 104);
  ctx.quadraticCurveTo(-196, 70, -216, 0); ctx.closePath(); ctx.fill();
  ctx.fillRect(-10, -430, 17, 436);
  ctx.fillStyle = rgba(PAL.sail, .94);
  ctx.beginPath(); ctx.moveTo(16, -414);
  ctx.quadraticCurveTo(150, -240, 138, -36); ctx.lineTo(16, -36);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(216,210,192,0.78)';
  ctx.beginPath(); ctx.moveTo(-22, -386);
  ctx.quadraticCurveTo(-138, -230, -128, -36); ctx.lineTo(-22, -36);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(20,16,12,0.8)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(0, -430); ctx.lineTo(206, -6);
  ctx.moveTo(0, -430); ctx.lineTo(-206, -6); ctx.stroke();
  // stern lantern, warm
  const lg = ctx.createRadialGradient(-196, -66, 4, -196, -66, 96);
  lg.addColorStop(0, 'rgba(255,196,110,0.9)'); lg.addColorStop(1, 'rgba(255,196,110,0)');
  ctx.fillStyle = lg; ctx.fillRect(-292, -162, 192, 192);
  ctx.fillStyle = '#ffc46e';
  ctx.beginPath(); ctx.ellipse(-196, -66, 17, 23, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#1c1410'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-196, -6); ctx.lineTo(-196, -92); ctx.stroke();
  ctx.restore();
}
function drawSextant(t, cx, cy) {
  // sight line from sextant to the star (dashed, shimmering)
  const ex = 640 - cx, ey = 1216 + cy + Math.sin(t * .9) * 5;
  const sx = STAR_X - cx, sy = STAR_Y + cy;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,233,176,0.75)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.setLineDash([3, 17]); ctx.lineDashOffset = -t * 46;
  ctx.beginPath(); ctx.moveTo(ex, ey - 120); ctx.lineTo(sx, sy + 26); ctx.stroke();
  ctx.restore();
  // arms rising from below, sleeves + hands holding the sextant up
  for (const s of [-1, 1]) {
    ctx.strokeStyle = rgba(PAL.sleeve, .99); ctx.lineCap = 'round'; ctx.lineWidth = 80;
    ctx.beginPath(); ctx.moveTo(640 + s * 330 - cx, 1780 + cy);
    ctx.quadraticCurveTo(640 + s * 250 - cx, 1500 + cy, ex + s * 108, ey + 130); ctx.stroke();
  }
  // sextant: brass arc frame, telescope, mirrors, handle
  ctx.save(); ctx.translate(ex, ey); ctx.rotate(-.1 + Math.sin(t * .9) * .015);
  ctx.strokeStyle = rgba(PAL.brass, .99); ctx.lineWidth = 21; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -30, 172, Math.PI * .18, Math.PI * .86); ctx.stroke();
  ctx.lineWidth = 15;
  ctx.beginPath(); ctx.moveTo(-158, 44); ctx.lineTo(0, -196); ctx.lineTo(158, 44); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-104, -64); ctx.lineTo(104, -64); ctx.stroke();
  // degree ticks on the arc (mono feel, small marks)
  ctx.strokeStyle = rgba(PAL.brassDark, .95); ctx.lineWidth = 4;
  for (let i = 0; i <= 12; i++) {
    const a = Math.PI * (.2 + i * .055);
    ctx.beginPath();
    ctx.moveTo(Math.cos(a) * 152, -30 + Math.sin(a) * 152);
    ctx.lineTo(Math.cos(a) * 176, -30 + Math.sin(a) * 176);
    ctx.stroke();
  }
  // index arm + vernier
  ctx.strokeStyle = rgba(PAL.brassDark, .99); ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(0, -196); ctx.lineTo(66, 96); ctx.stroke();
  ctx.fillStyle = rgba(PAL.brass, .99);
  ctx.beginPath(); ctx.arc(0, -196, 24, 0, 7); ctx.fill();
  // telescope pointing up-right toward the star
  ctx.save(); ctx.translate(-36, -128); ctx.rotate(-1.02);
  ctx.fillStyle = rgba(PAL.wood, .99); ctx.fillRect(-19, -128, 38, 150);
  ctx.fillStyle = rgba(PAL.brass, .99);
  ctx.fillRect(-24, -140, 48, 26); ctx.fillRect(-15, 14, 30, 20);
  ctx.fillStyle = '#bfe0f2';
  ctx.beginPath(); ctx.ellipse(0, -140, 17, 7, 0, 0, 7); ctx.fill();
  ctx.restore();
  // mirrors catching starlight
  ctx.fillStyle = '#d8ecfa';
  ctx.save(); ctx.translate(38, -150); ctx.rotate(.5); ctx.fillRect(-8, -34, 16, 68); ctx.restore();
  ctx.save(); ctx.translate(-88, -70); ctx.rotate(.5); ctx.fillRect(-7, -28, 14, 56); ctx.restore();
  ctx.fillStyle = `rgba(255,233,176,${.55 + .35 * Math.sin(t * 2.2)})`;
  ctx.beginPath(); ctx.arc(38, -150, 11, 0, 7); ctx.fill();
  // wooden handle below
  ctx.fillStyle = rgba(PAL.wood, .99);
  ctx.beginPath(); ctx.ellipse(0, 128, 30, 62, 0, 0, 7); ctx.fill();
  ctx.restore();
  // hands gripping frame sides
  for (const s of [-1, 1]) {
    const hx = ex + s * 128, hy = ey + 108 + Math.sin(t * .9) * 5;
    ctx.fillStyle = rgba(PAL.skin, .99);
    ctx.beginPath(); ctx.ellipse(hx, hy, 42, 56, s * .35, 0, 7); ctx.fill();
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.ellipse(hx - s * 30, hy - 40 + f * 27, 15, 23, s * .4, 0, 7); ctx.fill();
    }
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSky(t, cx, cy);
  drawSea(t, cx, cy);
  drawSextant(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, STAR_X - cx, 640 + cy, 760, 760 + cy, 'already there', { size: 37 });
  note(t, 20.0, 26.0, 300 - cx, 1080 + cy, 96, 920 + cy, 'one steady star', { size: 37 });
  note(t, 32.0, 38.0, 640 - cx, 1050 + cy, 820, 920 + cy, 'one small degree', { size: 36 });
  note(t, 39.0, 46.0, 196 - cx, 520 + cy, 110, 660 + cy, 'hidden, not gone', { size: 36 });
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
