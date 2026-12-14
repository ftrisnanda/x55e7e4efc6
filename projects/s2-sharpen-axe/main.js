const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Sharpen the axe before you swing."
  // of the charcoal wall, clear of window (left) and picture (right).
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 80px "Cormorant Garamond"';
    const w1 = ctx.measureText("Sharpen the axe").width, w2 = ctx.measureText("before you swing.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(20,16,12,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#f2ead8'; ctx.fillText("Sharpen the axe", 540, 158); ctx.fillText("Sharpen the axe", 540, 158);
    ctx.fillText("before you swing.", 540, 248); ctx.fillText("before you swing.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(20,16,12,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#f2ead8';
      ctx.fillText("SHARPENING IS WORKING", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa You have been swinging a dull, tired axe at the same stubborn tree all year long. Every single swing costs you more strength, and the tree barely notices that you are there. The old woodcutters knew a secret: sharpening is not quitting. Sharpening is simply working smarter, friend. One quiet, patient hour at the stone saves you a whole day of bruised hands. Rest, learn, plan, heal. That is not delay. That is you honing your own edge. A sharp, ready blade does in one clean stroke what force alone could never do. So stop swinging for a moment, and let the bright sparks teach you patience today. Sharpen the axe before you swing. dull axe bruised hands sharpening is not quitting hone your edge one clean stroke SHARPENING IS WORKING")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
