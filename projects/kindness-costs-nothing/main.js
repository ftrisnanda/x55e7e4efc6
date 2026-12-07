const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Kindness costs / nothing." hand-written in DARK ink, wiped in,
  // held to the end — over the cream wall / evening window, so the dark ink
  // reads clean over the plain wall with a light halo. The window's centre
  // vertical bar sits at x ~812, clear of the centred title's middle; the
  // subline sits at y 700 in the clear wall band — film 12 lesson: keep
  // labels out of objects' way.
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 104px "Cormorant Garamond"';
    const w1 = ctx.measureText('Kindness costs').width, w2 = ctx.measureText('nothing.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 220, (w + 40) * eio(ep), 300); ctx.clip();
    ctx.shadowColor = rgba('#f4ead6', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#2b2520'; ctx.fillText('Kindness costs', 540, 300); ctx.fillText('Kindness costs', 540, 300);
    ctx.fillText('nothing.', 540, 420); ctx.fillText('nothing.', 540, 420);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#f4ead6', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#2b2520', .95);
      ctx.fillText('GIVE IT ANYWAY', 540, 700);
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
    'italic 500 104px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat',
  ].map(f => document.fonts.load(f, "AaKindness costs nothing. GIVE IT ANYWAY IT COSTS NOTHING a cup of tea costs almost nothing a kind word is free you only need to notice kindness always finds its way back for you")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
