const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Keep your / promises to yourself." hand-written in DARK ink
  // over the pale cream wall. The window occupies the top-right, so the
  // title is centred at x 400 (clear of the window at x 640 and the mirror
  // top at y 480). Wiped in, held to the end.
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 88px "Cormorant Garamond"';
    const w1 = ctx.measureText('Keep your').width, w2 = ctx.measureText('promises to yourself.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(400 - w / 2 - 20, 200, (w + 40) * eio(ep), 280); ctx.clip();
    ctx.shadowColor = rgba('#f7ead3', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#2b2520'; ctx.fillText('Keep your', 400, 260); ctx.fillText('Keep your', 400, 260);
    ctx.fillText('promises to yourself.', 400, 365); ctx.fillText('promises to yourself.', 400, 365);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#3d3129', .95);
      ctx.fillText('YOUR WORD TO YOURSELF', 400, 140);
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
  ].map(f => document.fonts.load(f, "AaKeep your promises to yourself. YOUR WORD TO YOURSELF KEPT, NOT BROKEN the easiest person to lie to is yourself your reflection is waiting one kept promise at a time the light returns N")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
