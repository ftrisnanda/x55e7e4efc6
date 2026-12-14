const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "The weight you carry / is training you." PALE ink over dark
  // halo — it sits in the cold lavender dawn sky, top-left, clear of the sun.
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 76px "Cormorant Garamond"';
    const w1 = ctx.measureText('The weight you carry').width, w2 = ctx.measureText('is training you.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(430 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(20,16,42,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#f2ead8'; ctx.fillText('The weight you carry', 430, 158); ctx.fillText('The weight you carry', 430, 158);
    ctx.fillText('is training you.', 430, 248); ctx.fillText('is training you.', 430, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(20,16,42,0.9)'; ctx.shadowBlur = 8;
      ctx.fillStyle = 'rgba(232,220,194,0.95)';
      ctx.fillText('KEEP WALKING', 430, 72);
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
    'italic 500 76px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat', '700 46px Caveat', '700 26px Caveat',
    '400 20px "IBM Plex Mono"', '500 34px "Cormorant Garamond"', '500 30px Caveat',
  ].map(f => document.fonts.load(f, "AaThe weight you carry is training you. KEEP WALKING THE WEIGHT IS THE WORKOUT. not punishment — training stronger than you know the climb builds the climber strength you get to keep That heavy backpack on your shoulders right now? It is not punishment. Every hard season warm-up hill step by step N")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
