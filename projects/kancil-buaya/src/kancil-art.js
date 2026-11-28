// Kancil & Buaya art: new paper-cut drawings for "Kancil dan Buaya".
// Same finish as the demo (dark-brown ink, crescent shading, wobbly shapes, finishCut).
import { mulberry, TAU, clamp, lerp } from './lib.js';
import { cv, finishCut, sh, blob, smoothClosed, smoothOpen, crescent, INK, rr } from './paper.js';
import { cut, PPM } from './art.js';

const LW = 9, LW2 = 5;

// ============ Kancil (mouse deer, side profile facing right) ============
export const KAN_W = 1000, KAN_H = 780;
const TAN = '#cf9450', TAN_S = '#a86f36', BELLY = '#f2e3c8', LEG = '#b57a3e', HOOF = '#4a3220';

function kanLeg(x, hx, ang, lift) {
  x.save(); x.translate(hx, 540); x.rotate(ang);
  rr(x, -15, -6, 30, 148 - lift, 14); sh(x, LEG, LW2 + 1);
  // hoof
  blob(x, 0, 150 - lift, 22, 12, .05, 3); sh(x, HOOF, LW2);
  x.restore();
}
function kanEar(x, ex, ey, ang) {
  x.save(); x.translate(ex, ey); x.rotate(ang);
  const ear = () => { x.beginPath(); x.moveTo(-26, 10); x.quadraticCurveTo(-34, -90, -6, -118); x.quadraticCurveTo(22, -96, 20, -6); x.quadraticCurveTo(8, 16, -26, 10); x.closePath(); };
  crescent(x, ear, TAN_S, 8, 8, TAN); ear(); sh(x, null, LW2 + 1);
  x.beginPath(); x.moveTo(-12, -8); x.quadraticCurveTo(-16, -70, -4, -92); x.quadraticCurveTo(8, -70, 8, -10); x.closePath(); x.fillStyle = '#f2b8a0'; x.fill();
  x.restore();
}
export function drawKancil(x, p = {}, flip = false) {
  const { walk = 0, stride = 0, eyes = 'open', mouth = 'smile', look = [0, 0], blink = 0, lean = 0, earWig = 0, tailWag = 0 } = p;
  x.clearRect(0, 0, KAN_W, KAN_H);
  const W = cv(KAN_W, KAN_H), a = W.getContext('2d');
  a.save();
  if (flip) { a.translate(KAN_W, 0); a.scale(-1, 1); }
  a.translate(500, 700); a.rotate(lean); a.translate(-500, -700);
  const s = Math.sin(walk) * stride, s2 = Math.sin(walk + Math.PI) * stride;
  const bob = Math.abs(Math.sin(walk)) * stride * 9;
  // tail (behind body, wags)
  a.save(); a.translate(296, 470); a.rotate(-.5 + Math.sin(tailWag) * .25);
  a.beginPath(); a.moveTo(0, 0); a.quadraticCurveTo(-52, -14, -66, -58); a.quadraticCurveTo(-30, -52, -8, -18); a.closePath(); sh(a, TAN_S, LW2 + 1);
  a.restore();
  // legs: back pair then front pair (diagonal gait)
  kanLeg(a, 392, s2 * .42, Math.max(0, -Math.sin(walk + Math.PI)) * stride * 22);
  kanLeg(a, 452, s2 * .42, Math.max(0, Math.sin(walk + Math.PI)) * stride * 22);
  kanLeg(a, 628, s * .42, Math.max(0, -Math.sin(walk)) * stride * 22);
  kanLeg(a, 688, s * .42, Math.max(0, Math.sin(walk)) * stride * 22);
  // body (arched back, wobbly)
  const body = () => { a.beginPath(); a.moveTo(330, 540); a.bezierCurveTo(320, 430, 400, 380, 520, 378); a.bezierCurveTo(640, 376, 720, 420, 726, 500); a.bezierCurveTo(730, 540, 700, 556, 640, 556); a.bezierCurveTo(520, 566, 400, 562, 330, 540); a.closePath(); };
  a.save(); a.translate(0, -bob);
  crescent(a, body, TAN_S, 26, 22, TAN); body(); sh(a, null, LW);
  // belly
  a.beginPath(); a.ellipse(520, 540, 180, 34, 0, 0, TAU); a.fillStyle = BELLY; a.fill();
  // throat stripes (kancil's signature white bands) on the neck
  a.strokeStyle = '#fffaf0'; a.lineWidth = 12; a.lineCap = 'round';
  a.beginPath(); a.moveTo(716, 452); a.quadraticCurveTo(742, 480, 730, 516); a.stroke();
  a.beginPath(); a.moveTo(742, 442); a.quadraticCurveTo(766, 472, 756, 508); a.stroke();
  a.restore();
  // neck + head (translated down 30 px so the neck reads short, like a real mouse-deer)
  a.save(); a.translate(0, -bob); a.translate(-6, 30);
  const neck = () => { a.beginPath(); a.moveTo(660, 520); a.bezierCurveTo(700, 430, 720, 380, 742, 330); a.lineTo(806, 348); a.bezierCurveTo(786, 410, 770, 470, 752, 530); a.closePath(); };
  crescent(a, neck, TAN_S, 18, 10, TAN); neck(); sh(a, null, LW);
  // head
  const head = () => { a.beginPath(); a.ellipse(800, 296, 78, 62, -.12, 0, TAU); };
  crescent(a, head, TAN_S, 16, 14, TAN); head(); sh(a, null, LW);
  // snout
  const snout = () => { a.beginPath(); a.moveTo(850, 268); a.quadraticCurveTo(906, 272, 918, 300); a.quadraticCurveTo(906, 326, 856, 330); a.quadraticCurveTo(836, 300, 850, 268); a.closePath(); };
  crescent(a, snout, TAN_S, 10, 6, TAN); snout(); sh(a, null, LW2 + 1);
  a.beginPath(); a.ellipse(908, 292, 10, 8, 0, 0, TAU); a.fillStyle = HOOF; a.fill();
  // ears (tall, upright)
  kanEar(a, 758, 246, -.12 + earWig);
  kanEar(a, 812, 236, .1 - earWig * .8);
  // eye (big, dark, with highlights)
  const ex = 806, ey = 282, big = eyes === 'wide' ? 1.15 : 1;
  if (eyes === 'happy') { a.beginPath(); a.moveTo(ex - 22, ey + 6); a.quadraticCurveTo(ex, ey - 30, ex + 22, ey + 6); a.lineWidth = 9; a.strokeStyle = INK; a.lineCap = 'round'; a.stroke(); }
  else if (eyes === 'closed' || blink > .85) { a.beginPath(); a.moveTo(ex - 20, ey + 2); a.quadraticCurveTo(ex, ey + 14, ex + 20, ey + 2); a.lineWidth = 8; a.strokeStyle = INK; a.lineCap = 'round'; a.stroke(); }
  else {
    const ry = 30 * big * (1 - blink * .9), rx = 17 * big;
    a.beginPath(); a.ellipse(ex + look[0] * 8, ey + look[1] * 9, rx, ry, 0, 0, TAU); a.fillStyle = INK; a.fill();
    if (ry > 14) {
      a.beginPath(); a.ellipse(ex + look[0] * 8 - 5, ey + look[1] * 9 - ry * .4, 6, 9, -.2, 0, TAU); a.fillStyle = '#fff'; a.fill();
      a.beginPath(); a.ellipse(ex + look[0] * 8 + 5, ey + look[1] * 9 + ry * .45, 3, 4, 0, 0, TAU); a.fill();
    }
  }
  // cheek blush + mouth
  a.beginPath(); a.ellipse(838, 322, 20, 11, 0, 0, TAU); a.fillStyle = 'rgba(255,120,120,.4)'; a.fill();
  const mx = 884, my = 322; a.lineCap = 'round'; a.strokeStyle = INK;
  if (mouth === 'smile') { a.beginPath(); a.moveTo(mx - 16, my - 2); a.quadraticCurveTo(mx, my + 12, mx + 16, my - 2); a.lineWidth = 6; a.stroke(); }
  else if (mouth === 'open' || mouth === 'grin') { a.beginPath(); a.moveTo(mx - 18, my - 4); a.quadraticCurveTo(mx, my + 22, mx + 18, my - 4); a.closePath(); sh(a, '#8a2a2a', 5); }
  else if (mouth === 'o') { a.beginPath(); a.ellipse(mx, my + 4, 8, 11, 0, 0, TAU); sh(a, '#8a2a2a', 5); }
  else if (mouth === 'worried') { a.beginPath(); a.moveTo(mx - 16, my + 6); a.quadraticCurveTo(mx, my - 4, mx + 16, my + 6); a.lineWidth = 6; a.stroke(); }
  else if (mouth === 'determined') { a.beginPath(); a.moveTo(mx - 16, my + 2); a.lineTo(mx + 16, my - 2); a.lineWidth = 6; a.stroke(); }
  a.restore();
  a.restore();
  x.drawImage(finishCut(W, 16, { grainA: .7 }), 0, 0);
}

