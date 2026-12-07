// Your Dreams Are Worth the Fight — film 22 of 40 (NEW DIRECTION, 7 Dec 2026)
// ONE mountain summit at dawn, tracked the whole film. A winding trail climbs
// from the dark valley to a sunlit peak; footprints appear on the trail one
// pair at a time, a backpack rests at a stone halfway up, a small flag is
// planted at the top as the sun breaks over it — the climb is long and steep,
// but the summit is waiting, and the view is worth every step.
// Palette: mountain dawn — deep indigo night at the base fading up into rose
// and pale gold dawn at the summit; the ONLY strong light is the rising sun
// breaking over the peak. No gold wash, no garden, no leaves.
// Technique is still Watercolor Brush (translucent strokes, dry-brush, hand
// notes, parallax layers, painting-in) — the world is this film's own.
// Elements are FEW and BIG and deliberate: dawn sky + stars + sun + clouds
// below the peak + one tall mountain + snow cap + ridges + winding trail +
// footprints + rest stone + backpack + walking stick + birds + small flag.
// LESSON from film 8: mid-layer parallax (0.55) shifts objects toward centre
// — objects beside the focus live on the MAIN layer (or much wider world-x).
// Camera nearly fixed. MIXED-LIGHT FILM: the subtitle zone sits over the DARK
// mountain slope, so subtitles, hand notes and end-card text are PALE ink
// over a dark halo (film 18 dark-film lesson).
const DUR = 60; window.DUR = DUR;
// id, start, duration, English. Durations are the real Kokoro durations (dur.json).
const VO = [
  ['v01', 0.0, 5.231, 'Look at this mountain. It is steep, it is high, and every part of you says turn back.'],
  ['v02', 7.0, 5.886, 'But the view from the top is worth every step — and the summit is waiting for the ones who keep climbing.'],
  ['v03', 14.5, 4.231, 'Your dreams are not too big. They only look that way from the valley floor.'],
  ['v04', 21.5, 4.303, 'The fight is the price of the life you want. Pay it one step at a time.'],
  ['v05', 27.5, 3.955, 'Rest when you must. Drink. Breathe. But do not go back down.'],
  ['v06', 34.5, 4.331, 'Every step you take is a promise you keep to the person you are becoming.'],
  ['v07', 42.5, 5.141, 'The mountain does not care how fast you climb. It only asks that you do not stop.'],
  ['v08', 49.0, 4.181, 'Your dreams are worth the fight. Keep climbing — the summit is yours.'],
];
window.VO = VO;
// Mountain reveal ~1 s. First footprints ~8 s. Rest stone ~22 s. Birds ~36 s.
// Sun break ~44 s. Flag planted ~46 s. End card ~49 s.
window.EV = [
  { t: 0.5, type: 'brush', d: 2.3 },
  { t: 7.0, type: 'pencil' },
  { t: 10.0, type: 'step' },
  { t: 14.0, type: 'pencil' },
  { t: 16.0, type: 'step' },
  { t: 21.0, type: 'pencil' },
  { t: 22.0, type: 'step' },
  { t: 27.0, type: 'pencil' },
  { t: 28.0, type: 'thud' },
  { t: 34.0, type: 'pencil' },
  { t: 36.0, type: 'step' },
  { t: 41.0, type: 'pencil' },
  { t: 46.0, type: 'flutter' },
  { t: 58.5, type: 'page' },
];

// ---------- palette: mountain dawn, one sun break ----------
const PAL = {
  skyTop: '#1c2440', skyMid: '#4a4468', skyRose: '#c97a6e', skyGold: '#f2d5a0',
  valleyTop: '#2a3352', valleyLow: '#1a2138',
  mtnDark: '#232c47', mtnMid: '#2f3a5c', mtnLight: '#46537a',
  mtnFace: '#3a4a6b', mtnLit: '#c98a6e',
  snow: '#f6f2e8', snowShade: '#d9d2c2',
  ridgeL: '#1e2640', ridgeR: '#28324f',
  trail: '#c9b896', trailEdge: '#8a7a5e',
  stone: '#6e7d86', stoneDark: '#55636c',
  pack: '#8a5a3a', packDark: '#6b4227',
  flagRed: '#c33a2a',
  sun: '#f6c86a',
  cloud: '#f6f2e8',
  ink: '#f4ead6',            // PALE ink for subtitles/title on dark ground
  note: '#f2e3c8',           // pale cream for hand notes
  mono: '#d8cbb2',           // pale warm mono
};

