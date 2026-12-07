const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Courage is / contagious." hand-written in PALE ink with a
  // dark halo, wiped in, held to the end — over the clear dark wall band at
  // y 250–550 (the window is top-right at x 780–1020, the candles start at
  // y ~930, so the title sits in the quiet dark band between them, centred
  // at x 480 to clear the window).
  // The subline sits at y 290 above the title — dark film: pale ink over
  // a dark halo (film 18/27 lesson).
  const ep = seg(t, 52.5, 55);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 96px "Cormorant Garamond"';
    const w1 = ctx.measureText('Courage is').width, w2 = ctx.measureText('contagious.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(480 - w / 2 - 20, 330, (w + 40) * eio(ep), 280); ctx.clip();
    ctx.shadowColor = rgba('#0a0c18', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#f2e9d8'; ctx.fillText('Courage is', 480, 400); ctx.fillText('Courage is', 480, 400);
    ctx.fillText('contagious.', 480, 505); ctx.fillText('contagious.', 480, 505);
    ctx.restore();
    const sf = ss(seg(t, 55.5, 57));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#0a0c18', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#c9b896', .95);
      ctx.fillText('BE THE FIRST LIGHT', 480, 290);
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
  ].map(f => document.fonts.load(f, "AaCourage is contagious. BE THE FIRST LIGHT LIGHT PASSES ON one flame lights another your step is permission one becomes two, two become four it started with you")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
