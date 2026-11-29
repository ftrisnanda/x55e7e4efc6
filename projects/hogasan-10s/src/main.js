// "Hogasan — Sekali Semprot, Dijaga Beberapa Hari" — 10 s flat-2D sample.
// Original flat-2D cartoon (Canvas 2D, deterministic renderAt).
// Woman in terracotta shirt, daytime bright kitchen, palette sky blue +
// warm cream + terracotta/orange. One set, one character.
// Contract: window.renderAt(t), window.DURATION = 10. DURATION in seconds.
(function () {
  'use strict';
  var W = 1080, H = 1920, DUR = 10;
  var INK = '#26221c', CREAM = '#FFF3DC', ORANGE = '#E85D26',
      TERRA = '#D96C3F', SKY = '#BFE3F2', SKY_D = '#9FD4EE',
      WOOD = '#C08A4E', WOOD_D = '#A9763F', AMBER = '#F2A93B';

  var canvas = document.getElementById('gl');
  canvas.width = W; canvas.height = H;
  var ctx = canvas.getContext('2d');

  var clamp = function (x, a, b) { return Math.min(b, Math.max(a, x)); };
  var lerp = function (a, b, t) { return a + (b - a) * t; };
  var seg = function (t, a, b) { return clamp((t - a) / (b - a), 0, 1); };
  var ss = function (x) { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  var eio = function (x) { x = clamp(x, 0, 1); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  function mulberry32(a) { return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
  var rng = mulberry32(20261129);

  // Beat starts (seconds) — set from measured VO line starts; update in mix.
  var S = { b2: 2.55, b3: 4.90, b4: 7.90 }; // from measured VO starts (trimmed, tempo 1.20-1.30)
  function beat(t) { return t < S.b2 ? 0 : t < S.b3 ? 1 : t < S.b4 ? 2 : 3; }

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }
  function ellipse(x, y, rx, ry) { ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); }
  function circle(x, y, r) { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); }
  function line(x1, y1, x2, y2, w, col) {
    ctx.strokeStyle = col; ctx.lineWidth = w; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function text(str, x, y, font, col, align) {
    ctx.font = font; ctx.fillStyle = col; ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic'; ctx.fillText(str, x, y);
  }

  // ---------------------------------------------------------------- header
  var HEADERS = [
    { kick: 'DISEMPROT KEMARIN', l1: 'KOK BESOKNYA', l2: 'BALIK LAGI?', hot: 1, pill: 'BALIK LAGI', pillBg: '#26221c', pillFg: '#FFF3DC' },
    { kick: 'SEMPROT BIASA', l1: 'CUMA BUNUH YANG', l2: 'KENA LANGSUNG', hot: 1, pill: 'KENA LANGSUNG', pillBg: '#F2C230', pillFg: '#26221c' },
    { kick: 'HOGASAN', l1: 'RESIDU NEMPEL,', l2: 'TETAP KENA', hot: 1, pill: 'RESIDU NEMPEL', pillBg: '#26221c', pillFg: '#FFF3DC' },
    { kick: 'SEKALI SEMPROT', l1: 'DIJAGA', l2: 'BEBERAPA HARI', hot: 1, pill: 'BEBERAPA HARI', pillBg: '#E85D26', pillFg: '#FFFFFF' }
  ];
  function drawHeader(t) {
    var b = beat(t), hd = HEADERS[b];
    // beat change pop
    var bt = [0, S.b2, S.b3, S.b4][b];
    var pop = ss(seg(t, bt, bt + 0.25));
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, 640);
    // top badge
    ctx.fillStyle = INK; rr(830, 44, 210, 56, 28); ctx.fill();
    ctx.fillStyle = '#F2C230'; circle(856, 72, 14);
    text('HOGASAN', 878, 86, '800 26px Arial, "DejaVu Sans", sans-serif', '#FFFFFF', 'left');
    // kicker
    ctx.save(); ctx.globalAlpha = pop;
    text(hd.kick, 60, 132, '800 34px Arial, "DejaVu Sans", sans-serif', '#8A7B5F', 'left');
    var y1 = 250, y2 = 360;
    var f = '900 92px Arial, "DejaVu Sans", sans-serif';
    text(hd.l1, 56, y1, f, INK, 'left');
    text(hd.l2, 56, y2, f, ORANGE, 'left');
    // pill
    ctx.font = '800 30px Arial, "DejaVu Sans", sans-serif';
    var pw = ctx.measureText(hd.pill).width + 56;
    ctx.fillStyle = hd.pillBg; rr(60, 420, pw, 62, 31); ctx.fill();
    text(hd.pill, 60 + 28, 462, '800 30px Arial, "DejaVu Sans", sans-serif', hd.pillFg, 'left');
    ctx.restore();
    // divider
    ctx.fillStyle = 'rgba(38,34,28,0.12)'; ctx.fillRect(0, 636, W, 4);
  }

  // ---------------------------------------------------------------- kitchen
  function drawKitchen(t) {
    var b = beat(t);
    // wall + floor
    ctx.fillStyle = SKY; ctx.fillRect(0, 640, W, 620);
    ctx.fillStyle = '#EAD9B8'; ctx.fillRect(0, 1760, W, 160);
    ctx.fillStyle = 'rgba(38,34,28,0.10)';
    for (var fx = 0; fx < 4; fx++) ctx.fillRect(120 + fx * 280, 1760, 4, 160);
    // tile line
    ctx.fillStyle = 'rgba(255,255,255,0.55)'; ctx.fillRect(0, 1240, W, 6);
    // window with sun (right)
    ctx.fillStyle = '#FFFFFF'; rr(680, 690, 350, 330, 18); ctx.fill();
    ctx.fillStyle = SKY_D; ctx.fillRect(700, 710, 310, 290);
    ctx.fillStyle = '#FFD34D'; circle(950, 770, 52);
    ctx.fillStyle = '#FFE9A8'; circle(950, 770, 36);
    ctx.fillStyle = '#FFFFFF';
    ellipse(760, 800, 52, 20); ellipse(800, 790, 40, 18); ellipse(880, 950, 56, 20);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(840, 710, 14, 290); ctx.fillRect(700, 850, 310, 14);
    ctx.fillStyle = WOOD; ctx.fillRect(660, 1020, 390, 22);
    // fridge (left) — label board
    ctx.fillStyle = '#DCE9F0'; rr(50, 700, 250, 860, 20); ctx.fill();
    ctx.strokeStyle = 'rgba(38,34,28,0.25)'; ctx.lineWidth = 4;
    ctx.strokeRect(50, 700, 250, 860);
    ctx.fillStyle = 'rgba(38,34,28,0.18)'; ctx.fillRect(50, 1060, 250, 6);
    ctx.fillStyle = '#8A9BA8'; rr(270, 760, 14, 120, 7); ctx.fill();
    ctx.fillStyle = '#8A9BA8'; rr(270, 1120, 14, 120, 7); ctx.fill();
    // magnets
    ctx.fillStyle = '#E85D26'; circle(110, 730, 12);
    ctx.fillStyle = '#2E7FA8'; circle(150, 735, 10);
    ctx.fillStyle = '#F2C230'; circle(200, 728, 11);
    ctx.fillStyle = '#7FB069'; circle(240, 738, 9);
    // counter
    ctx.fillStyle = WOOD; ctx.fillRect(0, 1280, W, 64);
    ctx.fillStyle = WOOD_D; ctx.fillRect(0, 1330, W, 14);
    ctx.fillStyle = '#F3E6C8'; ctx.fillRect(0, 1344, W, 416);
    ctx.fillStyle = 'rgba(38,34,28,0.16)';
    for (var cx = 360; cx < W; cx += 360) ctx.fillRect(cx, 1344, 4, 416);
    ctx.fillStyle = 'rgba(38,34,28,0.10)'; ctx.fillRect(0, 1344, W, 6);
    // sink (centre-right on counter)
    ctx.fillStyle = '#B9C4CC'; rr(600, 1196, 260, 92, 16); ctx.fill();
    ctx.fillStyle = '#8A9BA8'; rr(620, 1212, 220, 62, 12); ctx.fill();
    line(730, 1212, 730, 1150, 10, '#8A9BA8');
    line(730, 1150, 790, 1150, 10, '#8A9BA8');
    line(790, 1150, 790, 1180, 8, '#8A9BA8');
    // plant (right end of counter)
    ctx.fillStyle = '#D96C3F'; rr(930, 1200, 90, 84, 10); ctx.fill();
    ctx.fillStyle = '#7FB069';
    ellipse(975, 1170, 26, 46); ellipse(945, 1185, 20, 34); ellipse(1005, 1185, 20, 34);
    // hero wash in beat 3
    if (b === 3) {
      var w = ss(seg(t, S.b4, S.b4 + 0.6));
      ctx.fillStyle = 'rgba(242,169,59,' + (0.16 * w).toFixed(3) + ')';
      ctx.fillRect(0, 640, W, 1280);
    }
  }

  // fridge label stack: builds KONTAK LANGSUNG / RESIDU NEMPEL / FAST KNOCKDOWN
  function drawLabels(t) {
    var items = [
      { y: 762, bg: '#FFFFFF', fg: INK, txt: 'KONTAK LANGSUNG', at: S.b2 },
      { y: 830, bg: '#F2C230', fg: INK, txt: 'RESIDU NEMPEL', at: S.b3 },
      { y: 898, bg: '#E85D26', fg: '#FFFFFF', txt: 'FAST KNOCKDOWN', at: S.b3 + 1.4 }
    ];
    ctx.font = '800 24px Arial, "DejaVu Sans", sans-serif';
    items.forEach(function (it) {
      var p = ss(seg(t, it.at, it.at + 0.3));
      if (p <= 0) return;
      ctx.save(); ctx.globalAlpha = p;
      var w = ctx.measureText(it.txt).width + 30;
      ctx.fillStyle = it.bg; rr(66, it.y, w, 50, 10); ctx.fill();
      ctx.strokeStyle = 'rgba(38,34,28,0.35)'; ctx.lineWidth = 3; ctx.stroke();
      text(it.txt, 66 + 15, it.y + 34, '800 24px Arial, "DejaVu Sans", sans-serif', it.fg, 'left');
      ctx.restore();
    });
  }

  // ---------------------------------------------------------------- insects
  function drawRoach(x, y, ang, s, dead, wig) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    if (dead) { ctx.rotate(Math.PI); }
    ctx.fillStyle = '#4A3226';
    ellipse(0, 0, 26, 15);
    ellipse(20, 0, 12, 9); // head
    ctx.fillStyle = '#6B4A35'; ellipse(-4, 0, 16, 10);
    ctx.strokeStyle = '#4A3226'; ctx.lineWidth = 3; ctx.lineCap = 'round';
    for (var i = -1; i <= 1; i++) {
      var lx = i * 12, wob = dead ? 0 : Math.sin(wig + i * 2) * 4;
      ctx.beginPath(); ctx.moveTo(lx, -10); ctx.lineTo(lx - 8 + wob, -24); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(lx, 10); ctx.lineTo(lx - 8 - wob, 24); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(28, -4); ctx.quadraticCurveTo(44, -14, 52, -10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(28, 4); ctx.quadraticCurveTo(44, 14, 52, 10); ctx.stroke();
    if (dead) {
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '900 16px Arial, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('X', 20, -6); ctx.fillText('X', 20, 8);
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- bottle
  function drawBottle(x, y, s, kind) {
    // (x,y) = bottom-centre of bottle body
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (kind === 'generic') {
      ctx.fillStyle = '#9AA7B0'; rr(-42, -150, 84, 150, 16); ctx.fill();
      ctx.fillStyle = '#6E7B84'; ctx.fillRect(-30, -196, 60, 52);
      ctx.fillStyle = '#4A5560'; rr(28, -196, 46, 20, 8); ctx.fill();
      line(66, -186, 96, -186, 10, '#4A5560');
    } else {
      ctx.fillStyle = '#FFFFFF'; rr(-46, -165, 92, 165, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(38,34,28,0.25)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-26, -205, 52, 46);
      ctx.fillStyle = '#26221c'; rr(22, -205, 52, 22, 9); ctx.fill();
      line(66, -194, 88, -194, 10, '#26221c');
      line(66, -194, 66, -168, 9, '#26221c');
      ctx.fillStyle = '#2E7D32'; rr(-46, -118, 92, 62, 8); ctx.fill();
      text('HOGASAN', 0, -84, '900 19px Arial, "DejaVu Sans", sans-serif', '#FFFFFF', 'center');
      ctx.fillStyle = '#7FB069'; rr(-46, -56, 92, 14, 7); ctx.fill();
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- woman
  function drawWoman(t) {
    var b = beat(t);
    var bob = Math.sin(t * 2.2) * 4;
    var cx = 330, feetY = 1762 + bob * 0.4;
    ctx.save();
    // shadow
    ctx.fillStyle = 'rgba(38,34,28,0.15)'; ellipse(cx, 1770, 110, 16);
    // legs + shoes
    ctx.fillStyle = '#2B3A55';
    ctx.fillRect(cx - 52, 1560, 42, 180); ctx.fillRect(cx + 10, 1560, 42, 180);
    ctx.fillStyle = '#E85D26';
    rr(cx - 62, 1732, 62, 26, 12); ctx.fill();
    rr(cx + 2, 1732, 62, 26, 12); ctx.fill();
    // skirt
    ctx.fillStyle = '#2B3A55';
    ctx.beginPath(); ctx.moveTo(cx - 78, 1400); ctx.lineTo(cx + 78, 1400);
    ctx.lineTo(cx + 62, 1580); ctx.lineTo(cx - 62, 1580); ctx.closePath(); ctx.fill();
    // torso (terracotta shirt)
    ctx.fillStyle = TERRA;
    ctx.beginPath(); ctx.moveTo(cx - 82, 1180); ctx.lineTo(cx + 82, 1180);
    ctx.lineTo(cx + 66, 1410); ctx.lineTo(cx - 66, 1410); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(cx - 82, 1180, 164, 10);
    // left arm down
    ctx.strokeStyle = TERRA; ctx.lineWidth = 34; ctx.lineCap = 'round';
    line(cx - 78, 1210, cx - 108, 1400, 34, TERRA);
    ctx.fillStyle = '#F2C9A0'; circle(cx - 110, 1412, 20);
    // right arm: beat0 hand-to-cheek, beat1-2 pointing, beat3 thumbs-up
    ctx.fillStyle = '#F2C9A0';
    if (b === 0) {
      line(cx + 78, 1210, cx + 118, 1130, 34, TERRA);
      circle(cx + 122, 1122, 20);
    } else if (b === 3) {
      line(cx + 78, 1210, cx + 128, 1090, 34, TERRA);
      circle(cx + 130, 1078, 20);
      line(cx + 130, 1078, cx + 130, 1040, 12, '#F2C9A0');
      circle(cx + 130, 1032, 10);
    } else {
      var pt = 1 + Math.sin(t * 1.5) * 0.03;
      line(cx + 78, 1210, cx + 210 * pt, 1180, 34, TERRA);
      circle(cx + 222 * pt, 1178, 20);
      line(cx + 222 * pt, 1178, cx + 262 * pt, 1178, 12, '#F2C9A0');
    }
    // neck + head
    ctx.fillStyle = '#F2C9A0'; ctx.fillRect(cx - 22, 1110, 44, 60);
    circle(cx, 1052, 76);
    // hair: back-hair circle peeking above the head, one bun, fringe ellipse
    ctx.fillStyle = '#3A2A22';
    circle(cx - 64, 958, 32); // bun
    circle(cx, 1012, 80); // back hair
    ctx.fillStyle = '#F2C9A0'; circle(cx, 1052, 76); // face redrawn over back hair
    ctx.fillStyle = '#3A2A22';
    ellipse(cx, 998, 78, 38); // fringe across the forehead
    // face
    ctx.fillStyle = INK;
    if (b === 3) { // happy: closed arc eyes + smile
      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx - 30, 1052, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 30, 1052, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, 1082, 26, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.fillStyle = 'rgba(232,93,38,0.45)';
      ellipse(cx - 52, 1080, 14, 9); ellipse(cx + 52, 1080, 14, 9);
    } else {
      circle(cx - 30, 1052, 7); circle(cx + 30, 1052, 7);
      ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
      if (b === 0) { // worried brows + small o mouth
        line(cx - 44, 1022, cx - 16, 1032, 5, INK);
        line(cx + 44, 1022, cx + 16, 1032, 5, INK);
        ctx.fillStyle = INK; circle(cx, 1096, 9);
      } else { // explaining: slight smile, open mouth
        line(cx - 44, 1028, cx - 16, 1024, 5, INK);
        line(cx + 44, 1028, cx + 16, 1024, 5, INK);
        ctx.fillStyle = '#7A2E1D'; ellipse(cx, 1096, 12, 8);
      }
    }
    ctx.restore();
  }

  // ---------------------------------------------------------------- scene
  function drawScene(t) {
    var b = beat(t);
    drawKitchen(t);
    drawLabels(t);

    // --- insects + spray, per beat ---
    if (b === 0) {
      // three roaches back on the counter, popping in
      var homes = [[470, 1262], [905, 1262], [760, 1700]];
      homes.forEach(function (hp0, i) {
        var p = ss(seg(t, 0.3 + i * 0.5, 0.8 + i * 0.5));
        if (p <= 0) return;
        ctx.save(); ctx.globalAlpha = p;
        drawRoach(hp0[0] + Math.sin(t * 3 + i * 2) * 8, hp0[1], 0, 0.9 + 0.1 * p, false, t * 6 + i);
        ctx.restore();
      });
      // "BESOKNYA" — a small calendar card pops on the counter
      var cp = ss(seg(t, 1.2, 1.6));
      if (cp > 0) {
        ctx.save(); ctx.globalAlpha = cp;
        ctx.fillStyle = '#FFFFFF'; rr(880, 1080, 150, 120, 12); ctx.fill();
        ctx.strokeStyle = 'rgba(38,34,28,0.3)'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#E85D26'; ctx.fillRect(880, 1080, 150, 34);
        text('BESOK', 955, 1176, '900 34px Arial, sans-serif', INK, 'center');
        ctx.restore();
      }
    } else if (b === 1) {
      // generic grey bottle in woman's pointing hand area, spraying mist
      var bp = ss(seg(t, S.b2, S.b2 + 0.3));
      ctx.save(); ctx.globalAlpha = bp;
      drawBottle(560, 1215, 0.85, 'generic');
      ctx.restore();
      // mist cone, fades across the beat
      var mp = 1 - ss(seg(t, S.b2 + 0.4, S.b3 - 0.2));
      if (mp > 0) {
        for (var i = 0; i < 46; i++) {
          var r1 = rng(), r2 = rng();
          var px = 600 + r1 * 340, py = 1180 + (r2 - 0.5) * (60 + r1 * 130);
          ctx.fillStyle = 'rgba(190,225,245,' + (0.55 * mp * (1 - r1)).toFixed(3) + ')';
          circle(px, py, 4 + r1 * 9);
        }
      }
      // roaches scatter right + drop off the counter
      var sp = ss(seg(t, S.b2 + 0.2, S.b2 + 1.2));
      var roaches = [[470, 1262, 1, 0.4], [905, 1262, 1.15, 1], [760, 1700, 0.9, 0]];
      roaches.forEach(function (rc, i) {
        var a = 1 - ss(seg(t, S.b2 + 1.0 + i * 0.3, S.b2 + 1.9 + i * 0.3));
        if (a <= 0) return;
        ctx.save(); ctx.globalAlpha = a;
        drawRoach(Math.min(rc[0] + sp * 160, 1005), rc[1] + sp * 130 * rc[3], 0.3 * sp, rc[2], false, t * 10 + i);
        ctx.restore();
      });
      // one survivor peeking from under the counter edge
      var hp = ss(seg(t, S.b2 + 1.6, S.b2 + 2.0));
      if (hp > 0) {
        ctx.save(); ctx.globalAlpha = hp;
        drawRoach(470, 1380, 0.4, 0.8, false, t * 4);
        ctx.restore();
      }
    } else if (b === 2) {
      // Hogasan bottle sprays a thin amber residue band on the counter
      var rp = ss(seg(t, S.b3, S.b3 + 0.7));
      ctx.save(); ctx.globalAlpha = rp;
      drawBottle(560, 1215, 0.85, 'hogasan');
      ctx.restore();
      // residue band (stays, glows)
      if (rp > 0) {
        ctx.fillStyle = 'rgba(242,169,59,' + (0.75 * rp).toFixed(3) + ')';
        rr(600, 1270, 380, 16, 8); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,' + (0.5 * rp).toFixed(3) + ')';
        for (var s = 0; s < 6; s++) {
          var sx = 640 + s * 62, sy = 1278;
          var tw = 0.5 + 0.5 * Math.sin(t * 4 + s * 1.7);
          ctx.fillRect(sx - 2, sy - 2 - tw * 4, 4, 4 + tw * 8);
          ctx.fillRect(sx - 2 - tw * 4, sy - 2, 4 + tw * 8, 4);
        }
      }
      // one roach walks onto the residue, slows, flips (fast knockdown)
      var wp = seg(t, S.b3 + 0.5, S.b3 + 2.4);
      var rx = lerp(600, 830, eio(wp));
      var flip = ss(seg(t, S.b3 + 2.4, S.b3 + 2.8));
      drawRoach(rx, 1262, 0, 1.0, flip > 0.5, t * (flip > 0 ? 1 : 7));
      if (flip > 0 && flip < 1) {
        ctx.fillStyle = 'rgba(232,93,38,' + flip.toFixed(3) + ')';
        text('KNOCKDOWN!', rx, 1200, '900 30px Arial, sans-serif', '#E85D26', 'center');
      }
      // hiding survivor from beat 1 is gone — the band covers its spot
    } else {
      // hero: big bottle right of the woman, dead roach on the band, sparkles
      drawBottle(650, 1300, 1.55, 'hogasan');
      ctx.fillStyle = 'rgba(242,169,59,0.8)'; rr(480, 1280, 360, 16, 8); ctx.fill();
      drawRoach(700, 1262, 0, 1.0, true, 0);
      var hp2 = ss(seg(t, S.b4, S.b4 + 0.5));
      for (var k = 0; k < 10; k++) {
        var kx = 300 + ((k * 97) % 480), ky = 950 + ((k * 61) % 260);
        var tw2 = 0.5 + 0.5 * Math.sin(t * 5 + k * 1.3);
        ctx.fillStyle = 'rgba(242,194,48,' + (hp2 * tw2).toFixed(3) + ')';
        ctx.fillRect(kx - 3, ky - 3 - tw2 * 6, 6, 6 + tw2 * 12);
        ctx.fillRect(kx - 3 - tw2 * 6, ky - 3, 6 + tw2 * 12, 6);
      }
    }

    drawWoman(t);
  }

  window.DURATION = DUR;
  window.renderAt = function (t) {
    t = clamp(t, 0, DUR);
    ctx.clearRect(0, 0, W, H);
    drawHeader(t);
    drawScene(t);
  };
  window.renderAt(0);
})();