// ---------- camera: nearly fixed, tiny drift only ----------
const LAY = {
  far: { par: .25, gy: 400, alpha: .95 },
  mid: { par: .55, gy: 900, alpha: .97 },
  main: { par: 1, gy: 1500, alpha: 1 },
  fg: { par: 1.4, gy: 1920, alpha: 1 },
};
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
const lx = (l, wx, cx) => 540 + (wx - 540) * LAY[l].par - cx * LAY[l].par;

// ---------- world: stroke lists built once, painted in over time ----------
const STARS = [];
const CLOUDS = [];
const MOTES = [];
const TRAIL = [[540, 1850], [330, 1680], [740, 1500], [360, 1320], [700, 1140], [420, 960], [620, 800], [540, 640]];
let TRAIL_LEN = 0; const TRAIL_CUM = [0];
const PRINTS = [];
function build() {
  withSeed(22, () => {
    for (let i = 0; i < 24; i++) STARS.push({ x: rnd(40, 1040), y: rnd(30, 520), r: rnd(1, 2.6), ph: rnd(0, 6.28) });
    CLOUDS.push({ x: 220, y: 980, rx: 130, ry: 22 });
    CLOUDS.push({ x: 820, y: 1060, rx: 110, ry: 18 });
    CLOUDS.push({ x: 540, y: 1180, rx: 90, ry: 15 });
    for (let i = 0; i < 8; i++) MOTES.push({ x: rnd(120, 960), y: rnd(900, 1600), r: rnd(1.5, 3.5), ph: rnd(0, 6.28), sp: rnd(6, 14) });
  });
  for (let i = 1; i < TRAIL.length; i++) {
    const dx = TRAIL[i][0] - TRAIL[i - 1][0], dy = TRAIL[i][1] - TRAIL[i - 1][1];
    TRAIL_LEN += Math.hypot(dx, dy); TRAIL_CUM.push(TRAIL_LEN);
  }
  // 12 footprint pairs along the trail, appearing 8–44 s
  for (let i = 0; i < 12; i++) {
    const s = (i + 0.5) / 12, d = s * TRAIL_LEN;
    let k = 1; while (k < TRAIL_CUM.length - 1 && TRAIL_CUM[k] < d) k++;
    const f = (d - TRAIL_CUM[k - 1]) / (TRAIL_CUM[k] - TRAIL_CUM[k - 1]);
    const x = TRAIL[k - 1][0] + (TRAIL[k][0] - TRAIL[k - 1][0]) * f;
    const y = TRAIL[k - 1][1] + (TRAIL[k][1] - TRAIL[k - 1][1]) * f;
    const ang = Math.atan2(TRAIL[k][1] - TRAIL[k - 1][1], TRAIL[k][0] - TRAIL[k - 1][0]);
    PRINTS.push({ x, y, ang, t: 8 + s * 36 });
  }
  window.PL_COUNTS = { far: 8, mid: 0, main: 22, fg: 3, motes: 8, notes: 4, mono: 1, totalObjects: 46 };
}

// ---------- the sun: hidden before dawn, rises + breaks over the peak 41–49 s ----------
const sunF = t => ss(seg(t, 41, 49));
const sunY = t => 750 - 250 * sunF(t);
// ---------- stars fade as dawn comes, 0–15 s ----------
const starF = t => 1 - ss(seg(t, 0, 15));
// ---------- dawn light flooding the summit, 41–49 s ----------
const dawnF = t => ss(seg(t, 41, 49));
// ---------- mist lifting in the valley, 41–49 s ----------
const mistF = t => 1 - 0.5 * ss(seg(t, 41, 49));
// ---------- flag planted ~46 s ----------
const flagF = t => ss(seg(t, 46, 47));