// ============ Crocodile (side profile facing right; jaw 0=closed, 1=open) ============
export const CROC_W = 1500, CROC_H = 520;
const CROC = '#4a9e4f', CROC_S = '#357a3c', CROC_B = '#cfe8a8';
export function drawCroc(x, p = {}) {
  const { jaw = 0 } = p;
  const w = x.canvas.width, h = x.canvas.height; x.clearRect(0, 0, w, h);
  const W = cv(w, h), a = W.getContext('2d');
  // tail (left, tapering)
  const tail = () => { a.beginPath(); a.moveTo(120, 300); a.quadraticCurveTo(60, 280, 30, 300); a.quadraticCurveTo(70, 330, 130, 330); a.closePath(); };
  // body: long low back, belly lighter
  const body = () => {
    a.beginPath(); a.moveTo(110, 330);
    a.bezierCurveTo(200, 210, 420, 180, 700, 190);
    a.bezierCurveTo(950, 200, 1120, 210, 1230, 240);
    a.lineTo(1420, 268); a.lineTo(1420, 330);
    a.bezierCurveTo(1200, 380, 900, 400, 600, 392);
    a.bezierCurveTo(380, 386, 180, 372, 110, 330); a.closePath();
  };
  crescent(a, body, CROC_S, 0, -34, CROC); body(); sh(a, null, LW + 1);
  // belly
  a.save(); body(); a.clip();
  a.beginPath(); a.ellipse(700, 420, 620, 60, 0, 0, TAU); a.fillStyle = CROC_B; a.fill();
  a.restore(); body(); sh(a, null, LW + 1);
  // back scutes
  a.fillStyle = CROC_S;
  for (let i = 0; i < 9; i++) { const sx = 260 + i * 95; a.beginPath(); a.moveTo(sx, 208 - Math.sin(i * .8) * 8); a.lineTo(sx + 22, 176 - Math.sin(i * .8) * 8); a.lineTo(sx + 44, 208 - Math.sin(i * .8) * 8); a.closePath(); a.fill(); }
  // tail
  tail(); sh(a, CROC, LW2 + 1);
  // legs (stubby, with claws)
  for (const lx of [330, 560, 950, 1150]) {
    rr(a, lx - 26, 360, 52, 62, 16); sh(a, CROC_S, LW2 + 1);
    a.beginPath(); a.ellipse(lx, 424, 30, 12, 0, 0, TAU); sh(a, CROC_S, LW2);
    for (let c = -1; c <= 1; c++) { a.beginPath(); a.moveTo(lx + c * 16, 432); a.lineTo(lx + c * 16 + 6, 448); a.lineWidth = 5; a.strokeStyle = INK; a.stroke(); }
  }
  // snout: upper jaw (fixed when closed; drawn raised when jaw=1, hinged at x≈1050)
  const hingeX = 1060, hingeY = 300;
  a.save(); a.translate(hingeX, hingeY); a.rotate(-jaw * .38); a.translate(-hingeX, -hingeY);
  const snout = () => { a.beginPath(); a.moveTo(1060, 236); a.lineTo(1410, 262); a.lineTo(1424, 292); a.lineTo(1060, 306); a.closePath(); };
  crescent(a, snout, CROC_S, 0, -18, CROC); snout(); sh(a, null, LW);
  // upper teeth
  a.fillStyle = '#fffdf7';
  for (let i = 0; i < 7; i++) { const tx = 1120 + i * 42; a.beginPath(); a.moveTo(tx, 302); a.lineTo(tx + 12, 302); a.lineTo(tx + 6, 330); a.closePath(); a.fill(); }
  // nostrils
  a.beginPath(); a.ellipse(1380, 272, 10, 7, 0, 0, TAU); a.fillStyle = HOOF; a.fill();
  a.restore();
  // mouth interior (visible when jaw opens) + lower jaw
  if (jaw > 0.05) {
    a.beginPath(); a.moveTo(1060, 306); a.lineTo(1420, 296); a.lineTo(1400, 336); a.lineTo(1060, 336); a.closePath(); a.fillStyle = '#7a2323'; a.fill();
    a.fillStyle = '#fffdf7';
    for (let i = 0; i < 6; i++) { const tx = 1140 + i * 44; a.beginPath(); a.moveTo(tx, 332); a.lineTo(tx + 12, 332); a.lineTo(tx + 6, 312); a.closePath(); a.fill(); }
  }
  const lower = () => { a.beginPath(); a.moveTo(1050, 330); a.lineTo(1420, 322); a.lineTo(1412, 352); a.lineTo(1060, 356); a.closePath(); };
  crescent(a, lower, CROC_S, 0, -12, CROC); lower(); sh(a, null, LW2 + 1);
  // eye bump + eye
  const eye = () => { a.beginPath(); a.ellipse(1100, 218, 52, 30, 0, 0, TAU); };
  crescent(a, eye, CROC_S, 0, -10, CROC); eye(); sh(a, null, LW2 + 1);
  a.beginPath(); a.ellipse(1100, 212, 16, 22, 0, 0, TAU); a.fillStyle = INK; a.fill();
  a.beginPath(); a.ellipse(1094, 204, 5, 7, 0, 0, TAU); a.fillStyle = '#fff'; a.fill();
  // heavy brow line
  a.beginPath(); a.moveTo(1040, 196); a.quadraticCurveTo(1100, 182, 1160, 198); a.lineWidth = 7; a.strokeStyle = INK; a.lineCap = 'round'; a.stroke();
  x.drawImage(finishCut(W, 14), 0, 0);
}
// Croc eyes peeking above the water (spread 1 river strip)
export function crocEyes(wm = .05) {
  return cut(wm, wm * .42, (x, W, H) => {
    for (const ex of [W * .3, W * .7]) {
      const bump = () => { x.beginPath(); x.ellipse(ex, H * .52, W * .16, H * .3, 0, 0, TAU); };
      crescent(x, bump, CROC_S, 0, -8, CROC); bump(); sh(x, null, LW2 + 1);
      x.beginPath(); x.ellipse(ex, H * .46, W * .06, H * .16, 0, 0, TAU); x.fillStyle = INK; x.fill();
      x.beginPath(); x.ellipse(ex - 3, H * .42, W * .02, H * .06, 0, 0, TAU); x.fillStyle = '#fff'; x.fill();
    }
    // snout tip between the eyes
    x.beginPath(); x.ellipse(W * .5, H * .72, W * .2, H * .2, 0, 0, TAU); sh(x, CROC, LW2 + 1);
    x.beginPath(); x.ellipse(W * .42, H * .66, W * .03, H * .05, 0, 0, TAU); x.ellipse(W * .58, H * .66, W * .03, H * .05, 0, 0, TAU); x.fillStyle = HOOF; x.fill();
  }, { ay: .85 });
}
// Cucumber vine with two cucumbers (far bank)
export function cucumberVine(wm = .09, hm = .07) {
  return cut(wm, hm, (x, W, H) => {
    // stem
    x.beginPath(); x.moveTo(W * .1, H); x.bezierCurveTo(W * .3, H * .6, W * .5, H * .7, W * .7, H * .35); x.bezierCurveTo(W * .8, H * .2, W * .85, H * .15, W * .95, H * .05);
    x.lineWidth = 14; x.strokeStyle = INK; x.lineCap = 'round'; x.stroke(); x.lineWidth = 8; x.strokeStyle = '#3f8f3a'; x.stroke();
    // leaves
    const leaf = (lx, ly, s, rot) => {
      x.save(); x.translate(lx, ly); x.rotate(rot); x.scale(s, s);
      const p = () => { x.beginPath(); x.moveTo(0, 0); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .5; x.lineTo(Math.cos(a) * 90, Math.sin(a) * 90 - 20); x.lineTo(Math.cos(a + .25) * 45, Math.sin(a + .25) * 45 - 10); } x.closePath(); };
      crescent(x, p, '#2f7a2e', 10, 10, '#4fae45'); p(); sh(x, null, LW2 + 1); x.restore();
    };
    leaf(W * .3, H * .55, .8, -.4); leaf(W * .62, H * .5, 1, .3); leaf(W * .85, H * .3, .7, .8);
    // cucumbers
    const cuc = (cx, cy, rot) => {
      x.save(); x.translate(cx, cy); x.rotate(rot);
      const p = () => { x.beginPath(); x.ellipse(0, 0, 110, 34, 0, 0, TAU); };
      crescent(x, p, '#2e7d32', 8, 8, '#4caf50'); p(); sh(x, null, LW2 + 1);
      x.strokeStyle = '#a5d6a7'; x.lineWidth = 5; for (const dy of [-12, 0, 12]) { x.beginPath(); x.moveTo(-95, dy); x.lineTo(95, dy); x.stroke(); }
      x.restore();
    };
    cuc(W * .42, H * .82, .12); cuc(W * .72, H * .72, -.35);
  });
}
