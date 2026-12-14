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
    const w = Math.max(ctx.measureText('The garden you tend').width, ctx.measureText('in winter blooms.').width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(253,243,216,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#4a3826';
    ctx.fillText('The garden you tend', 540, 158); ctx.fillText('The garden you tend', 540, 158);
    ctx.fillText('in winter blooms.', 540, 248); ctx.fillText('in winter blooms.', 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(253,243,216,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#8a5a2e';
      ctx.fillText('TEND IT IN WINTER. WATCH IT BLOOM', 540, 72);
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
  ].map(f => document.fonts.load(f, 'Aa You are out in the cold again, pruning branches that look completely lifeless to everyone else. But you know something they do not. A quiet garden is not a dead garden, friend. Roots are drinking deep below the frost, and every careful cut is a promise you keep. Nobody applauds the gardener in winter. The applause comes later, wearing a thousand green leaves. So tend what looks forgotten. Water it. Guard it. Believe in it before it blooms. Your unseen season is not wasted time. It is where spring is quietly being prepared. Keep your hands faithful in the cold, and trust what is growing under the snow. Tend it in winter. Watch it bloom. a quiet garden is not dead every cut is a promise believe before it blooms spring is being prepared TEND IT IN WINTER TEND IT IN WINTER. WATCH IT BLOOM')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
