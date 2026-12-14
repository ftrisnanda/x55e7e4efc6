// The River Finds Its Way — film 65 (SERIES 2, batch 5, 15 Dec 2026)
// Canyon: rust strata walls, turquoise river already flowing between
// them, splitting around a great boulder. HOOK: river already flowing,
// foam already streaming at t=0.
const DUR = 60; window.DUR = DUR;
const VO = [
  ['v01', 0.0, 4.401, "You keep pushing against the obstacle in front of you, and it will not move at all."],
  ['v02', 6.5, 4.705, "Watch the river instead. It never argues with the stone standing in its way."],
  ['v03', 13.0, 5.689, "It flows around, it flows under, it waits, and slowly it carves the deep canyon."],
  ['v04', 19.0, 6.48, "Your path works the same way, friend. Soft persistence outlasts hard resistance every time."],
  ['v05', 26.0, 3.701, "You do not need to break through today. You only need to keep flowing."],
  ['v06', 31.0, 5.131, "Every small, faithful day is water on stone, shaping a future you cannot see."],
  ['v07', 37.8, 5.397, "One day people will stand in awe at the canyon your patience quietly, faithfully carved."],
  ['v08', 52.0, 2.341, "The river finds its way. So will you."],
];
window.VO = VO;
window.EV = [
  { t: 0.5, type: 'brush', d: 1.6 }, { t: 9.0, type: 'pencil' },
  { t: 20.0, type: 'pencil' }, { t: 32.0, type: 'pencil' },
  { t: 39.0, type: 'pencil' }, { t: 58.5, type: 'page' },
];
const PAL = {
  sky: '#efe3c8', skyBot: '#e2d0ac',
  rustA: '#c4743f', rustB: '#a85a34', rustC: '#8c4526', rustD: '#d99a5c',
  river: '#2fa8a0', riverDeep: '#1e7d80', riverLight: '#5cc4b8', foam: '#f4fbf6',
  boulder: '#7a6a5c', boulderDark: '#5c4f42', shrub: '#6d8a52',
  ink: '#33302a', note: '#3c2e20', mono: '#5a4630', subInk: '#fdf6e8', halo: '#f4ead2',
  subBand: 'rgba(22,52,52,0.84)',
};
const MONO_TXT = 'SOFT PERSISTENCE WINS', MONO_T0 = 25.5, MONO_T1 = 31.5, MONO_Y = 330;
const camXf = monotone([[0, 0], [20, 4], [40, -3], [60, 2]]);
const camYf = t => 3 * eio(seg(t, 0, 60));
// river centre line: x as a function of y (S-curve toward viewer)
const riverX = y => 540 + 130 * Math.sin((y - 430) / 520);
const riverW = y => 46 + Math.max(0, (y - 430)) * .30;
function build() {
  window.PL_COUNTS = { sky: 3, walls: 8, river: 1, foam: 14, boulder: 1, rocks: 6, shrubs: 6, birds: 2, notes: 4, mono: 1, totalObjects: 54 };
}
function drawCanyon(t, cx, cy) {
  const g = ctx.createLinearGradient(0, 0, 0, 900);
  g.addColorStop(0, rgba(PAL.sky, .99)); g.addColorStop(1, rgba(PAL.skyBot, .99));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  // sun + distant mesa silhouette
  const sg = ctx.createRadialGradient(790 - cx, 210 + cy, 10, 790 - cx, 210 + cy, 300);
  sg.addColorStop(0, 'rgba(255,240,200,0.8)'); sg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = sg; ctx.fillRect(490 - cx, -90 + cy, 600, 600);
  ctx.fillStyle = '#f7e8c0';
  ctx.beginPath(); ctx.arc(790 - cx, 210 + cy, 58, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(190,130,84,0.75)';
  ctx.beginPath();
  ctx.moveTo(0, 470 + cy); ctx.lineTo(180 - cx, 400 + cy); ctx.lineTo(430 - cx, 400 + cy);
  ctx.lineTo(560 - cx, 470 + cy); ctx.lineTo(1080, 470 + cy); ctx.lineTo(1080, 560 + cy);
  ctx.lineTo(0, 560 + cy); ctx.closePath(); ctx.fill();
  // canyon walls with strata bands, left and right of the river
  const strata = [PAL.rustD, PAL.rustA, PAL.rustB, PAL.rustD, PAL.rustA, PAL.rustC, PAL.rustB, PAL.rustA];
  for (const side of [-1, 1]) {
    for (let band = 0; band < 8; band++) {
      const y0 = 430 + band * 190;
      ctx.fillStyle = rgba(strata[band], .99);
      ctx.beginPath();
      const edge = y => riverX(y) + side * riverW(y) + side * 26 * Math.sin(y / 210 + band);
      if (side < 0) {
        ctx.moveTo(0, y0 + cy);
        for (let y = y0; y <= y0 + 200; y += 40) ctx.lineTo(edge(y) - cx, y + cy);
        ctx.lineTo(0, y0 + 200 + cy);
      } else {
        ctx.moveTo(1080, y0 + cy);
        for (let y = y0; y <= y0 + 200; y += 40) ctx.lineTo(edge(y) - cx, y + cy);
        ctx.lineTo(1080, y0 + 200 + cy);
      }
      ctx.closePath(); ctx.fill();
    }
    // wall shading toward the river
    const wg = ctx.createLinearGradient(side < 0 ? 0 : 1080, 0, 540, 0);
    wg.addColorStop(0, 'rgba(70,36,18,0)'); wg.addColorStop(1, 'rgba(70,36,18,0.30)');
    ctx.fillStyle = wg;
    ctx.beginPath();
    if (side < 0) {
      ctx.moveTo(0, 430 + cy);
      for (let y = 430; y <= 1920; y += 60) ctx.lineTo(riverX(y) - riverW(y) - cx, y + cy);
      ctx.lineTo(0, 1920);
    } else {
      ctx.moveTo(1080, 430 + cy);
      for (let y = 430; y <= 1920; y += 60) ctx.lineTo(riverX(y) + riverW(y) - cx, y + cy);
      ctx.lineTo(1080, 1920);
    }
    ctx.closePath(); ctx.fill();
  }
  // wall fractures + ledge shadows for rock texture
  ctx.strokeStyle = 'rgba(80,42,20,0.35)'; ctx.lineCap = 'round';
  const cracks = [[150, 620, 150], [300, 900, 190], [110, 1180, 170], [330, 1420, 200], [150, 1620, 180],
                  [930, 640, 160], [790, 920, 190], [970, 1200, 170], [760, 1440, 200], [940, 1640, 180]];
  for (const [x, y, len] of cracks) {
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x - cx, y + cy);
    ctx.lineTo(x + 26 - cx, y + len * .45 + cy); ctx.lineTo(x - 12 - cx, y + len + cy); ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(70,36,18,0.4)'; ctx.lineWidth = 7;
  for (let band = 1; band < 8; band++) {
    const y = 430 + band * 190 + cy;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(riverX(y - cy) - riverW(y - cy) - cx, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(riverX(y - cy) + riverW(y - cy) - cx, y); ctx.lineTo(1080, y); ctx.stroke();
  }
  // talus slopes along the banks
  for (const side of [-1, 1]) {
    ctx.fillStyle = 'rgba(217,154,92,0.28)';
    ctx.beginPath();
    for (let y = 900; y <= 1920; y += 60) {
      const x = riverX(y) + side * riverW(y) - cx;
      y === 900 ? ctx.moveTo(x, y + cy) : ctx.lineTo(x, y + cy);
    }
    for (let y = 1920; y >= 900; y -= 60) ctx.lineTo(riverX(y) + side * (riverW(y) + 72) - cx, y + cy);
    ctx.closePath(); ctx.fill();
  }
  // rim shrubs
  ctx.fillStyle = rgba(PAL.shrub, .95);
  for (const [x, y, r] of [[120, 500, 42], [250, 470, 32], [930, 490, 46], [820, 460, 30], [90, 760, 36], [990, 780, 38]]) {
    ctx.beginPath(); ctx.ellipse(x - cx, y + cy, r, r * .55, 0, 0, 7); ctx.fill();
    ctx.beginPath(); ctx.ellipse(x + r * .5 - cx, y - r * .3 + cy, r * .62, r * .42, 0, 0, 7); ctx.fill();
  }
  // birds riding the canyon wind
  ctx.strokeStyle = 'rgba(70,50,34,0.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (const [bx, by, ph] of [[300, 260, 0], [400, 340, 2.0]]) {
    const x = bx + Math.sin(t * .6 + ph) * 52 - cx, y = by + Math.sin(t * 1.7 + ph) * 18 + cy;
    const flap = Math.sin(t * 8 + ph) * 15;
    ctx.beginPath(); ctx.moveTo(x - 32, y + flap); ctx.quadraticCurveTo(x - 9, y - 11, x, y);
    ctx.quadraticCurveTo(x + 11, y - 11, x + 34, y + flap); ctx.stroke();
  }
}
function drawRiver(t, cx, cy) {
  // river body
  const rg = ctx.createLinearGradient(0, 430, 0, 1920);
  rg.addColorStop(0, rgba(PAL.riverLight, .99)); rg.addColorStop(.5, rgba(PAL.river, .99));
  rg.addColorStop(1, rgba(PAL.riverDeep, .99));
  ctx.fillStyle = rg;
  ctx.beginPath();
  for (let y = 430; y <= 1920; y += 40) {
    const x = riverX(y) - riverW(y) - cx;
    y === 430 ? ctx.moveTo(x, y + cy) : ctx.lineTo(x, y + cy);
  }
  for (let y = 1920; y >= 430; y -= 40) ctx.lineTo(riverX(y) + riverW(y) - cx, y + cy);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = rgba(PAL.foam, .65); ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (const side of [-1, 1]) {
    ctx.beginPath();
    for (let y = 460; y <= 1920; y += 50) {
      const x = riverX(y) + side * (riverW(y) - 8) - cx;
      y === 460 ? ctx.moveTo(x, y + cy) : ctx.lineTo(x, y + cy);
    }
    ctx.stroke();
  }
  // flowing foam streaks (offset by time, clipped to river)
  ctx.save();
  ctx.beginPath();
  for (let y = 430; y <= 1920; y += 40) {
    const x = riverX(y) - riverW(y) - cx;
    y === 430 ? ctx.moveTo(x, y + cy) : ctx.lineTo(x, y + cy);
  }
  for (let y = 1920; y >= 430; y -= 40) ctx.lineTo(riverX(y) + riverW(y) - cx, y + cy);
  ctx.closePath(); ctx.clip();
  ctx.strokeStyle = rgba(PAL.foam, .8); ctx.lineCap = 'round';
  for (let lane = -2; lane <= 2; lane++) {
    for (let i = 0; i < 7; i++) {
      const yy = 430 + ((i * 230 + t * (150 + Math.abs(lane) * 26) + lane * 90) % 1560);
      const w = riverW(yy);
      const x = riverX(yy) + lane * w * .34 - cx;
      ctx.lineWidth = 4 + (yy - 430) / 220;
      ctx.globalAlpha = .35 + .5 * Math.min(1, (yy - 430) / 500);
      ctx.beginPath(); ctx.moveTo(x, yy + cy);
      ctx.quadraticCurveTo(x + 14 * Math.sin(yy / 90), yy + 44 + cy, x + 6, yy + 92 + cy);
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;
  // sparkle glints
  ctx.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 16; i++) {
    const yy = 520 + ((i * 173 + t * 190) % 1300);
    const x = riverX(yy) + Math.sin(i * 7.7) * riverW(yy) * .6 - cx;
    ctx.globalAlpha = .3 + .6 * Math.abs(Math.sin(t * 3 + i * 1.9));
    ctx.beginPath(); ctx.ellipse(x, yy + cy, 12 + (yy - 430) / 90, 3.4, 0, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.restore();
  // bank rocks
  for (const [y, side, r] of [[760, -1, 40], [980, 1, 52], [1280, -1, 62], [1500, 1, 74], [640, 1, 30], [1720, -1, 80]]) {
    const x = riverX(y) + side * (riverW(y) + r * .3) - cx;
    ctx.fillStyle = rgba(PAL.boulder, .97);
    ctx.beginPath(); ctx.ellipse(x, y + cy, r, r * .68, side * .3, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,244,220,0.35)';
    ctx.beginPath(); ctx.ellipse(x - r * .3, y - r * .34 + cy, r * .44, r * .24, side * .3, 0, 7); ctx.fill();
  }
}
function drawBoulder(t, cx, cy) {
  const bx = riverX(1080) - cx, by = 1080 + cy;
  // foam collar where water splits around the stone
  ctx.strokeStyle = rgba(PAL.foam, .92); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.lineWidth = 9 - i * 2;
    ctx.globalAlpha = .85 - i * .2;
    const rr = 196 + i * 40 + Math.sin(t * 3.2 + i) * 7;
    ctx.beginPath(); ctx.ellipse(bx, by + 66, rr, rr * .34, 0, Math.PI * .08, Math.PI * .92); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // the great boulder
  const bg = ctx.createLinearGradient(bx - 190, by - 170, bx + 190, by + 130);
  bg.addColorStop(0, '#97826c'); bg.addColorStop(.55, rgba(PAL.boulder, .99)); bg.addColorStop(1, rgba(PAL.boulderDark, .99));
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(bx - 196, by + 96);
  ctx.quadraticCurveTo(bx - 216, by - 70, bx - 96, by - 158);
  ctx.quadraticCurveTo(bx + 30, by - 206, bx + 138, by - 128);
  ctx.quadraticCurveTo(bx + 216, by - 40, bx + 192, by + 96);
  ctx.quadraticCurveTo(bx, by + 138, bx - 196, by + 96);
  ctx.closePath(); ctx.fill();
  // carved groove where centuries of water ran
  ctx.strokeStyle = 'rgba(60,46,34,0.65)'; ctx.lineWidth = 13; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(bx - 120, by - 128);
  ctx.quadraticCurveTo(bx - 30, by - 30, bx - 66, by + 92); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,244,220,0.4)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(bx - 104, by - 132);
  ctx.quadraticCurveTo(bx - 16, by - 34, bx - 50, by + 88); ctx.stroke();
  // wet sheen + splash droplets
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath(); ctx.ellipse(bx - 92, by - 66, 62, 104, .4, 0, 7); ctx.fill();
  ctx.fillStyle = rgba(PAL.foam, .95);
  for (let i = 0; i < 14; i++) {
    const ph = ((t * 1.4 + i / 14) % 1);
    const sx = bx + (i % 2 ? 1 : -1) * (170 + ph * 70);
    const sy = by + 60 - Math.sin(ph * Math.PI) * 74;
    ctx.globalAlpha = 1 - ph;
    ctx.beginPath(); ctx.arc(sx, sy, 6 - ph * 3, 0, 7); ctx.fill();
  }
  ctx.globalAlpha = 1;
}
function drawWorld(t) {
  const cx = camXf(t), cy = camYf(t);
  drawCanyon(t, cx, cy);
  drawRiver(t, cx, cy);
  drawBoulder(t, cx, cy);
  drawMonoLabel(t, cx, cy);
  note(t, 9.0, 15.0, 560 - cx, 980 + cy, 84, 640 + cy, 'never argues with stone', { size: 34 });
  note(t, 20.0, 26.0, 660 - cx, 1180 + cy, 656, 640 + cy, 'flows around, flows under', { size: 33 });
  note(t, 32.0, 38.0, 500 - cx, 1400 + cy, 84, 1080 + cy, 'water on stone', { size: 37 });
  note(t, 39.0, 46.0, 620 - cx, 900 + cy, 680, 1040 + cy, 'keep flowing', { size: 37 });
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
