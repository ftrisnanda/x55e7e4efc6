const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Fall seven times. Stand eight." dark ink on the soft yellow wall
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 80px "Cormorant Garamond"';
    const w1 = ctx.measureText("Fall seven times.").width, w2 = ctx.measureText("Stand eight.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(253,243,216,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#4a3826'; ctx.fillText("Fall seven times.", 540, 158); ctx.fillText("Fall seven times.", 540, 158);
    ctx.fillText("Stand eight.", 540, 248); ctx.fillText("Stand eight.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(253,243,216,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#8a5a2e';
      ctx.fillText("FALL SEVEN. STAND EIGHT", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa You fell again today, and a quiet voice whispered that maybe you should stay down. But falling is not the opposite of progress, friend. Falling is how every master began. The old proverb says it plainly: fall seven times, stand up eight. That is the whole secret. Nobody counts how gracefully you rise. They only notice that you rise at all. Your knees may shake and your pride may sting. Rise anyway, friend, rise anyway. Every time you get back up, you are teaching your heart a brand new strength. So press your hands into the floor, breathe deep, and stand one more time. Fall seven times. Stand eight. falling is how masters began stand up eight rise anyway one more time FALL SEVEN. STAND EIGHT. 8")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
