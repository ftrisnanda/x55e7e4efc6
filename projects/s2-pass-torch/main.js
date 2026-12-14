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
    const w = Math.max(ctx.measureText('Pass the torch.').width, ctx.measureText('Pass it on.').width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(20,12,8,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#fdf3e0';
    ctx.fillText('Pass the torch.', 540, 158); ctx.fillText('Pass the torch.', 540, 158);
    ctx.fillText('Pass it on.', 540, 248); ctx.fillText('Pass it on.', 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(20,12,8,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#e8c98a';
      ctx.fillText('PASS THE TORCH. PASS IT ON', 540, 72);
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
  ].map(f => document.fonts.load(f, 'Aa You are running under the stadium lights tonight, and the finish line is not yours alone. Look beside you, friend. Someone younger is reaching back, trusting you completely with the flame. Everything you have built was handed to you by people who believed in you first. Now it is your turn to pass it on, stronger than you received it. Do not hoard your light. A torch only matters when it keeps moving forward. Teach somebody today. Encourage somebody today. Open a door you once wished was open for you. Run your leg with all your heart, then place the flame in waiting hands tonight. Pass the torch, friend. Pass it on. not yours alone stronger than you received it do not hoard your light open a door for someone PASS IT ON PASS THE TORCH. PASS IT ON')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
