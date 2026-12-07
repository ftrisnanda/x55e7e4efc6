const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Every expert was once / a beginner." hand-written in DARK ink
  // with a light halo, wiped in, held to the end — over the clear wall band
  // at y 480–740 (the window is top-right ending y 440, the canvases start
  // y 760, so the title sits in the quiet cream band between them). The
  // subline sits at y 490 above the title — light film: dark ink over a
  // light halo (film 20 lesson).
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 96px "Cormorant Garamond"';
    const w1 = ctx.measureText('Every expert was once').width, w2 = ctx.measureText('a beginner.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 470, (w + 40) * eio(ep), 280); ctx.clip();
    ctx.shadowColor = rgba('#f6ead6', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#2b2520'; ctx.fillText('Every expert was once', 540, 580); ctx.fillText('Every expert was once', 540, 580);
    ctx.fillText('a beginner.', 540, 685); ctx.fillText('a beginner.', 540, 685);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#f6ead6', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#5a4a38', .95);
      ctx.fillText('PICK UP THE BRUSH', 540, 490);
      ctx.restore();
    }
  }
  drawSubs(t);
}
window.render = render;
let _readyResolve; const _ready = new Promise(r => { _readyResolve = r; });
(async () => {
  PAPER_IMG = new Image(); PAPER_IMG.src = 'paper.jpg'; await PAPER_IMG.decode();
  await Promise.all([
    '500 52px "Cormorant Garamond"', 'italic 500 46px "Cormorant Garamond"',
    'italic 500 96px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat',
  ].map(f => document.fonts.load(f, "AaEvery expert was once a beginner. PICK UP THE BRUSH BEGIN AGAIN a shaky first sketch once a sketch like yours your first page, not their thousandth begin again, proudly")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
