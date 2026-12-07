const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "The quiet ones / build the loudest futures." hand-written in
  // PALE ink over a dark halo (dark film — film 18). The window occupies the
  // top-right and the clock the top-left, so the title is centred at x 480
  // in the clear band y 560–780: above the bench structure (roof apex y 928)
  // and clear of the figure's head (x 895–975). Wiped in, held to the end.
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 84px "Cormorant Garamond"';
    const w1 = ctx.measureText('The quiet ones').width, w2 = ctx.measureText('build the loudest futures.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(480 - w / 2 - 20, 560, (w + 40) * eio(ep), 220); ctx.clip();
    ctx.shadowColor = rgba('#0a0c14', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#f2ead8'; ctx.fillText('The quiet ones', 480, 620); ctx.fillText('The quiet ones', 480, 620);
    ctx.fillText('build the loudest futures.', 480, 725); ctx.fillText('build the loudest futures.', 480, 725);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#0a0c14', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#e8dcc2', .95);
      ctx.fillText('NO ANNOUNCEMENT NEEDED', 460, 520);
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
    'italic 500 88px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat', '700 46px Caveat', '700 26px Caveat',
    '400 20px "IBM Plex Mono"', '500 34px "Cormorant Garamond"',
  ].map(f => document.fonts.load(f, "AaThe quiet ones build the loudest futures. NO ANNOUNCEMENT NEEDED NOISE FADES. WORK REMAINS. the quiet ones are not doing nothing one more board, one more nail nobody applauds at midnight the work speaks for itself N")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
