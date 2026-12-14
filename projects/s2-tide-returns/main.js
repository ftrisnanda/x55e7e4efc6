const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "The tide always comes back."
  // of the charcoal wall, clear of window (left) and picture (right).
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 88px "Cormorant Garamond"';
    const w1 = ctx.measureText("The tide always").width, w2 = ctx.measureText("comes back.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(247,234,211,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#23424a'; ctx.fillText("The tide always", 540, 158); ctx.fillText("The tide always", 540, 158);
    ctx.fillText("comes back.", 540, 248); ctx.fillText("comes back.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(247,234,211,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#23424a';
      ctx.fillText("TRUST THE WATER", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa The water went out early this morning, and it took your confidence away with it. Some days everything you have built feels stranded on the mud, waiting, exposed, and useless. But low tide is not the end of the sea. It is only the sea breathing. The old fishermen mend their nets in the quiet, because they know something you forget. What leaves on a schedule also returns on a schedule. It always has. It always will. Your season of empty nets is not a verdict on you. It is only timing. So mend what you can today, and trust the returning water to find you again. The tide always comes back. stranded is not finished mend in the quiet empty nets not a verdict trust the water TRUST THE WATER")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
