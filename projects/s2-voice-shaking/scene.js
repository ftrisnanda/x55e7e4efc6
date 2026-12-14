// Your Voice Matters, Even Shaking — film 57 (SERIES 2, batch 4, 15 Dec 2026)
// Dark cafe, one amber spotlight: a singer at a microphone, hands trembling,
// sound rings rising. HOOK: mic lit in the spotlight at t=0, already singing.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.638, "Your hands are trembling on the microphone, and your heart is louder than the room."],
  ['v02', 6.5, 5.005, "But listen to me, friend. A shaking voice is still a voice worth hearing tonight."],
  ['v03', 13.0, 5.037, "Courage was never the absence of fear. Courage is speaking while your knees still knock."],
  ['v04', 19.5, 5.135, "Somebody in that quiet crowd needs exactly the words only you can say tonight."],
  ['v05', 25.2, 5.411, "So breathe in, lift your chin, and let the first shaky note fly free into the light."],
  ['v06', 31.2, 5.683, "Every strong voice you admire once sounded small, nervous, and unsure of itself too."],
  ['v07', 37.4, 4.793, "Sing it scared. Say it shaking. The truth does not need a perfect voice."],
  ['v08', 52.0, 2.679, "Your voice matters, friend. Even shaking."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  wallTop: '#2e2130', wallBot: '#1d1420', brick: '#3d2a34', floor: '#241722',
  amber: '#f2b25c', amberLight: '#ffd9a0', spot: '#ffca7a',
  dress: '#7a2e4a', dressDark: '#5c2138', skin: '#d9a06b', hair: '#241612',
  mic: '#3a3f47', micMesh: '#9aa2ac', stand: '#23262c', cable: '#17181c',
  table: '#31202a', cup: '#e8ddcb', bulb: '#ffcf8f',
  ink: '#fdf3e0', note: '#f7e3c2', mono: '#e8c98a', subInk: '#fdf3e0', halo: '#1d1420',
  subBand: 'rgba(24,14,20,0.82)',
};
const MONO_TXT = 'EVEN SHAKING', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const BOKEH = [], DUST = [];
function build() {
  withSeed(57, () => {
    for (let i = 0; i < 26; i++) BOKEH.push({ x: rnd(30, 1050), y: rnd(120, 900), r: rnd(6, 26), ph: rnd(0, 6.28) });
    for (let i = 0; i < 34; i++) DUST.push({ x: rnd(300, 780), y: rnd(300, 1400), r: rnd(1.2, 3), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { cafe: 14, bulbs: 7, singer: 10, mic: 4, tables: 6, bokeh: 26, dust: 34, notes: 4, mono: 1, totalObjects: 60 };
}
function drawCafe(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 1920);
  g.addColorStop(0, rgba(PAL.wallTop, .99)); g.addColorStop(.7, rgba(PAL.wallBot, .99)); g.addColorStop(1, rgba(PAL.floor, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // brick hints
  ctx.strokeStyle = 'rgba(90,62,72,0.35)'; ctx.lineWidth = 3;
  for (let r = 0; r < 9; r++) {
    const yy = 240 + r * 108 + cy;
    ctx.beginPath(); ctx.moveTo(0, yy); ctx.lineTo(W, yy); ctx.stroke();
    for (let cix = 0; cix < 5; cix++) {
      const xx = ((cix * 240 + (r % 2) * 120) - cx % 240);
      ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + 108); ctx.stroke();
    }
  }
  // arched window left with night blue
  const wx = 92 - cx, wy = 360 + cy;
  ctx.fillStyle = '#1c2a44';
  ctx.beginPath(); ctx.moveTo(wx, wy + 520); ctx.lineTo(wx, wy + 110);
  ctx.quadraticCurveTo(wx + 110, wy - 60, wx + 220, wy + 110); ctx.lineTo(wx + 220, wy + 520); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.brick, .99); ctx.lineWidth = 14; ctx.stroke();
  ctx.strokeStyle = 'rgba(200,180,150,0.5)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(wx + 110, wy + 6); ctx.lineTo(wx + 110, wy + 520); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(wx, wy + 280); ctx.lineTo(wx + 220, wy + 280); ctx.stroke();
  ctx.fillStyle = '#e8eef7'; ctx.beginPath(); ctx.arc(wx + 160, wy + 120, 26, 0, 7); ctx.fill();
  ctx.fillStyle = '#1c2a44'; ctx.beginPath(); ctx.arc(wx + 172, wy + 112, 22, 0, 7); ctx.fill();
  // hanging Edison bulbs
  for (let i = 0; i < 7; i++) {
    const bx = 90 + i * 150 - cx, by = 150 + (i % 2) * 66 + Math.sin(t * .8 + i * 1.7) * 5 + cy;
    ctx.strokeStyle = 'rgba(20,14,16,0.9)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(bx, 0); ctx.lineTo(bx, by - 26); ctx.stroke();
    const bg = ctx.createRadialGradient(bx, by, 2, bx, by, 74);
    bg.addColorStop(0, 'rgba(255,207,143,0.75)'); bg.addColorStop(1, 'rgba(255,207,143,0)');
    ctx.fillStyle = bg; ctx.fillRect(bx - 74, by - 74, 148, 148);
    ctx.fillStyle = rgba(PAL.bulb, .98); ctx.beginPath(); ctx.ellipse(bx, by, 17, 23, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(160,90,30,0.9)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(bx - 7, by + 8); ctx.quadraticCurveTo(bx, by - 12, bx + 7, by + 8); ctx.stroke();
  }
  // bokeh
  for (const b of BOKEH) {
    ctx.globalAlpha = .05 + .07 * Math.abs(Math.sin(t * .6 + b.ph));
    ctx.fillStyle = PAL.amberLight; ctx.beginPath(); ctx.arc(b.x - cx, b.y + cy, b.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // stage floor boards
  ctx.fillStyle = rgba(PAL.floor, .99); ctx.fillRect(0, 1400 + cy, W, 520);
  ctx.strokeStyle = 'rgba(120,80,60,0.4)'; ctx.lineWidth = 4;
  for (const yy of [1470, 1560, 1670]) { ctx.beginPath(); ctx.moveTo(0, yy + cy); ctx.lineTo(W, yy + cy); ctx.stroke(); }
  // cafe tables silhouettes bottom corners with cups + candle
  for (const [tx, ty, s] of [[150, 1506, 1], [936, 1526, .92]]) {
    ctx.fillStyle = rgba(PAL.table, .99);
    ctx.beginPath(); ctx.ellipse(tx - cx, ty + cy, 150 * s, 34 * s, 0, 0, 7); ctx.fill();
    ctx.fillRect(tx - 14 * s - cx, ty + cy, 28 * s, 190 * s);
    ctx.beginPath(); ctx.ellipse(tx - cx, ty + 196 * s + cy, 84 * s, 18 * s, 0, 0, 7); ctx.fill();
    // cup with steam
    ctx.fillStyle = rgba(PAL.cup, .95);
    ctx.beginPath(); ctx.moveTo(tx - 74 * s - cx, ty - 34 * s + cy); ctx.lineTo(tx - 26 * s - cx, ty - 34 * s + cy);
    ctx.lineTo(tx - 32 * s - cx, ty - 2 * s + cy); ctx.lineTo(tx - 68 * s - cx, ty - 2 * s + cy); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(240,230,215,0.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    const st = Math.sin(t * 1.8 + tx) * 7;
    ctx.beginPath(); ctx.moveTo(tx - 50 * s - cx, ty - 44 * s + cy);
    ctx.quadraticCurveTo(tx - 50 * s + st - cx, ty - 76 * s + cy, tx - 44 * s - st - cx, ty - 104 * s + cy); ctx.stroke();
    // candle
    const cg = ctx.createRadialGradient(tx + 56 * s - cx, ty - 36 * s + cy, 2, tx + 56 * s - cx, ty - 36 * s + cy, 64 * s);
    cg.addColorStop(0, 'rgba(255,190,110,0.8)'); cg.addColorStop(1, 'rgba(255,190,110,0)');
    ctx.fillStyle = cg; ctx.fillRect(tx - 8 * s - cx, ty - 100 * s + cy, 128 * s, 128 * s);
    ctx.fillStyle = '#f2e4c8'; ctx.fillRect(tx + 46 * s - cx, ty - 30 * s + cy, 20 * s, 30 * s);
    ctx.fillStyle = rgba(PAL.amber, .98);
    ctx.beginPath(); ctx.ellipse(tx + 56 * s - cx, ty - 42 * s + cy, 7 * s, 13 * s + Math.sin(t * 7 + tx) * 2, 0, 0, 7); ctx.fill();
  }
  // audience head silhouettes bottom edge
  ctx.fillStyle = 'rgba(16,10,14,0.92)';
  for (const [hx, hr] of [[250, 62], [430, 54], [660, 58], [840, 52]]) {
    ctx.beginPath(); ctx.arc(hx - cx, 1906 + cy, hr, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(hx - cx, 1978 + cy, hr * 1.7, 62, 0, 0, 7); ctx.fill();
  }
}
function drawSinger(t, cx, cy) {
  const sway = Math.sin(t * 1.05) * 10;
  const tremble = Math.sin(t * 26) * 2.2 * (1 - ss(seg(t, 30, 52)) * .7);
  const X = 540 + sway - cx, ground = 1460 + cy;
  // spotlight cone from top
  const flick = .92 + .08 * Math.sin(t * 13.7);
  const cone = ctx.createLinearGradient(540, 60, 540, ground);
  cone.addColorStop(0, `rgba(255,202,122,${.34 * flick})`); cone.addColorStop(1, 'rgba(255,202,122,0.05)');
  ctx.fillStyle = cone;
  ctx.beginPath(); ctx.moveTo(486 - cx, 40); ctx.lineTo(594 - cx, 40);
  ctx.lineTo(880 - cx, ground + 30); ctx.lineTo(200 - cx, ground + 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,214,150,0.20)';
  ctx.beginPath(); ctx.ellipse(540 - cx, ground + 26, 330, 54, 0, 0, 7); ctx.fill();
  for (const d of DUST) {
    ctx.globalAlpha = .2 + .4 * Math.abs(Math.sin(t * .8 + d.ph));
    ctx.fillStyle = '#ffe2b0';
    ctx.beginPath(); ctx.arc(d.x + Math.sin(t * .5 + d.ph) * 12 - cx, d.y + cy, d.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // singer body: long dress, torso, head tilted up to mic
  const hipY = 1120 + cy, shY = 830 + cy, headY = 716 + cy;
  ctx.fillStyle = 'rgba(10,6,10,0.5)';
  ctx.beginPath(); ctx.ellipse(X, ground + 24, 220, 36, 0, 0, 7); ctx.fill();
  const dg = ctx.createLinearGradient(X - 160, shY, X + 190, ground);
  dg.addColorStop(0, rgba(PAL.dress, .99)); dg.addColorStop(1, rgba(PAL.dressDark, .99));
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.moveTo(X - 92, shY + 30);
  ctx.quadraticCurveTo(X - 120, hipY, X - 196, ground);
  ctx.quadraticCurveTo(X, ground + 34, X + 204, ground);
  ctx.quadraticCurveTo(X + 128, hipY, X + 96, shY + 30);
  ctx.quadraticCurveTo(X, shY - 26, X - 92, shY + 30);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,190,140,0.35)'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(X + 96, shY + 40); ctx.quadraticCurveTo(X + 128, hipY, X + 198, ground - 6); ctx.stroke();
  // far arm down, near arm raised to mic (trembling)
  ctx.strokeStyle = rgba(PAL.dressDark, .99); ctx.lineCap = 'round'; ctx.lineWidth = 52;
  ctx.beginPath(); ctx.moveTo(X - 84, shY + 46); ctx.quadraticCurveTo(X - 150, 990 + cy, X - 128, 1120 + cy); ctx.stroke();
  ctx.fillStyle = rgba(PAL.skin, .99); ctx.beginPath(); ctx.ellipse(X - 126, 1146 + cy, 26, 32, .2, 0, 7); ctx.fill();
  const micX = X + 118 + tremble, micY = 742 + cy + tremble * .5;
  ctx.strokeStyle = rgba(PAL.dress, .99); ctx.lineWidth = 50;
  ctx.beginPath(); ctx.moveTo(X + 84, shY + 46);
  ctx.quadraticCurveTo(X + 168, 900 + cy, micX - 6, micY + 96); ctx.stroke();
  // head + hair
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.arc(X + 14, headY, 64, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.hair, .99);
  ctx.beginPath(); ctx.arc(X - 18, headY - 30, 64, Math.PI * .75, Math.PI * 2.05); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X - 52, headY + 84, 34, 108, .16, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(X + 44, headY + 60, 26, 84, -.2, 0, 7); ctx.fill();
  // closed eye, open singing mouth
  ctx.strokeStyle = 'rgba(60,32,20,0.95)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(X + 44, headY + 2, 12, .3, 2.6); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(X + 30, headY - 24); ctx.quadraticCurveTo(X + 46, headY - 30, X + 60, headY - 23); ctx.stroke();
  const mouth = 10 + Math.abs(Math.sin(t * 2.4)) * 9;
  ctx.fillStyle = '#7a2e34';
  ctx.beginPath(); ctx.ellipse(X + 58, headY + 38, 13, mouth, .2, 0, 7); ctx.fill();
  // MIC (focus): stand, body, mesh head, cable, trembling hand gripping
  ctx.strokeStyle = rgba(PAL.stand, .99); ctx.lineWidth = 15; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(micX + 26, micY + 120); ctx.lineTo(micX + 44, ground); ctx.stroke();
  ctx.lineWidth = 11;
  for (const dx of [-86, 0, 92]) { ctx.beginPath(); ctx.moveTo(micX + 44, ground - 8); ctx.lineTo(micX + 44 + dx, ground + 22); ctx.stroke(); }
  ctx.strokeStyle = rgba(PAL.cable, .95); ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(micX + 30, micY + 116);
  ctx.quadraticCurveTo(micX + 130, 1080 + cy, micX + 60, ground + 14);
  ctx.quadraticCurveTo(micX + 190, ground + 30, micX + 300, ground + 8); ctx.stroke();
  ctx.save(); ctx.translate(micX, micY); ctx.rotate(.62);
  ctx.fillStyle = rgba(PAL.mic, .99);
  ctx.beginPath(); ctx.roundRect(-27, -6, 54, 150, 24); ctx.fill();
  ctx.fillStyle = 'rgba(255,205,140,0.5)'; ctx.fillRect(12, 4, 8, 132);
  const mg = ctx.createRadialGradient(-14, -66, 6, 0, -52, 62);
  mg.addColorStop(0, '#d7dde4'); mg.addColorStop(1, rgba(PAL.micMesh, .99));
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.ellipse(0, -52, 47, 58, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(70,78,88,0.75)'; ctx.lineWidth = 3;
  for (let i = -3; i <= 3; i++) {
    ctx.beginPath(); ctx.ellipse(0, -52, Math.abs(i) * 12 + 6, 56, 0, 0, 7); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-45, -52 + i * 15); ctx.quadraticCurveTo(0, -44 + i * 15, 45, -52 + i * 15); ctx.stroke();
  }
  ctx.fillStyle = rgba(PAL.amber, .95); ctx.fillRect(-27, 22, 54, 10);
  ctx.restore();
  // trembling hand on mic body
  ctx.fillStyle = rgba(PAL.skin, .99);
  ctx.beginPath(); ctx.ellipse(micX + 4, micY + 96, 34, 42, .5, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(PAL.skin, .99); ctx.lineWidth = 17; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) {
    ctx.beginPath(); ctx.moveTo(micX - 22 + i * 4, micY + 72 + i * 19);
    ctx.quadraticCurveTo(micX - 44, micY + 86 + i * 19, micX - 30, micY + 106 + i * 18); ctx.stroke();
  }
  // sound rings + rising notes from the mic
  for (let i = 0; i < 3; i++) {
    const ph = ((t * .42 + i / 3) % 1);
    ctx.strokeStyle = `rgba(255,205,140,${(1 - ph) * .55})`; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(micX - 34, micY - 66, 60 + ph * 210, -2.5, -.4); ctx.stroke();
  }
  ctx.fillStyle = 'rgba(255,217,160,0.9)'; ctx.font = '500 44px Caveat'; ctx.textAlign = 'center';
  for (let i = 0; i < 5; i++) {
    const ph = ((t * .16 + i / 5) % 1);
    ctx.globalAlpha = Math.sin(ph * Math.PI) * .85;
    ctx.fillText(i % 2 ? '♪' : '♫', micX + 90 + Math.sin(ph * 9 + i) * 46, micY - 90 - ph * 380);
  }
  ctx.globalAlpha = 1; ctx.textAlign = 'left';
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawCafe(t, cx, cy);
  drawSinger(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 660 - cx, 690 + cy, 700, 560, 'a shaking voice still counts', { size: 34 });
  note(t, 20.0, 26.0, 560 - cx, 760 + cy, 96, 620, 'speak while knees knock', { size: 34 });
  note(t, 32.0, 38.0, 640 - cx, 660 + cy, 660, 500, 'let the first note fly', { size: 34 });
  note(t, 38.0, 45.0, 500 - cx, 900 + cy, 110, 1080, 'sing it scared', { size: 36 });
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
