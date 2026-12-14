const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Roots grow / in the dark." DARK ink over light halo — it sits
  // in the dawn sky band, left of the sun (sun x 856), above the sprout tip.
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 88px "Cormorant Garamond"';
    const w1 = ctx.measureText('Roots grow').width, w2 = ctx.measureText('in the dark.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(370 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(247,236,210,0.95)'; ctx.shadowBlur = 14;
    ctx.fillStyle = '#3a2a16'; ctx.fillText('Roots grow', 370, 150); ctx.fillText('Roots grow', 370, 150);
    ctx.fillText('in the dark.', 370, 250); ctx.fillText('in the dark.', 370, 250);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(247,236,210,0.9)'; ctx.shadowBlur = 8;
      ctx.fillStyle = 'rgba(90,64,32,0.95)';
      ctx.fillText('TRUST THE SEASON', 370, 72);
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
    'italic 500 88px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat', '700 46px Caveat', '700 26px Caveat',
    '400 20px "IBM Plex Mono"', '500 34px "Cormorant Garamond"',
  ].map(f => document.fonts.load(f, "AaRoots grow in the dark. TRUST THE SEASON ROOT WORK COUNTS. nobody claps for this part the seed does not panic then the ground cracks never overnight N")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
