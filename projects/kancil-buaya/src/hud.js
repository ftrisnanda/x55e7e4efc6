// 2D overlay: chapter banners, speech bubbles (typewriter), counting badges, action words, end card.
// Indonesian only; no narration subtitles here — word-by-word captions are burned at mix time.
import { BUB, CHAPTERS, CREDITS, DUR } from './story.js';
import { clamp, seg, back, ss, eo, lerp, TAU, mulberry } from './lib.js';

const INK = '#3a2a24';
export const CPS = 30;

export function drawChapter(x, t) {
  for (const [t0, t1, a, b] of CHAPTERS) {
    if (t < t0 || t > t1 + .6) continue;
    const kin = seg(t, t0, t0 + .7), kout = seg(t, t1, t1 + .5);
    const drop = (1 - back(kin, 1.4)) * -320 - ss(kout) * 420, sw = Math.sin((t - t0) * 3.2) * .03 * (1 - kin * .6) * (1 - kout);
    x.save(); x.translate(960, 150 + drop); x.rotate(sw);
    x.strokeStyle = '#6b5a4a'; x.lineWidth = 3; x.beginPath(); x.moveTo(-300, -40); x.lineTo(-300, -400); x.moveTo(300, -40); x.lineTo(300, -400); x.stroke();
    x.font = '84px "Lilita One"'; const w = Math.max(640, x.measureText(b).width + 160);
    x.fillStyle = 'rgba(40,25,15,.25)'; x.beginPath(); x.roundRect(-w / 2 + 10, -40 + 14, w, 190, 20); x.fill();
    x.fillStyle = '#fffaf0'; x.beginPath(); x.roundRect(-w / 2 - 10, -52, w + 20, 214, 26); x.fill();
    x.fillStyle = '#f4e6c8'; x.beginPath(); x.roundRect(-w / 2, -40, w, 190, 20); x.fill(); x.lineWidth = 6; x.strokeStyle = INK; x.stroke();
    x.fillStyle = '#d8423a'; x.beginPath(); x.moveTo(-170, -70); x.lineTo(170, -70); x.lineTo(150, -32); x.lineTo(170, 6); x.lineTo(-170, 6); x.lineTo(-150, -32); x.closePath(); x.fill(); x.stroke();
    x.textAlign = 'center'; x.textBaseline = 'middle';
    x.font = '38px "Lilita One"'; x.fillStyle = '#fff4d6'; x.fillText(a, 0, -30);
    x.font = '84px "Lilita One"'; x.lineWidth = 12; x.strokeStyle = INK; x.lineJoin = 'round'; x.strokeText(b, 0, 58); x.fillStyle = '#ffcf3f'; x.fillText(b, 0, 58);
    x.restore();
  }
}

export function drawBubbles(x, t, anchors) {
  for (const [who, t0, t1, text] of BUB) {
    if (t < t0 - .05 || t > t1 + .25) continue;
    const an = anchors[who]; if (!an) continue;
    const kin = back(seg(t, t0, t0 + .22), 2.2), kout = 1 - ss(seg(t, t1, t1 + .2)), k = kin * kout;
    if (k <= 0) continue;
    const n = Math.floor(clamp((t - t0 - .12) * CPS, 0, text.length));
    x.save(); x.font = '600 46px Fredoka';
    const tw = Math.max(x.measureText(text).width, 260), bw = tw + 90, bh = 110;
    let bx = clamp(an[0] - bw * .35, 40, 1880 - bw), by = clamp(an[1] - bh - 70, 30, 700);
    const tx = clamp(an[0], bx + 50, bx + bw - 50);
    x.translate(tx, by + bh); x.scale(k, k); x.translate(-tx, -(by + bh));
    x.globalAlpha = clamp(kout * 1.5);
    x.fillStyle = 'rgba(40,25,15,.22)'; x.beginPath(); x.roundRect(bx + 8, by + 12, bw, bh, 44); x.fill();
    x.beginPath(); x.roundRect(bx, by, bw, bh, 44);
    x.moveTo(tx - 26, by + bh - 2); x.lineTo(lerp(tx, an[0], .7), Math.min(an[1] - 16, by + bh + 58)); x.lineTo(tx + 20, by + bh - 2);
    x.fillStyle = '#fffdf8'; x.fill(); x.lineWidth = 6; x.strokeStyle = INK; x.lineJoin = 'round';
    x.beginPath(); x.roundRect(bx, by, bw, bh, 44); x.stroke();
    x.beginPath(); x.moveTo(tx - 26, by + bh); x.lineTo(lerp(tx, an[0], .7), Math.min(an[1] - 16, by + bh + 58)); x.lineTo(tx + 20, by + bh); x.stroke();
    x.fillStyle = '#fffdf8'; x.fillRect(tx - 22, by + bh - 8, 40, 9);
    x.fillStyle = '#241814'; x.textAlign = 'left'; x.textBaseline = 'alphabetic';
    x.fillText(text.slice(0, n), bx + 45, by + 68);
    x.restore();
  }
}
export function blipTimes() {
  const ev = [];
  for (const [who, t0, t1, text] of BUB) for (let i = 0; i < text.length; i++) { const ch = text[i]; if (/[A-Za-z!?']/.test(ch) && i % 2 === 0) ev.push({ t: t0 + .12 + i / CPS, type: 'blip', who }); }
  return ev;
}

// Counting badges: big gold numbers that pop above the hopping hero
export function drawNumbers(x, t, list) {
  for (const { t0, text, p } of list) {
    if (t < t0 || t > t0 + 1.3 || !p) continue;
    const k = back(seg(t, t0, t0 + .18), 2.5), fo = 1 - seg(t, t0 + .95, t0 + 1.3);
    x.save(); x.translate(p[0], p[1] - 60 - seg(t, t0, t0 + 1.3) * 60); x.rotate(-.08); x.scale(k, k); x.globalAlpha = fo;
    const R = mulberry(Math.round(t0 * 10));
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + R() * .3, r0 = 80, r1 = 130 + R() * 50 * eo(seg(t, t0, t0 + .4)); x.strokeStyle = i % 2 ? '#ffe35a' : '#ffffff'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * .6); x.lineTo(Math.cos(a) * r1, Math.sin(a) * r1 * .6); x.stroke(); }
    x.font = '120px "Lilita One"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    x.lineWidth = 26; x.strokeStyle = '#fffaf0'; x.strokeText(text, 0, 0);
    x.lineWidth = 10; x.strokeStyle = INK; x.strokeText(text, 0, 0);
    const g = x.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, '#fff35a'); g.addColorStop(1, '#ff9a2e'); x.fillStyle = g; x.fillText(text, 0, 0);
    x.restore();
  }
}

