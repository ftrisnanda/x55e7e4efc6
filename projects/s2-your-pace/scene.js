// Your Pace Is Not Their Pace — film 46 (SERIES 2, batch 2, 14 Dec 2026)
// Golden-hour terracotta track; our runner steady in her own lane while
// other runners drift in theirs. HOOK: already running at t=0, stride
// rhythmic, sun low. Palette: terracotta + peach + teal kit + coral shoes.
// Notes/mono/end-card: DARK ink over cream halo (light sky).
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 5.266, "That runner beside you is not your rival. They are running a completely different race today."],
  ['v02', 6.5, 6.307, "You keep checking their pace, their progress, their finish line, and forgetting your own road entirely."],
  ['v03', 13.0, 5.546, "But your road had different weather, different weight, and a very different starting point than theirs."],
  ['v04', 19.0, 5.923, "Comparing your chapter three to their chapter twenty will only steal your steady, honest rhythm."],
  ['v05', 25.0, 4.032, "Slow is not the same as stuck, and fast is not the same as free."],
  ['v06', 31.0, 4.335, "What matters is that your feet keep moving in the direction your heart chose."],
  ['v07', 37.0, 4.501, "So breathe, settle into your stride, and let your own pace carry you home."],
  ['v08', 52.0, 1.641, "Your pace is not their pace."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 38.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  skyTop: '#f7c489', skyMid: '#f9dcb4', skyBot: '#fdeed3', sun: '#f59a4e', sunCore: '#ffd98a',
  cloud: '#fff3dd', stand: '#b98a6e', standRoof: '#8a5f4a', flagA: '#2e7d7b', flagB: '#c9553e', flagC: '#e8b64c',
  tree: '#7a7a4e', trackTop: '#c96f4a', trackBot: '#a44e30', lane: '#f7ead8',
  skin: '#8a5a3c', hair: '#2e2018', kit: '#1f6f6b', kitDark: '#17514e', shorts: '#33302e',
  shoe: '#e4572e', shoeHi: '#ffb59a', sock: '#f7ead8',
  otherA: '#7a8a99', otherB: '#a98a7a',
  ink: '#4a2c1a', note: '#4a2c1a', mono: '#6e3a22', subInk: '#fdf3e0', halo: '#fdeed3',
  subBand: 'rgba(62,34,20,0.78)',
};
const MONO_TXT = 'RUN YOUR OWN RACE.', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 430;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const DUST = [];
function build() {
  withSeed(46, () => {
    for (let i = 0; i < 26; i++) DUST.push({ x: rnd(120, 960), y: rnd(900, 1560), r: rnd(1.5, 3.6), ph: rnd(0, 6.28) });
  });
  window.PL_COUNTS = { sky: 8, stands: 14, track: 12, runners: 3, dust: 26, notes: 4, mono: 1, totalObjects: 56 };
}
// one runner, side view facing right; phase = stride cycle
function runner(x, y, s, phase, o) {
  const bob = Math.abs(Math.sin(phase)) * -14 * s;
  const hipX = x, hipY = y - 285 * s + bob;
  const shX = x + 46 * s, shY = y - 470 * s + bob;
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const limb = (x0, y0, x1, y1, x2, y2, w, col) => {
    ctx.strokeStyle = rgba(col, o.a); ctx.lineWidth = w * s;
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  };
  // legs: thigh + shin with knee bend, opposite phases
  for (const [ph, dark] of [[phase, 0], [phase + Math.PI, 1]]) {
    const sw = Math.sin(ph), lift = Math.max(0, Math.cos(ph));
    const footX = hipX + sw * 215 * s, footY = y - lift * 155 * s;
    const kneeX = hipX + sw * 120 * s + 62 * s, kneeY = hipY + 138 * s - lift * 88 * s;
    limb(hipX, hipY, kneeX, kneeY, footX, footY - 16 * s, 34, dark ? o.skinDark : o.skin);
    // THE SHOE — coral, the focus
    ctx.save(); ctx.translate(footX, footY - 8 * s); ctx.rotate(sw * .35 - lift * .3);
    ctx.fillStyle = rgba(o.shoe, o.a);
    ctx.beginPath(); ctx.roundRect(-34 * s, -20 * s, 92 * s, 30 * s, 14 * s); ctx.fill();
    ctx.fillStyle = rgba(o.shoeHi, o.a);
    ctx.beginPath(); ctx.roundRect(-34 * s, 2 * s, 92 * s, 10 * s, 5 * s); ctx.fill();
    ctx.restore();
  }
  // shorts + torso (leaning kit top)
  ctx.fillStyle = rgba(o.shorts, o.a);
  ctx.beginPath();
  ctx.moveTo(hipX - 46 * s, hipY - 38 * s); ctx.lineTo(hipX + 50 * s, hipY - 32 * s);
  ctx.lineTo(hipX + 38 * s, hipY + 44 * s); ctx.lineTo(hipX - 34 * s, hipY + 48 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(o.kit, o.a);
  ctx.beginPath();
  ctx.moveTo(hipX - 48 * s, hipY - 36 * s); ctx.lineTo(shX - 40 * s, shY - 6 * s);
  ctx.lineTo(shX + 44 * s, shY + 10 * s); ctx.lineTo(hipX + 52 * s, hipY - 30 * s);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(o.kitDark, o.a * .8);
  ctx.beginPath();
  ctx.moveTo(hipX - 48 * s, hipY - 36 * s); ctx.lineTo(shX - 40 * s, shY - 6 * s);
  ctx.lineTo(shX - 14 * s, shY + 2 * s); ctx.lineTo(hipX - 18 * s, hipY - 34 * s);
  ctx.closePath(); ctx.fill();
  // arms pumping opposite to legs
  for (const [ph, dark] of [[phase + Math.PI, 0], [phase, 1]]) {
    const sw = Math.sin(ph);
    const handX = shX + 30 * s + sw * 95 * s, handY = shY + 150 * s - Math.abs(sw) * 40 * s;
    const elbX = shX - 6 * s + sw * 30 * s, elbY = shY + 118 * s;
    limb(shX, shY + 14 * s, elbX, elbY, handX, handY, 26, dark ? o.skinDark : o.skin);
  }
  // head + hair bun + headband
  const hx = shX + 34 * s, hy = shY - 62 * s;
  ctx.fillStyle = rgba(o.skin, o.a);
  ctx.beginPath(); ctx.arc(hx, hy, 42 * s, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(o.hair, o.a);
  ctx.beginPath(); ctx.arc(hx - 8 * s, hy - 8 * s, 41 * s, Math.PI * .95, Math.PI * 2.02); ctx.lineTo(hx + 30 * s, hy - 14 * s); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.arc(hx - 52 * s, hy - 34 * s, 20 * s, 0, 7); ctx.fill();
  ctx.strokeStyle = rgba(o.shoe, o.a); ctx.lineWidth = 9 * s;
  ctx.beginPath(); ctx.arc(hx, hy - 6 * s, 43 * s, Math.PI * 1.15, Math.PI * 1.95); ctx.stroke();
}
function drawSky(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 820);
  g.addColorStop(0, rgba(PAL.skyTop, .98)); g.addColorStop(.6, rgba(PAL.skyMid, .98)); g.addColorStop(1, rgba(PAL.skyBot, .98));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 820);
  // sun descending slowly, glow deepening
  const sunY = lerp(430, 610, eio(seg(t, 0, 60))) + cy, sunX = 852 - cx;
  const gg = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, 460);
  gg.addColorStop(0, 'rgba(245,154,78,0.55)'); gg.addColorStop(1, 'rgba(245,154,78,0)');
  ctx.fillStyle = gg; ctx.fillRect(0, 0, W, 900);
  ctx.fillStyle = rgba(PAL.sun, .95); ctx.beginPath(); ctx.arc(sunX, sunY, 74, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.sunCore, .95); ctx.beginPath(); ctx.arc(sunX, sunY, 54, 0, 7); ctx.fill();
  // watercolor cloud strokes
  withSeed(461, () => {
    for (const [x, y, w] of [[210, 300, 340], [560, 190, 280], [880, 300, 300], [330, 470, 260]]) {
      for (let i = 0; i < 4; i++) {
        const s = mk(qcurve(x - w / 2 - cx, y + rnd(-14, 14) + cy, x + w / 2 - cx, y + rnd(-10, 10) + cy, rnd(-12, 12), 12), rnd(16, 30), PAL.cloud, { prof: 'leaf', nb: 6, a: rnd(.35, .55) });
        drawS(ctx, s, 1);
      }
    }
  });
  // distant stands + flags + tree line
  ctx.fillStyle = rgba(PAL.stand, .9); ctx.fillRect(0, 660 + cy, W, 110);
  ctx.fillStyle = rgba(PAL.standRoof, .92);
  ctx.beginPath(); ctx.moveTo(-20, 668 + cy); ctx.lineTo(300, 612 + cy); ctx.lineTo(780, 612 + cy); ctx.lineTo(1100, 668 + cy); ctx.closePath(); ctx.fill();
  withSeed(462, () => {
    const cols = [PAL.flagA, PAL.flagB, PAL.flagC, PAL.kit];
    for (let i = 0; i < 24; i++) {
      const x = 30 + i * 44 - cx, y = 700 + (i % 3) * 22 + cy;
      ctx.fillStyle = rgba(cols[i % 4], .75); ctx.beginPath(); ctx.arc(x, y, 7, 0, 7); ctx.fill();
    }
    for (let i = 0; i < 7; i++) {
      const x = 90 + i * 150 - cx;
      ctx.strokeStyle = rgba(PAL.standRoof, .9); ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(x, 614 + cy); ctx.lineTo(x, 556 + cy); ctx.stroke();
      ctx.fillStyle = rgba(cols[i % 4], .92);
      ctx.beginPath(); ctx.moveTo(x, 556 + cy); ctx.lineTo(x + 40 + Math.sin(t * 3 + i) * 5, 568 + cy); ctx.lineTo(x, 582 + cy); ctx.closePath(); ctx.fill();
    }
  });
  ctx.fillStyle = rgba(PAL.tree, .85);
  for (const x of [60, 170, 920, 1020]) { ctx.beginPath(); ctx.ellipse(x - cx, 640 + cy, 62, 44, 0, 0, 7); ctx.fill(); }
}
function drawTrack(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 770, 0, 1920);
  g.addColorStop(0, rgba(PAL.trackTop, .98)); g.addColorStop(1, rgba(PAL.trackBot, .98));
  ctx.fillStyle = g; ctx.fillRect(0, 770 + cy, W, 1150);
  // lane lines converging to vanishing point
  ctx.strokeStyle = rgba(PAL.lane, .92); ctx.lineCap = 'round';
  const vx = 540 - cx, vy = 770 + cy;
  for (const i of [-3,-2,-1,1,2,3]) {
    ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(vx + i * 46, vy); ctx.lineTo(540 + i * 330 - cx, 1920); ctx.stroke();
  }
  // scrolling lane dashes: the ground moves under her steady stride
  ctx.strokeStyle = rgba(PAL.lane, .55); ctx.lineWidth = 6;
  for (let r = 0; r < 7; r++) {
    const p = ((r / 7 + t * .14) % 1), y = 790 + p * p * 1080 + cy, wdt = 30 + p * 260;
    ctx.beginPath(); ctx.moveTo(540 - wdt - cx, y); ctx.lineTo(540 + wdt - cx, y); ctx.stroke();
  }
  // lane numbers, mono, foreground
  ctx.fillStyle = rgba(PAL.lane, .9); ctx.font = '700 64px "IBM Plex Mono"'; ctx.textAlign = 'center';
  ctx.fillText('2', 210 - cx, 1560 + cy); ctx.fillText('3', 540 - cx, 1590 + cy); ctx.fillText('4', 870 - cx, 1560 + cy);
  // golden dust motes
  for (const d of DUST) {
    ctx.globalAlpha = .25 + .3 * Math.abs(Math.sin(t * .8 + d.ph));
    ctx.fillStyle = rgba(PAL.sunCore, .9);
    ctx.beginPath(); ctx.arc(d.x + Math.sin(t * .6 + d.ph) * 16 - cx, d.y + cy, d.r, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSky(t, cx, cy);
  drawTrack(t, cx, cy);
  const fade = 1 - .55 * ss(seg(t, 31, 44)); // others matter less as the film goes on
  // other runners, their lanes, their races — smaller, dimmer, drifting
  runner(238 - cx + Math.sin(t * .22) * 26, 1150 + cy, .58, t * 5.6 + 2, { a: .5 * fade, skin: PAL.otherA, skinDark: PAL.otherA, hair: PAL.otherA, kit: PAL.otherA, kitDark: PAL.otherA, shorts: PAL.otherA, shoe: PAL.otherA, shoeHi: PAL.otherA });
  runner(852 - cx + Math.sin(t * .17 + 3) * 30, 1130 + cy, .54, t * 6.4, { a: .45 * fade, skin: PAL.otherB, skinDark: PAL.otherB, hair: PAL.otherB, kit: PAL.otherB, kitDark: PAL.otherB, shorts: PAL.otherB, shoe: PAL.otherB, shoeHi: PAL.otherB });
  // soft shadow + dust at her feet
  ctx.fillStyle = 'rgba(90,40,20,0.35)';
  ctx.beginPath(); ctx.ellipse(540 - cx, 1452 + cy, 210, 30, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 6; i++) {
    const p = ((t * 1.4 + i / 6) % 1);
    ctx.globalAlpha = (1 - p) * .4;
    ctx.fillStyle = rgba(PAL.skyBot, .9);
    ctx.beginPath(); ctx.ellipse(470 - p * 190 - cx, 1446 - p * 36 + cy, 16 + p * 30, 9 + p * 14, 0, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // HER — steady stride from the first frame
  runner(520 - cx, 1448 + cy, 1.06, t * 5.2, { a: 1, skin: PAL.skin, skinDark: '#74482e', hair: PAL.hair, kit: PAL.kit, kitDark: PAL.kitDark, shorts: PAL.shorts, shoe: PAL.shoe, shoeHi: PAL.shoeHi });
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 250 - cx, 1010 + cy, 84, 880, 'their lane, their race', { size: 32 });
  note(t, 20.0, 26.0, 560 - cx, 1390 + cy, 700, 1240, 'steady beats frantic', { size: 32 });
  note(t, 32.0, 38.0, 520 - cx, 1120 + cy, 96, 1010, 'your rhythm is enough', { size: 32 });
  note(t, 38.0, 45.0, 640 - cx, 1430 + cy, 716, 1330, 'finish your own race', { size: 32 });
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
