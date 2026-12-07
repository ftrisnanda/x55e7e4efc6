const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Keep going." hand-written, wiped in, held to the end
  const ep = seg(t, 52, 54);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 118px "Cormorant Garamond"';
    const w = ctx.measureText('Keep going.').width;
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 380, (w + 40) * eio(ep), 180); ctx.clip();
    ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 14;
    ctx.fillStyle = INK; ctx.fillText('Keep going.', 540, 470); ctx.fillText('Keep going.', 540, 470);
    ctx.restore();
    const sf = ss(seg(t, 54, 55.5));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .7);
      ctx.fillText('A  W A T E R C O L O R  N O T E', 540, 560);
      ctx.restore();
    }
  }
  drawSubs(t);
}
window.render = render;
// GitHub shard runner: renderAt must be callable before init finishes, and
// each call must wait for paper/fonts/build — Playwright evaluate awaits the
// returned promise, so no frame renders half-initialised.
const readyP = (async () => {
  PAPER_IMG = new Image(); PAPER_IMG.src = 'paper.jpg'; await PAPER_IMG.decode();
  await Promise.all([
    '500 52px "Cormorant Garamond"', 'italic 500 46px "Cormorant Garamond"',
    'italic 500 118px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"',
  ].map(f => document.fonts.load(f, 'AaKeep going.')));
  build();
  window.READY = true;
})();
window.renderAt = async t => { await readyP; render(t); };
window.DURATION = 60;
