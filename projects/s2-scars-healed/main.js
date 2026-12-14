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
    const w = Math.max(ctx.measureText('Your scars are proof').width, ctx.measureText('you healed.').width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(20,16,10,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#f3ead6';
    ctx.fillText('Your scars are proof', 540, 158); ctx.fillText('Your scars are proof', 540, 158);
    ctx.fillText('you healed.', 540, 248); ctx.fillText('you healed.', 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(20,16,10,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#e8c98a';
      ctx.fillText('YOUR SCARS ARE PROOF YOU HEALED', 540, 72);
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
  ].map(f => document.fonts.load(f, 'Aa You keep hiding the places where life once broke you, as if they shame you still. Look at this bowl. It shattered once, and someone refused to throw it away. They joined every crack with gold, until the damage became the most beautiful part of it. Your scars work the same way, friend. They are not proof that you are broken. They are proof that you healed, that you stayed, that you are still here. Stop apologizing for the story your skin and your heart now carry with them. What tried to end you became the golden line that makes you unmistakably, beautifully you. Your scars are proof you healed. Shine. refused to throw it away damage became beautiful proof you healed still here GOLD IN EVERY CRACK YOUR SCARS ARE PROOF YOU HEALED')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
