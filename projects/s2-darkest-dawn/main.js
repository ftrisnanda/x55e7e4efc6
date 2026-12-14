const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 80px "Cormorant Garamond"';
    const w = Math.max(ctx.measureText('The night is darkest').width, ctx.measureText('before dawn.').width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(5,7,15,0.95)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#f4ecd8';
    ctx.fillText('The night is darkest', 540, 158); ctx.fillText('The night is darkest', 540, 158);
    ctx.fillText('before dawn.', 540, 248); ctx.fillText('before dawn.', 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(5,7,15,0.95)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#f4ecd8';
      ctx.fillText('DARKEST BEFORE DAWN', 540, 72);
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
    'italic 500 80px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat', '700 46px Caveat', '700 26px Caveat',
    '400 20px "IBM Plex Mono"', '500 34px "Cormorant Garamond"', '500 30px Caveat',
    '600 54px Caveat', '500 40px Caveat',
  ].map(f => document.fonts.load(f, 'Aa Some nights feel endless, and you start to believe the dark is here to stay. But astronomers will tell you the truth: the darkest hour comes right before the dawn. The stars burn brightest when the sun is closest, hiding just below the horizon line. So if your night feels heavier than ever, it may mean your morning is near. Do not quit in the darkest hour. That is exactly when the light turns. Keep your eyes on the horizon, friend. Watch how the black softens into gold. Every dawn in history arrived the same way: quietly, after the longest, darkest night. Hold on. Your dawn is already on its way. the darkest hour still, keep watching light is already coming dawn keeps its promise DARKEST BEFORE DAWN')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
