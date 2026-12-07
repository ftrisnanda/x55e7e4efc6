const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Success is a / habit." hand-written in DARK ink with a
  // light halo, wiped in, held to the end — over the clear cream wall band
  // at y 250–550 (the window is top-right at x 780–1020, the calendar
  // starts at y 700, so the title sits in the quiet wall band between
  // them, centred at x 520 to clear the window).
  // The subline sits at y 290 above the title — light film: dark ink over
  // a light halo (film 20/23 lesson).
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 96px "Cormorant Garamond"';
    const w1 = ctx.measureText('Success is a').width, w2 = ctx.measureText('habit.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(520 - w / 2 - 20, 330, (w + 40) * eio(ep), 280); ctx.clip();
    ctx.shadowColor = rgba('#f6ead2', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#2b2520'; ctx.fillText('Success is a', 520, 400); ctx.fillText('Success is a', 520, 400);
    ctx.fillText('habit.', 520, 505); ctx.fillText('habit.', 520, 505);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#f6ead2', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#6b5a44', .95);
      ctx.fillText("ONE DAY AT A TIME", 520, 290);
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
  ].map(f => document.fonts.load(f, "AaSuccess is a habit. ONE DAY AT A TIME DON'T BREAK THE CHAIN small enough to keep one day at a time don't break the chain the same small steps DECEMBER")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