// Action words: "Krek!" etc.
export function drawAction(x, t, list) {
  for (const { t0, text, p, col } of list) {
    if (t < t0 || t > t0 + 1.2 || !p) continue;
    const k = back(seg(t, t0, t0 + .18), 2.5), fo = 1 - seg(t, t0 + .85, t0 + 1.2);
    x.save(); x.translate(p[0], p[1] - 40 - seg(t, t0, t0 + 1.2) * 50); x.rotate(-.12); x.scale(k, k); x.globalAlpha = fo;
    const R = mulberry(Math.round(t0 * 10));
    for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + R() * .3, r0 = 90, r1 = 150 + R() * 60 * eo(seg(t, t0, t0 + .4)); x.strokeStyle = i % 2 ? '#ffe35a' : '#ffffff'; x.lineWidth = 8; x.lineCap = 'round'; x.beginPath(); x.moveTo(Math.cos(a) * r0, Math.sin(a) * r0 * .6); x.lineTo(Math.cos(a) * r1, Math.sin(a) * r1 * .6); x.stroke(); }
    x.font = 'italic 110px "Lilita One"'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
    x.lineWidth = 28; x.strokeStyle = '#fffaf0'; x.strokeText(text, 0, 0);
    x.lineWidth = 11; x.strokeStyle = INK; x.strokeText(text, 0, 0);
    const g = x.createLinearGradient(0, -50, 0, 50); g.addColorStop(0, col[0]); g.addColorStop(1, col[1]); x.fillStyle = g; x.fillText(text, 0, 0);
    x.restore();
  }
}
export function drawBang(x, t, t0, p) {
  if (!p || t < t0 || t > t0 + 1.1) return;
  const k = back(seg(t, t0, t0 + .15), 3), fo = 1 - seg(t, t0 + .9, t0 + 1.1);
  x.save(); x.translate(p[0] + 10, p[1] - 30); x.scale(k, k); x.globalAlpha = fo;
  x.font = '130px "Lilita One"'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
  x.lineWidth = 26; x.strokeStyle = '#fffaf0'; x.strokeText('!', 0, 0); x.lineWidth = 10; x.strokeStyle = INK; x.strokeText('!', 0, 0); x.fillStyle = '#ff4b3a'; x.fillText('!', 0, 0);
  x.restore();
}

export function drawEnd(x, t) {
  const T0 = 57.0;
  if (t < T0) return;
  const k = seg(t, T0, T0 + .8), k2 = back(seg(t, T0 + 1.2, T0 + 1.6), 2.4), k3 = seg(t, T0 + 2.0, T0 + 2.8), fo = 1 - seg(t, DUR - 1.0, DUR - .1);
  x.save(); x.globalAlpha = fo; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
  x.save(); x.globalAlpha *= k; x.translate(0, (1 - eo(k)) * 30);
  x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 24;
  x.font = '96px "Lilita One"'; x.lineWidth = 14; x.strokeStyle = INK; x.strokeText('Kancil dan Buaya', 960, 170); x.fillStyle = '#ffd24a'; x.fillText('Kancil dan Buaya', 960, 170);
  x.shadowBlur = 0;
  x.restore();
  if (k2 > 0) { x.save(); x.translate(960, 330); x.scale(k2, k2); x.rotate(-.04); x.font = 'italic 72px "IM Fell English"'; x.lineWidth = 8; x.strokeStyle = 'rgba(30,20,14,.7)'; x.strokeText('Tamat', 0, 0); x.fillStyle = '#fffaf0'; x.fillText('Tamat', 0, 0); x.restore(); }
  if (k3 > 0) {
    x.save(); x.globalAlpha = fo * k3;
    x.font = '600 40px Fredoka'; x.lineWidth = 7; x.strokeStyle = 'rgba(30,20,14,.75)';
    x.strokeText('Akal mengalahkan kekuatan.', 960, 440); x.fillStyle = '#fffaf0'; x.fillText('Akal mengalahkan kekuatan.', 960, 440);
    x.restore();
    x.globalAlpha = fo * k3; x.font = '22px Fredoka'; x.fillStyle = 'rgba(255,248,235,.92)'; x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 10;
    CREDITS.forEach((l, i) => { x.fillText(l, 960, 960 + i * 38); });
  }
  x.restore();
}
