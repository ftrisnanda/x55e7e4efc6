const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Your pace is not their pace."
  // of the charcoal wall, clear of window (left) and picture (right).
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 88px "Cormorant Garamond"';
    const w1 = ctx.measureText("Your pace is").width, w2 = ctx.measureText("not their pace.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(253,238,211,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#4a2c1a'; ctx.fillText("Your pace is", 540, 158); ctx.fillText("Your pace is", 540, 158);
    ctx.fillText("not their pace.", 540, 248); ctx.fillText("not their pace.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(253,238,211,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#4a2c1a';
      ctx.fillText("RUN YOUR OWN RACE", 540, 72);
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
    '400 20px "IBM Plex Mono"', '500 34px "Cormorant Garamond"', '500 30px Caveat',
  ].map(f => document.fonts.load(f, "Aa That runner beside you is not your rival. They are running a completely different race today. You keep checking their pace, their progress, their finish line, and forgetting your own road entirely. But your road had different weather, different weight, and a very different starting point than theirs. Comparing your chapter three to their chapter twenty will only steal your steady, honest rhythm. Slow is not the same as stuck, and fast is not the same as free. What matters is that your feet keep moving in the direction your heart chose. So breathe, settle into your stride, and let your own pace carry you home. Your pace is not their pace. their lane their race steady beats frantic your rhythm is enough finish your own race RUN YOUR OWN RACE")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