// ---------- sky + valley: indigo night fading to rose dawn ----------
function drawSkyValley(t, cx, cy) {
  const sg = ctx.createLinearGradient(0, 0, 0, 1000);
  sg.addColorStop(0, rgba(PAL.skyTop, .97));
  sg.addColorStop(.45, rgba(PAL.skyMid, .97));
  sg.addColorStop(.75, rgba(mixc(PAL.skyRose, PAL.skyGold, dawnF(t) * 0.5), .97));
  sg.addColorStop(1, rgba(mixc(PAL.skyGold, '#e8b878', dawnF(t) * 0.3), .97));
  ctx.fillStyle = sg; ctx.fillRect(0, 0, W, 1000);
  const vg = ctx.createLinearGradient(0, 1000, 0, H);
  vg.addColorStop(0, rgba(PAL.valleyTop, .97)); vg.addColorStop(1, rgba(PAL.valleyLow, .97));
  ctx.fillStyle = vg; ctx.fillRect(0, 1000, W, H - 1000);
  // stars fading as dawn comes
  if (starF(t) > 0) {
    ctx.save();
    for (const s of STARS) {
      const a = starF(t) * (0.5 + 0.5 * Math.sin(t * 1.2 + s.ph));
      ctx.globalAlpha = Math.max(0, a * 0.9);
      ctx.fillStyle = '#f4ead6';
      ctx.beginPath(); ctx.arc(s.x - cx * .25, s.y + cy * .25, s.r, 0, 7); ctx.fill();
    }
    ctx.restore();
  }
  // the sun: a gold disc rising behind the peak's right shoulder, 41–49 s
  const sf = sunF(t);
  if (sf > 0) {
    const SX = 700 - cx * .25, SY = sunY(t) + cy * .25;
    const sunG = ctx.createRadialGradient(SX, SY, 6, SX, SY, 190);
    sunG.addColorStop(0, `rgba(246,200,106,${(0.85 * sf).toFixed(3)})`);
    sunG.addColorStop(1, 'rgba(246,200,106,0)');
    ctx.fillStyle = sunG; ctx.fillRect(SX - 190, SY - 190, 380, 380);
    ctx.fillStyle = rgba(PAL.sun, .95 * sf);
    ctx.beginPath(); ctx.arc(SX, SY, 42, 0, 7); ctx.fill();
  }
  // clouds drifting below the peak
  ctx.fillStyle = 'rgba(246,242,232,0.5)';
  for (const c of CLOUDS) {
    const mx = c.x + t * 2.5 - cx * .25;
    ctx.beginPath(); ctx.ellipse(mx, c.y + cy * .25, c.rx, c.ry, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(mx + c.rx * .45, c.y + c.ry * .5, c.rx * .55, c.ry * .7, 0, 0, 7); ctx.fill();
  }
}
// ---------- the mountain: one tall massif + snow cap + two lower ridges ----------
function drawMountain(t, cx, cy) {
  ctx.save();
  // left ridge (darker, lower)
  ctx.fillStyle = rgba(PAL.ridgeL, .97);
  ctx.beginPath();
  ctx.moveTo(0, 1920); ctx.lineTo(0, 1250); ctx.lineTo(260, 880); ctx.lineTo(430, 1350); ctx.lineTo(300, 1920);
  ctx.closePath(); ctx.fill();
  // right ridge
  ctx.fillStyle = rgba(PAL.ridgeR, .97);
  ctx.beginPath();
  ctx.moveTo(W, 1920); ctx.lineTo(W, 1300); ctx.lineTo(860, 950); ctx.lineTo(740, 1380); ctx.lineTo(900, 1920);
  ctx.closePath(); ctx.fill();
  // main massif: gradient dark indigo, peak at (540, 560)
  const mg = ctx.createLinearGradient(0, 560, 0, 1920);
  mg.addColorStop(0, rgba(PAL.mtnLight, .97)); mg.addColorStop(.45, rgba(PAL.mtnMid, .97)); mg.addColorStop(1, rgba(PAL.mtnDark, .97));
  ctx.fillStyle = mg;
  ctx.beginPath();
  ctx.moveTo(0, 1920); ctx.lineTo(0, 1500); ctx.lineTo(300, 1100); ctx.lineTo(540, 560); ctx.lineTo(800, 1050); ctx.lineTo(1080, 1400); ctx.lineTo(1080, 1920);
  ctx.closePath(); ctx.fill();
  // dawn wash on the right face, growing as the sun breaks
  const df = dawnF(t);
  if (df > 0) {
    const wg = ctx.createLinearGradient(540, 560, 1080, 1400);
    wg.addColorStop(0, `rgba(201,138,110,${(0.55 * df).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(201,138,110,0)');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(540, 560); ctx.lineTo(800, 1050); ctx.lineTo(1080, 1400); ctx.lineTo(1080, 1920); ctx.lineTo(700, 1920); ctx.lineTo(540, 1100);
    ctx.closePath(); ctx.fill();
  }
  // snow cap: a jagged white cap around the peak
  ctx.fillStyle = rgba(PAL.snow, .97);
  ctx.beginPath();
  ctx.moveTo(540, 560); ctx.lineTo(470, 700); ctx.lineTo(500, 760); ctx.lineTo(540, 700); ctx.lineTo(575, 780); ctx.lineTo(610, 720); ctx.lineTo(640, 780); ctx.lineTo(620, 680);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = rgba(PAL.snowShade, .7);
  ctx.beginPath();
  ctx.moveTo(540, 560); ctx.lineTo(610, 720); ctx.lineTo(640, 780); ctx.lineTo(620, 680);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- the winding trail, revealing as the climb goes on ----------
function drawTrail(t, cx, cy) {
  const p = ss(seg(t, 0.8, 2.8)); if (p <= 0) return;
  const pr = ss(seg(t, 1, 48)); // trail reveals bottom-to-top over the climb
  ctx.save(); ctx.globalAlpha = p;
  // dark edge under the trail so it reads on the dark slope
  ctx.strokeStyle = rgba(PAL.trailEdge, .8); ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  traceTrail(pr, cx, cy); ctx.stroke();
  ctx.strokeStyle = rgba(PAL.trail, .95); ctx.lineWidth = 9;
  traceTrail(pr, cx, cy); ctx.stroke();
  ctx.restore();
  // footprints appearing one pair at a time along the trail, 8–44 s
  for (const fp of PRINTS) {
    const f = ss(seg(t, fp.t, fp.t + 0.6)); if (f <= 0) continue;
    ctx.save(); ctx.globalAlpha = f * 0.9; ctx.translate(fp.x - cx, fp.y + cy); ctx.rotate(fp.ang);
    ctx.fillStyle = rgba('#3a2f22', .85);
    ctx.beginPath(); ctx.ellipse(-7, -4, 7, 4.5, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, 5, 7, 4.5, 0, 0, 7); ctx.fill();
    ctx.restore();
  }
}
function traceTrail(pr, cx, cy) {
  const target = pr * TRAIL_LEN;
  ctx.beginPath(); ctx.moveTo(TRAIL[0][0] - cx, TRAIL[0][1] + cy);
  let done = 0;
  for (let i = 1; i < TRAIL.length; i++) {
    const segLen = TRAIL_CUM[i] - TRAIL_CUM[i - 1];
    if (done + segLen >= target) {
      const f = (target - done) / segLen;
      ctx.lineTo(TRAIL[i - 1][0] + (TRAIL[i][0] - TRAIL[i - 1][0]) * f - cx,
        TRAIL[i - 1][1] + (TRAIL[i][1] - TRAIL[i - 1][1]) * f + cy);
      return;
    }
    ctx.lineTo(TRAIL[i][0] - cx, TRAIL[i][1] + cy);
    done += segLen;
  }
}
// ---------- rest stone + backpack + walking stick, halfway up the trail ----------
function drawRest(t, cx, cy) {
  const p = ss(seg(t, 18, 22)); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p;
  // the rest stone: a big rounded boulder beside the trail
  ctx.fillStyle = rgba(PAL.stone, .97);
  ctx.beginPath(); ctx.ellipse(300 - cx, 1360 + cy, 78, 46, -0.08, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(244,242,232,0.25)';
  ctx.beginPath(); ctx.ellipse(275 - cx, 1345 + cy, 40, 20, -0.1, 0, 7); ctx.fill();
  // walking stick leaning on the stone
  ctx.strokeStyle = rgba('#6b4a2e', .95); ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(392 - cx, 1420 + cy); ctx.lineTo(430 - cx, 1260 + cy); ctx.stroke();
  ctx.fillStyle = rgba('#4a2f1a', .95);
  ctx.beginPath(); ctx.arc(430 - cx, 1256 + cy, 8, 0, 7); ctx.fill();
  // the backpack: rounded body + flap + straps, sitting on the stone
  ctx.fillStyle = rgba(PAL.pack, .97);
  roundRect(272 - cx, 1280 + cy, 66, 62, 14); ctx.fill();
  ctx.fillStyle = rgba(PAL.packDark, .9);
  roundRect(272 - cx, 1280 + cy, 66, 24, 12); ctx.fill();
  ctx.strokeStyle = rgba(PAL.packDark, .9); ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(288 - cx, 1290 + cy); ctx.lineTo(288 - cx, 1330 + cy); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(322 - cx, 1290 + cy); ctx.lineTo(322 - cx, 1330 + cy); ctx.stroke();
  ctx.restore();
}
// ---------- the flag: planted at the summit ~46 s ----------
function drawFlag(t, cx, cy) {
  const f = flagF(t); if (f <= 0) return;
  ctx.save(); ctx.globalAlpha = f;
  const px = 540 - cx, py = 560 + cy;
  ctx.strokeStyle = rgba('#4a2f1a', .95); ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py - 78); ctx.stroke();
  // red triangle flag, waving gently
  const wave = Math.sin(t * 3) * 4;
  ctx.fillStyle = rgba(PAL.flagRed, .97);
  ctx.beginPath();
  ctx.moveTo(px, py - 78); ctx.lineTo(px + 52, py - 66 + wave); ctx.lineTo(px, py - 52);
  ctx.closePath(); ctx.fill();
  ctx.restore();
}
// ---------- birds circling the summit, ~36 s onward ----------
function drawBirds(t, cx, cy) {
  const f = ss(seg(t, 36, 38)) * (1 - ss(seg(t, 47, 50))); if (f <= 0) return; // fade out before the end card so no bird crosses the title
  ctx.save(); ctx.globalAlpha = f * 0.9;
  ctx.strokeStyle = rgba('#2b2520', .85); ctx.lineWidth = 3; ctx.lineCap = 'round';
  for (let k = 0; k < 3; k++) {
    const ang = t * 0.35 + k * 2.1;
    const bx = 540 + Math.cos(ang) * 130 - cx, by = 430 + Math.sin(ang) * 40 + cy;
    const flap = Math.sin(t * 6 + k * 2) * 5;
    ctx.beginPath(); ctx.moveTo(bx - 12, by - flap); ctx.quadraticCurveTo(bx, by + 4, bx + 12, by - flap); ctx.stroke();
  }
  ctx.restore();
}
// ---------- mist bands + light motes (foreground) ----------
function drawFg(t, cx, cy) {
  ctx.save();
  const mists = [[540, 1560, 420, 26], [540, 1740, 480, 30]];
  for (const [mx, my, rx, ry] of mists) {
    const drift = Math.sin(t * 0.12 + my) * 30;
    ctx.fillStyle = `rgba(246,242,232,${(0.16 * mistF(t)).toFixed(3)})`;
    ctx.beginPath(); ctx.ellipse(mx + drift - cx * 1.4, my + cy * 1.4, rx, ry, 0, 0, 7); ctx.fill();
  }
  for (const m of MOTES) {
    const mx = m.x + Math.sin(t * 0.2 + m.ph) * 14 - cx * 1.4;
    const my = m.y + ((t * m.sp) % 60) - 30 + cy * 1.4;
    const a = 0.25 + 0.25 * Math.sin(t * 1.1 + m.ph);
    ctx.globalAlpha = Math.max(0, a);
    ctx.fillStyle = '#f4ead6';
    ctx.beginPath(); ctx.arc(mx, my, m.r, 0, 7); ctx.fill();
  }
  ctx.restore();
}
// ---------- mono label: KEEP CLIMBING, 31–40.5 s ----------
// Clear sky band at y 640, left of the summit (mountain's left edge at y 640
// is x ~504) — centred at x 250 so it never touches the mountain or the sun.
function drawMonoLabel(t, cx, cy) {
  const p = ss(seg(t, 31.0, 32.0)) * (1 - ss(seg(t, 39.5, 40.5))); if (p <= 0) return;
  ctx.save(); ctx.globalAlpha = p; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(PAL.mono, .95);
  ctx.shadowColor = rgba('#1c2440', .9); ctx.shadowBlur = 8;
  ctx.fillText('KEEP CLIMBING', 250 - cx, 640 + cy);
  ctx.restore();
}

// ---------- annotations: hand notes in PALE cream (dark ground), max 4 ----------
function hand(txt, x, y, p, o = {}) {
  if (p <= 0) return;
  ctx.save(); ctx.font = `${o.w || 500} ${o.size || 30}px Caveat`; ctx.textAlign = o.align || 'left'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(txt).width, x0 = o.align === 'right' ? x - w : o.align === 'center' ? x - w / 2 : x;
  ctx.beginPath(); ctx.rect(x0 - 6, y - 40, (w + 12) * eo(p), 80); ctx.clip();
  ctx.shadowColor = rgba('#1c2440', .9); ctx.shadowBlur = 12; ctx.fillStyle = rgba(o.col || PAL.note, (o.a ?? .95)); ctx.fillText(txt, x, y); ctx.fillText(txt, x, y);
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
function drawNotes(t, cx, cy) {
  // notes live in the quiet mountain bands, one at a time, never overlapping
  note(t, 7.0, 14.0, 467 - cx, 1620 + cy, 60, 1480, 'the view is worth every step', { align: 'left', bend: 60 });
  note(t, 14.0, 21.0, 700 - cx, 1140 + cy, 1020, 1000, 'one step at a time', { align: 'right', bend: 40 });
  note(t, 27.0, 34.0, 300 - cx, 1350 + cy, 60, 1150, "rest — but don't go back down", { align: 'left', bend: 60 });
  note(t, 34.0, 41.0, 600 - cx, 760 + cy, 60, 820, 'the summit is waiting', { align: 'left', bend: 60 });
}

// ---------- per-word subtitles: PALE ink on a dark halo ----------
// The subtitle zone sits over the dark mountain slope, so a translucent dark
// band sits behind the text (dark ground, pale ink — film 18 lesson).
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
  // dark halo behind the whole subtitle block
  const bandH = lines.length * lh + 36;
  ctx.fillStyle = 'rgba(20,26,44,0.62)';
  roundRect(60, y0 - 52, 960, bandH, 18); ctx.fill();
  ctx.shadowColor = rgba('#1c2440', .9); ctx.shadowBlur = 10;
  lines.forEach((line, li) => {
    const total = line.reduce((a, wd) => a + ctx.measureText(wd[0] + ' ').width, 0);
    let x = 540 - total / 2;
    for (const wd of line) {
      const spoken = t >= wd[2], current = t >= wd[1] && t < wd[2];
      ctx.fillStyle = current ? PAL.ink : spoken ? rgba(PAL.ink, .9) : rgba(PAL.ink, .45);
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

// ---------- the frame ----------
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawSkyValley(t, cx, cy);
  drawMountain(t, cx, cy);
  drawTrail(t, cx, cy);
  drawRest(t, cx, cy);
  drawFlag(t, cx, cy);
  drawBirds(t, cx, cy);
  drawFg(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  drawNotes(t, cx, cy);
}
