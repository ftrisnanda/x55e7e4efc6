const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Trust the compass inside you." dark ink on the night storm sky
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 80px "Cormorant Garamond"';
    const w1 = ctx.measureText("The compass").width, w2 = ctx.measureText("inside you.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(12,16,28,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#f2ead8'; ctx.fillText("The compass", 540, 158); ctx.fillText("The compass", 540, 158);
    ctx.fillText("inside you.", 540, 248); ctx.fillText("inside you.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(12,16,28,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#e8dcc2';
      ctx.fillText("TRUE NORTH", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa You feel lost tonight, and everyone else seems to know exactly where they are going. But look closer, friend. The compass inside you was never broken. It was only shaking. Fear makes the needle tremble. Noise makes it spin. Stillness lets it settle north again. You do not need the whole map tonight. You only need your next true direction. The stars have guided lost travelers home for thousands of years. They shine for you too. So breathe deep, get quiet, and ask your heart which way feels honest and kind. Then take one small, brave step that way. Your north will keep finding you. Trust the compass inside you. never broken, only shaking stillness settles it next true direction your north finds you TRUE NORTH N S E W NE SW NW SE")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
