const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Don't compare your / chapter one." hand-written in DARK ink
  // with a light halo, wiped in, held to the end — over the clear cream
  // wall band at y 250–550 (the window is top-right at x 780–1020, the
  // books start at y 820, so the title sits in the quiet wall band between
  // them, centred at x 480 to clear the window).
  // The subline sits at y 290 above the title — light film: dark ink over
  // a light halo (film 20/23 lesson).
  const ep = seg(t, 52, 54.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 84px "Cormorant Garamond"';
    const w1 = ctx.measureText("Don't compare your").width, w2 = ctx.measureText('chapter one.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(480 - w / 2 - 20, 330, (w + 40) * eio(ep), 260); ctx.clip();
    ctx.shadowColor = rgba('#f6ecda', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#2b2520'; ctx.fillText("Don't compare your", 480, 395); ctx.fillText("Don't compare your", 480, 395);
    ctx.fillText('chapter one.', 480, 490); ctx.fillText('chapter one.', 480, 490);
    ctx.restore();
    const sf = ss(seg(t, 55, 56.5));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#f6ecda', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#6b5a44', .95);
      ctx.fillText('YOUR STORY, YOUR PACE', 480, 290);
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
    'italic 500 84px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat',
  ].map(f => document.fonts.load(f, "AaDon't compare your chapter one. YOUR STORY, YOUR PACE chapter one, not twenty one page at a time their last page was once a first write one page today")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
