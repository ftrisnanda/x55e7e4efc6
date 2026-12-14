// Pass the Torch — film 60 (SERIES 2, batch 4, 15 Dec 2026)
// Stadium at night, floodlights: two runners mid-relay, the baton with its
// flame passing from one hand to the other. HOOK: baton already changing
// hands at t=0, both runners already moving.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.047, "You are running under the stadium lights tonight, and the finish line is not yours alone."],
  ['v02', 6.5, 5.726, "Look beside you, friend. Someone younger is reaching back, trusting you completely with the flame."],
  ['v03', 13.0, 4.902, "Everything you have built was handed to you by people who believed in you first."],
  ['v04', 19.5, 3.797, "Now it is your turn to pass it on, stronger than you received it."],
  ['v05', 25.0, 4.355, "Do not hoard your light. A torch only matters when it keeps moving forward."],
  ['v06', 31.0, 6.298, "Teach somebody today. Encourage somebody today. Open a door you once wished was open for you."],
  ['v07', 37.8, 4.651, "Run your leg with all your heart, then place the flame in waiting hands tonight."],
  ['v08', 52.0, 2.255, "Pass the torch, friend. Pass it on."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#10182e', skyBot: '#24304e', stand: '#2c3a5c', standDark: '#1e2a46',
  track: '#a8543e', trackDark: '#8a4230', lane: '#f2e4d4',
  flood: '#fdf6dc', flame: '#ffb03a', flameCore: '#ffe9a8',
  kitA: '#2e7ab8', kitADark: '#1f5c8c', kitB: '#e8873a', kitBDark: '#c46a26',
  skinA: '#8a5a3c', skinB: '#d9a06b', hairA: '#17120e', hairB: '#3a2415',
  baton: '#d8b25c', batonDark: '#b08c3a',
  ink: '#fdf3e0', note: '#f7e3c2', mono: '#e8c98a', subInk: '#fdf3e0', halo: '#141c33',
  subBand: 'rgba(18,24,44,0.84)',
};
const MONO_TXT = 'PASS IT ON', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const CROWD = [], STARS = [];
function build() {
  withSeed(60, () => {
    const cols = ['#e8d8c8', '#b8c8e8', '#e8b8a8', '#a8d8b8', '#f2d98a', '#d8a8c8'];
    for (let i = 0; i < 260; i++) CROWD.push({ x: rnd(16, 1064), y: rnd(430, 880), r: rnd(7, 12), c: cols[i % 6], ph: rnd(0, 6.28) });
    for (let i = 0; i < 36; i++) STARS.push({ x: rnd(20, 1060), y: rnd(50, 380), r: rnd(1, 2.4), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { stadium: 10, crowd: 260, track: 6, runners: 16, baton: 3, flood: 4, notes: 4, mono: 1, totalObjects: 62 };
}
function drawStadium(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.skyTop, .99)); g.addColorStop(.45, rgba(PAL.skyBot, .99));
  g.addColorStop(.62, rgba(PAL.track, .99)); g.addColorStop(1, rgba(PAL.trackDark, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  for (const s of STARS) {
    ctx.globalAlpha = .35 + .6 * Math.abs(Math.sin(t * 1.3 + s.ph));
    ctx.fillStyle = '#fdf6e8'; ctx.beginPath(); ctx.arc(s.x - cx, s.y + cy, s.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // floodlight towers
  for (const fx of [128, 952]) {
    ctx.strokeStyle = '#3a4666'; ctx.lineWidth = 16; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(fx - cx, 920 + cy); ctx.lineTo(fx - cx, 300 + cy); ctx.stroke();
    ctx.lineWidth = 9;
    ctx.beginPath(); ctx.moveTo(fx - 52 - cx, 920 + cy); ctx.lineTo(fx - cx, 560 + cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(fx + 52 - cx, 920 + cy); ctx.lineTo(fx - cx, 560 + cy); ctx.stroke();
    const fg = ctx.createRadialGradient(fx - cx, 262 + cy, 8, fx - cx, 262 + cy, 300);
    fg.addColorStop(0, 'rgba(253,246,220,0.75)'); fg.addColorStop(1, 'rgba(253,246,220,0)');
    ctx.fillStyle = fg; ctx.fillRect(fx - 300 - cx, -40 + cy, 600, 600);
    ctx.fillStyle = '#2c3a5c';
    ctx.beginPath(); ctx.roundRect(fx - 86 - cx, 196 + cy, 172, 118, 16); ctx.fill();
    for (let r = 0; r < 3; r++) for (let cix = 0; cix < 4; cix++) {
      ctx.fillStyle = rgba(PAL.flood, .98);
      ctx.beginPath(); ctx.arc(fx - 58 + cix * 39 - cx, 226 + r * 36 + cy, 14, 0, 7); ctx.fill();
    }
    // light cone down to track
    const cone = ctx.createLinearGradient(fx, 300, 540, 1450);
    cone.addColorStop(0, 'rgba(253,246,220,0.16)'); cone.addColorStop(1, 'rgba(253,246,220,0.02)');
    ctx.fillStyle = cone;
    ctx.beginPath(); ctx.moveTo(fx - 70 - cx, 310 + cy); ctx.lineTo(fx + 70 - cx, 310 + cy);
    ctx.lineTo(860 - cx, 1480 + cy); ctx.lineTo(220 - cx, 1480 + cy); ctx.closePath(); ctx.fill();
  }
  // stands + crowd wave
  ctx.fillStyle = rgba(PAL.standDark, .99); ctx.fillRect(0, 400 + cy, W, 520);
  ctx.fillStyle = rgba(PAL.stand, .99); ctx.fillRect(0, 400 + cy, W, 44);
  for (let r = 0; r < 6; r++) {
    ctx.fillStyle = r % 2 ? 'rgba(36,48,78,0.9)' : 'rgba(28,40,66,0.9)';
    ctx.fillRect(0, 452 + r * 78 + cy, W, 78);
  }
  for (const c of CROWD) {
    const wave = Math.max(0, Math.sin(t * 2.2 - c.x * .006 + c.ph)) * 12;
    ctx.fillStyle = rgba(c.c, .92);
    ctx.beginPath(); ctx.arc(c.x - cx, c.y - wave + cy, c.r, 0, 7); ctx.fill();
    ctx.fillRect(c.x - c.r - cx, c.y + c.r * .7 - wave + cy, c.r * 2, c.r * 1.5);
  }
  // banner
  ctx.fillStyle = '#f2e4d4'; ctx.fillRect(290 - cx, 356 + cy, 500, 58);
  ctx.fillStyle = '#8a4230'; ctx.font = '700 34px "IBM Plex Mono"'; ctx.textAlign = 'center';
  ctx.fillText('RELAY FINAL', 540 - cx, 396 + cy); ctx.textAlign = 'left';
  // track with lanes in perspective
  const tg = ctx.createLinearGradient(0, 920, 0, 1920);
  tg.addColorStop(0, rgba(PAL.track, .99)); tg.addColorStop(1, rgba(PAL.trackDark, .99));
  ctx.fillStyle = tg; ctx.fillRect(0, 920 + cy, W, 1000);
  ctx.strokeStyle = rgba(PAL.lane, .92); ctx.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    const y = 1010 + i * 158 + cy;
    ctx.lineWidth = 5 + i * 2.4;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(540 - cx, y + 34, 1080, y); ctx.stroke();
  }
  // lane numbers (mono)
  ctx.fillStyle = 'rgba(242,228,212,0.85)'; ctx.font = '700 44px "IBM Plex Mono"'; ctx.textAlign = 'center';
  for (let i = 0; i < 4; i++) ctx.fillText(String(i + 2), 118 - cx, 1126 + i * 158 + cy);
  ctx.textAlign = 'left';
  // finish line checkers right
  for (let r = 0; r < 8; r++) for (let cix = 0; cix < 2; cix++) {
    ctx.fillStyle = (r + cix) % 2 ? '#f2e4d4' : '#2c2430';
    ctx.fillRect(946 + cix * 34 - cx, 1006 + r * 74 + cy, 34, 74);
  }
}
function limb2(x0, y0, x1, y1, x2, y2, w, col) {
  ctx.strokeStyle = rgba(col, .99); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = w;
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
}
function runner(t, cx, cy, X, phase, kit, kitDark, skin, hair, reach) {
  // reach: -1 arm back (giving), +1 arm back-reaching to receive, 0 pumping
  const bob = Math.abs(Math.sin(t * 5.2 + phase)) * 26;
  const ground = 1460 + cy, hipY = 1180 - bob + cy, shY = 920 - bob + cy, headY = 812 - bob + cy;
  const lean = .34;
  const hipX = X - cx, shX = hipX + Math.sin(lean) * 250;
  ctx.fillStyle = 'rgba(40,20,16,0.4)';
  ctx.beginPath(); ctx.ellipse(hipX + 30, ground + 26, 210, 32, 0, 0, 7); ctx.fill();
  const sw = Math.sin(t * 5.2 + phase), sw2 = Math.sin(t * 5.2 + phase + Math.PI);
  // legs: stride cycle
  const leg = (s, col) => {
    const kx = hipX + s * 150, ky = hipY + 150 - Math.max(0, s) * 60;
    const fx = hipX + s * 240, fy = ground - Math.max(0, -s) * 90;
    limb2(hipX, hipY, kx, ky, fx, fy, 58, skin);
    ctx.fillStyle = rgba(kitDark, .99);
    ctx.beginPath(); ctx.ellipse(fx + 26, fy + 4, 46, 19, s * .3, 0, 7); ctx.fill();
    ctx.fillStyle = '#f2e4d4'; ctx.fillRect(fx - 16, fy + 12, 84, 10);
  };
  leg(sw2, skin); leg(sw, skin);
  // shorts + torso singlet
  ctx.fillStyle = rgba(kitDark, .99);
  ctx.beginPath(); ctx.ellipse(hipX + 8, hipY + 6, 92, 66, lean * .5, 0, 7); ctx.fill();
  const tg = ctx.createLinearGradient(shX - 80, shY, hipX + 90, hipY);
  tg.addColorStop(0, rgba(kit, .99)); tg.addColorStop(1, rgba(kitDark, .99));
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.moveTo(hipX - 78, hipY - 30); ctx.lineTo(shX - 72, shY + 16);
  ctx.quadraticCurveTo(shX + 30, shY - 34, shX + 84, shY + 22);
  ctx.lineTo(hipX + 88, hipY - 6); ctx.quadraticCurveTo(hipX, hipY + 44, hipX - 78, hipY - 30);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(253,246,232,0.95)';
  ctx.beginPath(); ctx.roundRect(shX - 30, shY + 66, 76, 92, 10); ctx.fill();
  ctx.fillStyle = rgba(kitDark, .99); ctx.font = '700 52px "IBM Plex Mono"'; ctx.textAlign = 'center';
  ctx.fillText(reach < 0 ? '7' : '8', shX + 8, shY + 130); ctx.textAlign = 'left';
  // far arm pumping
  const fa = Math.sin(t * 5.2 + phase + Math.PI);
  limb2(shX - 40, shY + 40, shX - 90 + fa * 60, shY + 170, shX - 30 + fa * 110, shY + 250, 46, skin);
  // head
  const headX = shX + 52;
  ctx.fillStyle = rgba(skin, .99); ctx.beginPath(); ctx.arc(headX, headY, 56, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(hair, .99);
  ctx.beginPath(); ctx.arc(headX - 10, headY - 20, 55, Math.PI * .85, Math.PI * 2.1); ctx.fill();
  ctx.beginPath(); ctx.ellipse(headX - 52, headY + 26, 22, 52, .3, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(40,24,16,0.9)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(headX + 32, headY + 4, 10, .3, 2.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(headX + 34, headY + 34); ctx.quadraticCurveTo(headX + 46, headY + 40, headX + 54, headY + 33); ctx.stroke();
  return { shX, shY, hipX, hipY, bob };
}
function drawRelay(t, cx, cy) {
  // baton pass timeline: hands meet at centre early, receiver carries it
  // high late. pass p: 0 = giver holds, 1 = receiver holds.
  const p = ss(seg(t, 2.5, 7));
  const a = runner(t, cx, cy, 330, 0, PAL.kitA, PAL.kitADark, PAL.skinA, PAL.hairA, -1);
  const b = runner(t, cx, cy, 716, 2.1, PAL.kitB, PAL.kitBDark, PAL.skinB, PAL.hairB, 1);
  // giver arm extended forward, receiver arm reaching back; hands meet
  const meetX = 566 - cx, meetY = 1010 + cy - Math.abs(Math.sin(t * 5.2)) * 16;
  const giveHandX = lerp(meetX, a.shX + 120, ss(seg(t, 8, 14)));
  const giveHandY = lerp(meetY, a.shY + 240, ss(seg(t, 8, 14)));
  limb2(a.shX + 40, a.shY + 44, (a.shX + giveHandX) / 2 + 30, (a.shY + giveHandY) / 2 + 66, giveHandX, giveHandY, 48, PAL.skinA);
  const raise = ss(seg(t, 40, 52));
  const recvHandX = lerp(meetX + 26, b.shX + 150, Math.max(p, raise));
  const recvHandY = lerp(meetY + 8, b.shY - 190, raise) + (1 - raise) * ss(seg(t, 8, 14)) * 130;
  limb2(b.shX + 20, b.shY + 44, (b.shX + recvHandX) / 2 - 40, (b.shY + recvHandY) / 2 + 80, recvHandX, recvHandY, 48, PAL.skinB);
  // BATON + FLAME (focus)
  const batX = lerp(giveHandX + 16, recvHandX + 14, p);
  const batY = lerp(giveHandY - 30, recvHandY - 34, p);
  const tilt = lerp(.5, -.24, p) + Math.sin(t * 5.2) * .05;
  const fg = ctx.createRadialGradient(batX, batY - 90, 6, batX, batY - 90, 230);
  fg.addColorStop(0, 'rgba(255,176,58,0.55)'); fg.addColorStop(1, 'rgba(255,176,58,0)');
  ctx.fillStyle = fg; ctx.fillRect(batX - 230, batY - 320, 460, 460);
  ctx.save(); ctx.translate(batX, batY); ctx.rotate(tilt);
  ctx.fillStyle = rgba(PAL.baton, .99);
  ctx.beginPath(); ctx.roundRect(-21, -64, 42, 168, 18); ctx.fill();
  ctx.fillStyle = rgba(PAL.batonDark, .99); ctx.fillRect(-21, 30, 42, 16); ctx.fillRect(-21, -64, 42, 14);
  ctx.fillStyle = 'rgba(255,240,200,0.75)'; ctx.fillRect(-13, -56, 9, 150);
  ctx.restore();
  // flame teardrop flickering above baton
  const fl = 1 + Math.sin(t * 11) * .14 + Math.sin(t * 23) * .07;
  const fx = batX + Math.sin(tilt) * -84, fy = batY - 64 * Math.cos(tilt);
  ctx.fillStyle = rgba(PAL.flame, .96);
  ctx.beginPath(); ctx.moveTo(fx, fy - 118 * fl);
  ctx.quadraticCurveTo(fx + 44, fy - 52, fx + 30, fy + 6);
  ctx.quadraticCurveTo(fx, fy + 30, fx - 30, fy + 6);
  ctx.quadraticCurveTo(fx - 44, fy - 52, fx, fy - 118 * fl); ctx.fill();
  ctx.fillStyle = rgba(PAL.flameCore, .98);
  ctx.beginPath(); ctx.moveTo(fx, fy - 66 * fl);
  ctx.quadraticCurveTo(fx + 24, fy - 28, fx + 16, fy + 4);
  ctx.quadraticCurveTo(fx, fy + 18, fx - 16, fy + 4);
  ctx.quadraticCurveTo(fx - 24, fy - 28, fx, fy - 66 * fl); ctx.fill();
  // sparks
  ctx.fillStyle = 'rgba(255,200,110,0.95)';
  for (let i = 0; i < 14; i++) {
    const ph = ((t * .7 + i / 14) % 1);
    ctx.globalAlpha = 1 - ph;
    ctx.beginPath(); ctx.arc(fx + Math.sin(i * 7.3 + t * 3) * 44 * ph, fy - 40 - ph * 190, 4.4 - ph * 2.4, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // hands gripping near baton
  for (const [hx, hy, sk] of [[giveHandX, giveHandY, PAL.skinA], [recvHandX, recvHandY, PAL.skinB]]) {
    ctx.fillStyle = rgba(sk, .99);
    ctx.beginPath(); ctx.ellipse(hx, hy, 36, 30, .5, 0, 7); ctx.fill();
    ctx.strokeStyle = rgba(sk, .99); ctx.lineWidth = 16; ctx.lineCap = 'round';
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.moveTo(hx + 16, hy - 18 + i * 13);
      ctx.quadraticCurveTo(hx + 44, hy - 12 + i * 13, hx + 40, hy + 8 + i * 12); ctx.stroke();
    }
  }
  // motion streaks
  ctx.strokeStyle = 'rgba(253,246,220,0.35)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 7; i++) {
    const yy = 860 + i * 92 + cy, xx = ((t * 620 + i * 190) % 1300) - 160;
    ctx.beginPath(); ctx.moveTo(1080 - xx, yy); ctx.lineTo(1080 - xx - 120, yy); ctx.stroke();
  }
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawStadium(t, cx, cy);
  drawRelay(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 566 - cx, 960 + cy, 640, 640, 'not yours alone', { size: 36 });
  note(t, 20.0, 26.0, 600 - cx, 900 + cy, 96, 640, 'stronger than you received it', { size: 32 });
  note(t, 32.0, 38.0, 620 - cx, 880 + cy, 620, 620, 'do not hoard your light', { size: 34 });
  note(t, 39.0, 46.0, 700 - cx, 820 + cy, 110, 620, 'open a door for someone', { size: 33 });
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
