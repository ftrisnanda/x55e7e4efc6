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
    const w = Math.max(ctx.measureText("The last rep is").width, ctx.measureText("where growth lives.").width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = "rgba(28,30,34,0.95)"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#f2ede0";
    ctx.fillText("The last rep is", 540, 158); ctx.fillText("The last rep is", 540, 158);
    ctx.fillText("where growth lives.", 540, 248); ctx.fillText("where growth lives.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = "rgba(28,30,34,0.95)"; ctx.shadowBlur = 8;
      ctx.fillStyle = "#f2ede0";
      ctx.fillText("THE LAST REP IS WHERE GROWTH LIVES", 540, 72);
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
  ].map(f => document.fonts.load(f, "The first reps are easy, friend. Anyone can lift a weight that does not fight back. But somewhere near the end, your arms begin to shake and your mind starts negotiating. That shaking is not weakness. That is the exact border where growth begins. The last rep tears tiny fibers that rebuild themselves stronger while you sleep tonight. Quit one rep early and you keep the comfort, but you lose the change. So when everything in you begs to stop, breathe, brace, and pull once more. You do not need a new program. You need one honest rep beyond yesterday. The last rep is where growth lives. Earn it, friend. Finish the set today. arms shaking growth begins here breathe, brace, pull finish the set ONE MORE REP THE LAST REP IS WHERE GROWTH LIVES")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
