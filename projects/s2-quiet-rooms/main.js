const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Quiet rooms. Loud dreams."
  // of the charcoal wall, clear of window (left) and picture (right).
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 88px "Cormorant Garamond"';
    const w1 = ctx.measureText("Quiet rooms.").width, w2 = ctx.measureText("Loud dreams.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(28,18,10,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#f2ead8'; ctx.fillText("Quiet rooms.", 540, 158); ctx.fillText("Quiet rooms.", 540, 158);
    ctx.fillText("Loud dreams.", 540, 248); ctx.fillText("Loud dreams.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(28,18,10,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#f2ead8';
      ctx.fillText("BUILT IN THE QUIET", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa Nobody claps for the dreams you keep building quietly in small rooms long after midnight. No audience, no spotlight, just you, some cardboard, a lamp, and a stubborn little hope. But every loud future you admire started somewhere quiet, cramped, ordinary, and completely unglamorous too. Great things are rarely born on big stages. They are born on cold garage floors. The world does not need to see it yet for it to be completely real. Keep painting the stars nobody else can see. Keep building what only you believe in. One day that quiet little room will open, and the loud dream will walk out. Quiet rooms. Loud dreams. no spotlight needed born on garage floors stars only she can see the loud dream BUILT IN THE QUIET")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
