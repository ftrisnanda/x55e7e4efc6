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
    const w = Math.max(ctx.measureText("Mastery is just").width, ctx.measureText("showing up again.").width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = "rgba(244,232,212,0.95)"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#38281a";
    ctx.fillText("Mastery is just", 540, 158); ctx.fillText("Mastery is just", 540, 158);
    ctx.fillText("showing up again.", 540, 248); ctx.fillText("showing up again.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = "rgba(244,232,212,0.95)"; ctx.shadowBlur = 8;
      ctx.fillStyle = "#38281a";
      ctx.fillText("MASTERY IS JUST SHOWING UP AGAIN", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa Nobody is born with steady hands, my friend. Not the potter, not you, not anyone. The wet clay wobbles, collapses, and teaches you exactly where your pressure lies. So you center it again. And again. And again, for a thousand quiet, ordinary mornings. Mastery is not a secret talent hiding somewhere deep inside other, luckier people. It is the quiet, stubborn decision to return to the wheel again tomorrow. Each imperfect bowl on the shelf carries proof you refused to quit too early. One day your hands will simply know what your mind once begged for daily. Mastery is just showing up again. Sit down, friend. Begin once more today. center it again a thousand mornings return to the wheel proof you did not quit MASTERY IS JUST SHOWING UP AGAIN")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
