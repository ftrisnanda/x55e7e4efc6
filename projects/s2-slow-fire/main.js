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
    const w = Math.max(ctx.measureText('Slow fire makes').width, ctx.measureText('the best bread.').width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(248,241,222,0.95)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#3a2e22';
    ctx.fillText('Slow fire makes', 540, 158); ctx.fillText('Slow fire makes', 540, 158);
    ctx.fillText('the best bread.', 540, 248); ctx.fillText('the best bread.', 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(248,241,222,0.95)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#6b5636';
      ctx.fillText('SLOW FIRE MAKES THE BEST BREAD', 540, 72);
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
  ].map(f => document.fonts.load(f, 'Aa You want your life to rise faster, and the waiting is driving you crazy again today. But watch the baker. She never forces the dough with a hotter, faster fire. Slow fire gives the crust its color and the crumb its tender, lasting, honest soul. Your growth works the same way, friend. Heat applied too fast only burns outside. Trust the quiet hours. Something in you is rising even when nothing looks different. Do not rush the season that is shaping you. Patience is part of the recipe. One morning you will open the door and find your life golden, warm, and complete. Slow fire makes the best bread. Wait well. never force the dough slow fire, deep color rising, even unseen patience is the recipe PATIENCE IS THE RECIPE SLOW FIRE MAKES THE BEST BREAD')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
