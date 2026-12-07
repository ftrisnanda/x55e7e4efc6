const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "You are stronger / than you think." hand-written in PALE ink,
  // wiped in, held to the end — over the clearing sky, so the pale ink reads
  // clean over the plain sky gradient. The lighthouse at t=54 sits far right
  // (x ~930, y ~600), clear of the centred title. Subline sits at y 560 in
  // the sky's lower band — film 12 lesson: keep labels out of objects' way.
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 104px "Cormorant Garamond"';
    const w1 = ctx.measureText('You are stronger').width, w2 = ctx.measureText('than you think.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 220, (w + 40) * eio(ep), 300); ctx.clip();
    ctx.shadowColor = rgba('#0b1220', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#eef2f6'; ctx.fillText('You are stronger', 540, 300); ctx.fillText('You are stronger', 540, 300);
    ctx.fillText('than you think.', 540, 420); ctx.fillText('than you think.', 540, 420);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      // the sky has cleared to pale gold by now, so the subline is DARK ink
      // with a light halo — pale mono would wash out here
      ctx.shadowColor = rgba('#f2e6c8', .8); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#31444f', .95);
      ctx.fillText('HOLD FAST', 540, 560);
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
  ].map(f => document.fonts.load(f, "AaYou are stronger than you think. HOLD FAST STILL HERE the storm is not proof you are weak an anchor holds because it is heavy you have survived every hard day they are water. you are iron. the waves will pass")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
