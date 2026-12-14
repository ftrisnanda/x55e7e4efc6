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
    const w = Math.max(ctx.measureText("Small cracks let").width, ctx.measureText("the light in.").width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = "rgba(20,18,28,0.95)"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#f2ead8";
    ctx.fillText("Small cracks let", 540, 158); ctx.fillText("Small cracks let", 540, 158);
    ctx.fillText("the light in.", 540, 248); ctx.fillText("the light in.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = "rgba(20,18,28,0.95)"; ctx.shadowBlur = 8;
      ctx.fillStyle = "#f2ead8";
      ctx.fillText("SMALL CRACKS LET THE LIGHT IN", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa You keep hiding the cracks, as if they were the end of your whole story. But look at the chapel window. The light does not avoid the broken places. It pours through them, and the whole quiet room turns to color and gold. Your hardest seasons left openings where compassion can finally enter and soften you. So stop sealing every wound with shame, friend. Let the morning light in, slowly. The people who love you most will find you by that gentle light. A flawless wall keeps everything out, including the sunrise itself, every single day. Small cracks let the light in. That is not damage, friend. That is design. the light finds the cracks color and gold not damage that is design SMALL CRACKS LET THE LIGHT IN")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
