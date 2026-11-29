// "Hogasan — Sekali Semprot, Dijaga Beberapa Hari" — 54 s flat-2D film.
// Extends the 10 s sample (same character, palette, header/label system).
// Original flat-2D cartoon (Canvas 2D, deterministic renderAt).
// Woman in terracotta shirt, daytime bright kitchen, palette sky blue +
// warm cream + terracotta/orange. One set, one character.
// Contract: window.renderAt(t), window.DURATION = 54. DURATION in seconds.
(function () {
  'use strict';
  var W = 1080, H = 1920, DUR = 54;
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

  // Beat starts (seconds) — set from measured VO line starts (trimmed, tempo'd).
  // v01 4.47 / v02 7.59 / v03 6.91 / v04 3.21 / v05 14.73 / v06 4.96 / v07 7.62
  var S = { b2: 5.10, b3: 13.20, b4: 20.60, b5: 24.30, b6: 39.80, b7: 45.20 };
  var BS = [0, S.b2, S.b3, S.b4, S.b5, S.b6, S.b7];
  function beat(t) {
    var b = 0;
    for (var i = 0; i < BS.length; i++) if (t >= BS[i]) b = i;
    return b;
  }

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
    { kick: 'LO PERNAH NGGAK SIH', l1: 'UDAH DISEMPROT,', l2: 'BALIK LAGI?', hot: 1, pill: 'BALIK LAGI', pillBg: '#26221c', pillFg: '#FFF3DC' },
    { kick: 'SEMPROT BIASA', l1: 'CUMA BUNUH YANG', l2: 'KENA LANGSUNG', hot: 1, pill: 'KENA LANGSUNG', pillBg: '#F2C230', pillFg: '#26221c' },
    { kick: 'YANG DI CELAH', l1: 'TETAP AMAN,', l2: 'NGGAK KENA', hot: 1, pill: 'TETAP AMAN', pillBg: '#F2C230', pillFg: '#26221c' },
    { kick: 'YANG KABUR', l1: 'CUMA PINDAH', l2: 'TEMPAT', hot: 1, pill: 'PINDAH TEMPAT', pillBg: '#26221c', pillFg: '#FFF3DC' },
    { kick: 'NAH HOGASAN BEDA', l1: 'RESIDU NEMPEL,', l2: 'TETAP KENA', hot: 1, pill: 'RESIDU NEMPEL', pillBg: '#26221c', pillFg: '#FFF3DC' },
    { kick: 'NGGAK BAU, NGGAK NODA', l1: 'AMAN SETELAH', l2: 'KERING', hot: 1, pill: 'AMAN SETELAH KERING', pillBg: '#2E7D32', pillFg: '#FFFFFF' },
    { kick: 'SEKALI SEMPROT', l1: 'DIJAGA', l2: 'BEBERAPA HARI', hot: 1, pill: 'BEBERAPA HARI', pillBg: '#E85D26', pillFg: '#FFFFFF' }
  ];
  function drawHeader(t) {
    var b = beat(t), hd = HEADERS[b];
    var bt = BS[b];
    var pop = ss(seg(t, bt, bt + 0.25));
    ctx.fillStyle = CREAM; ctx.fillRect(0, 0, W, 640);
    ctx.fillStyle = INK; rr(830, 44, 210, 56, 28); ctx.fill();
    ctx.fillStyle = '#F2C230'; circle(856, 72, 14);
    text('HOGASAN', 878, 86, '800 26px Arial, "DejaVu Sans", sans-serif', '#FFFFFF', 'left');
    ctx.save(); ctx.globalAlpha = pop;
    text(hd.kick, 60, 132, '800 34px Arial, "DejaVu Sans", sans-serif', '#8A7B5F', 'left');
    var f = '900 92px Arial, "DejaVu Sans", sans-serif';
    text(hd.l1, 56, 250, f, INK, 'left');
    text(hd.l2, 56, 360, f, ORANGE, 'left');
    ctx.font = '800 30px Arial, "DejaVu Sans", sans-serif';
    var pw = ctx.measureText(hd.pill).width + 56;
    ctx.fillStyle = hd.pillBg; rr(60, 420, pw, 62, 31); ctx.fill();
    text(hd.pill, 60 + 28, 462, '800 30px Arial, "DejaVu Sans", sans-serif', hd.pillFg, 'left');
    ctx.restore();
    ctx.fillStyle = 'rgba(38,34,28,0.12)'; ctx.fillRect(0, 636, W, 4);
  }

  // ---------------------------------------------------------------- kitchen
  function drawKitchen(t) {
    var b = beat(t);
    ctx.fillStyle = SKY; ctx.fillRect(0, 640, W, 620);
    ctx.fillStyle = '#EAD9B8'; ctx.fillRect(0, 1760, W, 160);
    ctx.fillStyle = 'rgba(38,34,28,0.10)';
    for (var fx = 0; fx < 4; fx++) ctx.fillRect(120 + fx * 280, 1760, 4, 160);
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
    // dark crack behind the fridge (hiding spot, beat 2) — low, by the counter
    if (b === 2) {
      ctx.fillStyle = '#3A322B'; rr(300, 1150, 26, 110, 8); ctx.fill();
    }
    // hero wash in beat 6
    if (b === 6) {
      var w = ss(seg(t, S.b7, S.b7 + 0.6));
      ctx.fillStyle = 'rgba(242,169,59,' + (0.16 * w).toFixed(3) + ')';
      ctx.fillRect(0, 640, W, 1280);
    }
  }

  // fridge label stack — builds across the film
  function drawLabels(t) {
    var items = [
      { y: 762, bg: '#FFFFFF', fg: INK, txt: 'KONTAK LANGSUNG', at: S.b2, fs: 20 },
      { y: 826, bg: '#F2C230', fg: INK, txt: 'HARUS ULANG', at: S.b3 },
      { y: 890, bg: '#F2C230', fg: INK, txt: 'RESIDU NEMPEL', at: S.b5 + 2.0 },
      { y: 950, bg: '#E85D26', fg: '#FFFFFF', txt: 'FAST KNOCKDOWN', at: S.b5 + 4.0, fs: 16 }
    ];
    items.forEach(function (it) {
      var p = ss(seg(t, it.at, it.at + 0.3));
      if (p <= 0) return;
      ctx.save(); ctx.globalAlpha = p;
      var fs2 = it.fs || 22;
      ctx.font = '800 ' + fs2 + 'px Arial, "DejaVu Sans", sans-serif';
      var w = ctx.measureText(it.txt).width + 26;
      ctx.fillStyle = it.bg; rr(40, it.y, Math.min(w, 210), 46, 10); ctx.fill();
      ctx.strokeStyle = 'rgba(38,34,28,0.35)'; ctx.lineWidth = 3; ctx.stroke();
      text(it.txt, 40 + 13, it.y + 31, '800 ' + fs2 + 'px Arial, "DejaVu Sans", sans-serif', it.fg, 'left');
      ctx.restore();
    });
  }

  // ---------------------------------------------------------------- insects
  function drawRoach(x, y, ang, s, dead, wig) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
    if (dead) { ctx.rotate(Math.PI); }
    ctx.fillStyle = '#4A3226';
    ellipse(0, 0, 26, 15);
    ellipse(20, 0, 12, 9);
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
  function drawAnt(x, y, s, wig) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    ctx.fillStyle = '#2E2118';
    ellipse(-14, 0, 7, 6); ellipse(0, 0, 6, 5); ellipse(13, 0, 8, 6);
    ctx.strokeStyle = '#2E2118'; ctx.lineWidth = 2.5; ctx.lineCap = 'round';
    for (var i = -1; i <= 1; i++) {
      var wob = Math.sin(wig + i * 2) * 2;
      ctx.beginPath(); ctx.moveTo(-14 + i * 4, -4); ctx.lineTo(-14 + i * 4 + wob, -12); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(i * 5, 4); ctx.lineTo(i * 5 - wob, 12); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(20, -3); ctx.quadraticCurveTo(30, -8, 34, -4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(20, 3); ctx.quadraticCurveTo(30, 8, 34, 4); ctx.stroke();
    ctx.restore();
  }

  // ---------------------------------------------------------------- bottle
  function drawBottle(x, y, s, kind, shake) {
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    if (shake) ctx.rotate(Math.sin(shake * 18) * 0.08);
    if (kind === 'generic') {
      ctx.fillStyle = '#9AA7B0'; rr(-42, -150, 84, 150, 16); ctx.fill();
      ctx.fillStyle = '#6E7B84'; ctx.fillRect(-30, -196, 60, 52);
      ctx.fillStyle = '#4A5560'; rr(28, -196, 46, 20, 8); ctx.fill();
      line(66, -186, 96, -186, 10, '#4A5560');
    } else {
      ctx.fillStyle = '#FFFFFF'; rr(-46, -165, 92, 165, 18); ctx.fill();
      ctx.strokeStyle = 'rgba(38,34,28,0.25)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-26, -205, 52, 46);
      if (kind === 'hero') {
        // smaller trigger for the big hero bottle (a full-size trigger reads as a gun)
        ctx.fillStyle = '#26221c'; rr(22, -200, 36, 16, 8); ctx.fill();
        line(50, -192, 64, -192, 8, '#26221c');
        line(50, -192, 50, -170, 7, '#26221c');
      } else {
        ctx.fillStyle = '#26221c'; rr(22, -205, 52, 22, 9); ctx.fill();
        line(66, -194, 88, -194, 10, '#26221c');
        line(66, -194, 66, -168, 9, '#26221c');
      }
      ctx.fillStyle = '#2E7D32'; rr(-46, -118, 92, 62, 8); ctx.fill();
      text('HOGASAN', 0, -84, '900 19px Arial, "DejaVu Sans", sans-serif', '#FFFFFF', 'center');
      ctx.fillStyle = '#7FB069'; rr(-46, -56, 92, 14, 7); ctx.fill();
    }
    ctx.restore();
  }
  function drawMist(x0, y0, spread, alpha, seed) {
    var mrng = mulberry32(1000 + Math.floor(seed * 24));
    for (var i = 0; i < 46; i++) {
      var r1 = mrng(), r2 = mrng();
      var px = x0 + r1 * 340, py = y0 + (r2 - 0.5) * (60 + r1 * spread);
      ctx.fillStyle = 'rgba(190,225,245,' + (alpha * (1 - r1)).toFixed(3) + ')';
      circle(px, py, 4 + r1 * 9);
    }
  }

  // ---------------------------------------------------------------- woman
  // mood: 'worried' | 'explain' | 'happy'; arm: 'cheek' | 'point' | 'wipe' | 'thumb'
  function drawWoman(t, mood, arm) {
    var bob = Math.sin(t * 2.2) * 4;
    var cx = 330, feetY = 1762 + bob * 0.4;
    void feetY;
    ctx.save();
    ctx.fillStyle = 'rgba(38,34,28,0.15)'; ellipse(cx, 1770, 110, 16);
    ctx.fillStyle = '#2B3A55';
    ctx.fillRect(cx - 52, 1560, 42, 180); ctx.fillRect(cx + 10, 1560, 42, 180);
    ctx.fillStyle = '#E85D26';
    rr(cx - 62, 1732, 62, 26, 12); ctx.fill();
    rr(cx + 2, 1732, 62, 26, 12); ctx.fill();
    ctx.fillStyle = '#2B3A55';
    ctx.beginPath(); ctx.moveTo(cx - 78, 1400); ctx.lineTo(cx + 78, 1400);
    ctx.lineTo(cx + 62, 1580); ctx.lineTo(cx - 62, 1580); ctx.closePath(); ctx.fill();
    ctx.fillStyle = TERRA;
    ctx.beginPath(); ctx.moveTo(cx - 82, 1180); ctx.lineTo(cx + 82, 1180);
    ctx.lineTo(cx + 66, 1410); ctx.lineTo(cx - 66, 1410); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.fillRect(cx - 82, 1180, 164, 10);
    ctx.strokeStyle = TERRA; ctx.lineWidth = 34; ctx.lineCap = 'round';
    line(cx - 78, 1210, cx - 108, 1400, 34, TERRA);
    ctx.fillStyle = '#F2C9A0'; circle(cx - 110, 1412, 20);
    ctx.fillStyle = '#F2C9A0';
    if (arm === 'cheek') {
      line(cx + 78, 1210, cx + 118, 1130, 34, TERRA);
      circle(cx + 122, 1122, 20);
    } else if (arm === 'thumb') {
      line(cx + 78, 1210, cx + 128, 1090, 34, TERRA);
      circle(cx + 130, 1078, 20);
      line(cx + 130, 1078, cx + 130, 1040, 12, '#F2C9A0');
      circle(cx + 130, 1032, 10);
    } else if (arm === 'wipe') {
      var wx = cx + 170 + Math.sin(t * 3) * 40;
      line(cx + 78, 1210, wx, 1330, 34, TERRA);
      circle(wx, 1330, 20);
    } else {
      var pt = 1 + Math.sin(t * 1.5) * 0.03;
      line(cx + 78, 1210, cx + 210 * pt, 1180, 34, TERRA);
      circle(cx + 222 * pt, 1178, 20);
      line(cx + 222 * pt, 1178, cx + 262 * pt, 1178, 12, '#F2C9A0');
    }
    ctx.fillStyle = '#F2C9A0'; ctx.fillRect(cx - 22, 1110, 44, 60);
    circle(cx, 1052, 76);
    ctx.fillStyle = '#3A2A22';
    circle(cx - 64, 958, 32);
    circle(cx, 1012, 80);
    ctx.fillStyle = '#F2C9A0'; circle(cx, 1052, 76);
    ctx.fillStyle = '#3A2A22';
    ellipse(cx, 998, 78, 38);
    ctx.fillStyle = INK;
    if (mood === 'happy') {
      ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(cx - 30, 1052, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + 30, 1052, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx, 1082, 26, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
      ctx.fillStyle = 'rgba(232,93,38,0.45)';
      ellipse(cx - 52, 1080, 14, 9); ellipse(cx + 52, 1080, 14, 9);
    } else {
      circle(cx - 30, 1052, 7); circle(cx + 30, 1052, 7);
      ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round';
      if (mood === 'worried') {
        line(cx - 44, 1022, cx - 16, 1032, 5, INK);
        line(cx + 44, 1022, cx + 16, 1032, 5, INK);
        ctx.fillStyle = INK; circle(cx, 1096, 9);
      } else {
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

    if (b === 0) {
      // hook: insects back on the counter, woman worried
      var homes = [[470, 1262], [905, 1262], [760, 1700]];
      homes.forEach(function (hp0, i) {
        var p = ss(seg(t, 0.3 + i * 0.5, 0.8 + i * 0.5));
        if (p <= 0) return;
        ctx.save(); ctx.globalAlpha = p;
        drawRoach(hp0[0] + Math.sin(t * 3 + i * 2) * 8, hp0[1], 0, 0.9 + 0.1 * p, false, t * 6 + i);
        ctx.restore();
      });
      // ants trailing across the counter (left of the sink, never in it)
      var ants = [[400, 1262], [440, 1264], [480, 1260], [520, 1264]];
      ants.forEach(function (ap, i) {
        var p2 = ss(seg(t, 0.6 + i * 0.3, 1.1 + i * 0.3));
        if (p2 <= 0) return;
        ctx.save(); ctx.globalAlpha = p2;
        drawAnt(ap[0] + Math.sin(t * 4 + i) * 6, ap[1], 0.9, t * 8 + i);
        ctx.restore();
      });
      var cp = ss(seg(t, 1.2, 1.6));
      if (cp > 0) {
        ctx.save(); ctx.globalAlpha = cp;
        ctx.fillStyle = '#FFFFFF'; rr(850, 1050, 150, 120, 12); ctx.fill();
        ctx.strokeStyle = 'rgba(38,34,28,0.3)'; ctx.lineWidth = 3; ctx.stroke();
        ctx.fillStyle = '#E85D26'; ctx.fillRect(850, 1050, 150, 34);
        text('BESOK', 925, 1146, '900 34px Arial, sans-serif', INK, 'center');
        ctx.restore();
      }
      drawWoman(t, 'worried', 'cheek');
    } else if (b === 1) {
      // ordinary spray: mist hits, insects scatter, mist fades
      var bp = ss(seg(t, S.b2, S.b2 + 0.3));
      ctx.save(); ctx.globalAlpha = bp;
      drawBottle(560, 1215, 0.85, 'generic', 0);
      ctx.restore();
      var mp = 1 - ss(seg(t, S.b2 + 0.4, S.b3 - 0.2));
      if (mp > 0) drawMist(600, 1180, 130, 0.55 * mp, t);
      var sp = ss(seg(t, S.b2 + 0.2, S.b2 + 1.2));
      var roaches = [[470, 1262, 1, 0.4], [905, 1262, 1.15, 1], [760, 1700, 0.9, 0]];
      roaches.forEach(function (rc, i) {
        var a = 1 - ss(seg(t, S.b2 + 1.0 + i * 0.3, S.b2 + 1.9 + i * 0.3));
        if (a <= 0) return;
        ctx.save(); ctx.globalAlpha = a;
        drawRoach(Math.min(rc[0] + sp * 160, 1005), rc[1] + sp * 130 * rc[3], 0.3 * sp, rc[2], false, t * 10 + i);
        ctx.restore();
      });
      var hp = ss(seg(t, S.b2 + 1.6, S.b2 + 2.0));
      if (hp > 0) {
        ctx.save(); ctx.globalAlpha = hp;
        drawRoach(470, 1380, 0.4, 0.8, false, t * 4);
        ctx.restore();
      }
      drawWoman(t, 'explain', 'point');
    } else if (b === 2) {
      // hiding spots + repeat spraying, day by day
      // roach peeking from the low crack by the counter + one under the cabinet edge
      drawRoach(313, 1240, 0, 0.8, false, t * 4);
      drawRoach(470, 1380, 0.4, 0.8, false, t * 4);
      // day chips: HARI 1 / 2 / 3, one per ~4 s
      var days = ['HARI 1', 'HARI 2', 'HARI 3'];
      days.forEach(function (d, i) {
        var p = ss(seg(t, S.b3 + 0.5 + i * 2.5, S.b3 + 1.0 + i * 2.5));
        if (p <= 0) return;
        ctx.save(); ctx.globalAlpha = p;
        ctx.fillStyle = i === 2 ? '#E85D26' : '#FFFFFF';
        rr(330, 700 + i * 80, 220, 56, 12); ctx.fill();
        ctx.strokeStyle = 'rgba(38,34,28,0.3)'; ctx.lineWidth = 3; ctx.stroke();
        text(d, 440, 700 + i * 80 + 38, '900 32px Arial, sans-serif', i === 2 ? '#FFFFFF' : INK, 'center');
        ctx.restore();
      });
      // repeated short spray puffs (mist pulses every ~4 s)
      var ph = (t - S.b3) % 4;
      var puff = ph < 1.2 ? 1 - ph / 1.2 : 0;
      ctx.save(); ctx.globalAlpha = ss(seg(t, S.b3, S.b3 + 0.3));
      drawBottle(560, 1215, 0.85, 'generic', 0);
      ctx.restore();
      if (puff > 0) drawMist(600, 1180, 130, 0.5 * puff, t);
      drawWoman(t, 'worried', 'point');
    } else if (b === 3) {
      // the ones that fled just move house — colony under the cabinet
      var wp = seg(t, S.b4, S.b4 + 3.5);
      var rx = lerp(470, 880, eio(wp));
      drawRoach(rx, 1262, 0, 1.0, false, t * 8);
      drawRoach(rx - 60, 1700, 0, 0.9, false, t * 8 + 2);
      // colony cluster on the floor, right side
      var cp2 = ss(seg(t, S.b4 + 1.0, S.b4 + 1.6));
      if (cp2 > 0) {
        ctx.save(); ctx.globalAlpha = cp2;
        drawRoach(860, 1810, 0.2, 0.9, false, t * 6);
        drawRoach(930, 1830, -0.2, 0.9, false, t * 6 + 1);
        drawRoach(990, 1800, 0.1, 0.85, false, t * 6 + 2);
        ctx.restore();
      }
      // "PINDAH" arrow over the counter
      var ap2 = ss(seg(t, S.b4 + 0.3, S.b4 + 0.8));
      if (ap2 > 0) {
        ctx.save(); ctx.globalAlpha = ap2;
        ctx.fillStyle = '#E85D26';
        text('PINDAH', 700, 1150, '900 36px Arial, sans-serif', '#E85D26', 'center');
        line(640, 1170, 820, 1170, 8, '#E85D26');
        ctx.beginPath(); ctx.moveTo(820, 1170); ctx.lineTo(790, 1152); ctx.lineTo(790, 1188); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      drawWoman(t, 'explain', 'point');
    } else if (b === 4) {
      // Hogasan: shake, then spray 3 spots, residue bands stay, roach flips
      var shakeT = seg(t, S.b5, S.b5 + 1.2);
      ctx.save(); ctx.globalAlpha = ss(seg(t, S.b5, S.b5 + 0.3));
      drawBottle(560, 1215, 0.85, 'hogasan', shakeT < 1 ? t : 0);
      ctx.restore();
      // spray puffs at each spot
      var spots = [
        { at: S.b5 + 1.2, band: [600, 1270, 380, 16] },
        { at: S.b5 + 3.4, band: [60, 1745, 260, 14] },
        { at: S.b5 + 5.4, band: [500, 1745, 300, 14] }
      ];
      spots.forEach(function (sp2, i) {
        var bp2 = ss(seg(t, sp2.at, sp2.at + 0.7));
        if (bp2 > 0) {
          ctx.fillStyle = 'rgba(242,169,59,' + (0.75 * bp2).toFixed(3) + ')';
          rr(sp2.band[0], sp2.band[1], sp2.band[2], sp2.band[3], 7); ctx.fill();
          ctx.fillStyle = 'rgba(255,255,255,' + (0.5 * bp2).toFixed(3) + ')';
          for (var s = 0; s < 5; s++) {
            var sx = sp2.band[0] + 40 + s * 62, sy = sp2.band[1] + 7;
            var tw = 0.5 + 0.5 * Math.sin(t * 4 + s * 1.7 + i);
            ctx.fillRect(sx - 2, sy - 2 - tw * 3, 4, 4 + tw * 6);
            ctx.fillRect(sx - 2 - tw * 3, sy - 2, 4 + tw * 6, 4);
          }
        }
        var pu = seg(t, sp2.at, sp2.at + 0.9);
        if (pu > 0 && pu < 1) drawMist(600, 1180, 130, 0.45 * (1 - pu), t);
      });
      // roach walks onto the counter band, slows, flips (fast knockdown)
      var wp2 = seg(t, S.b5 + 2.0, S.b5 + 7.0);
      var rx2 = lerp(600, 830, eio(wp2));
      var flip = ss(seg(t, S.b5 + 7.0, S.b5 + 7.5));
      drawRoach(rx2, 1262, 0, 1.0, flip > 0.5, t * (flip > 0 ? 1 : 7));
      if (flip > 0 && flip < 1) {
        ctx.fillStyle = 'rgba(232,93,38,' + flip.toFixed(3) + ')';
        text('KNOCKDOWN!', rx2, 1200, '900 30px Arial, sans-serif', '#E85D26', 'center');
      }
      // second roach walks onto the floor band and flips too
      var wp3 = seg(t, S.b5 + 9.0, S.b5 + 12.0);
      if (wp3 > 0) {
        var rx3 = lerp(120, 200, eio(wp3));
        var flip3 = ss(seg(t, S.b5 + 12.0, S.b5 + 12.5));
        drawRoach(rx3, 1738, 0, 0.9, flip3 > 0.5, t * (flip3 > 0 ? 1 : 7));
      }
      drawWoman(t, 'explain', 'point');
    } else if (b === 5) {
      // clean: no smell, no stain — check chips, woman wipes the counter
      var chips = [
        { y: 760, txt: 'NGGAK BAU ✓', at: S.b6 + 0.3 },
        { y: 850, txt: 'NGGAK NODA ✓', at: S.b6 + 1.2 }
      ];
      chips.forEach(function (ch) {
        var p = ss(seg(t, ch.at, ch.at + 0.3));
        if (p <= 0) return;
        ctx.save(); ctx.globalAlpha = p;
        ctx.fillStyle = '#FFFFFF'; rr(360, ch.y, 320, 62, 14); ctx.fill();
        ctx.strokeStyle = '#2E7D32'; ctx.lineWidth = 4; ctx.stroke();
        text(ch.txt, 520, ch.y + 42, '900 34px Arial, sans-serif', '#2E7D32', 'center');
        ctx.restore();
      });
      // clean counter: sparkles, no insects
      for (var k = 0; k < 6; k++) {
        var kx = 650 + ((k * 97) % 330), ky = 1290 + ((k * 61) % 40);
        var tw2 = 0.5 + 0.5 * Math.sin(t * 4 + k * 1.3);
        ctx.fillStyle = 'rgba(46,125,50,' + (0.5 * tw2).toFixed(3) + ')';
        ctx.fillRect(kx - 3, ky - 3 - tw2 * 5, 6, 6 + tw2 * 10);
        ctx.fillRect(kx - 3 - tw2 * 5, ky - 3, 6 + tw2 * 10, 6);
      }
      drawWoman(t, 'happy', 'wipe');
    } else {
      // hero: big bottle, dead roach on the band, sparkles
      drawBottle(650, 1300, 1.55, 'hero', 0);
      ctx.fillStyle = 'rgba(242,169,59,0.8)'; rr(480, 1280, 360, 16, 8); ctx.fill();
      drawRoach(700, 1262, 0, 1.0, true, 0);
      var hp3 = ss(seg(t, S.b7, S.b7 + 0.5));
      for (var k2 = 0; k2 < 10; k2++) {
        var kx2 = 300 + ((k2 * 97) % 480), ky2 = 950 + ((k2 * 61) % 260);
        var tw3 = 0.5 + 0.5 * Math.sin(t * 5 + k2 * 1.3);
        ctx.fillStyle = 'rgba(242,194,48,' + (hp3 * tw3).toFixed(3) + ')';
        ctx.fillRect(kx2 - 3, ky2 - 3 - tw3 * 6, 6, 6 + tw3 * 12);
        ctx.fillRect(kx2 - 3 - tw3 * 6, ky2 - 3, 6 + tw3 * 12, 6);
      }
      drawWoman(t, 'happy', 'thumb');
    }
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
