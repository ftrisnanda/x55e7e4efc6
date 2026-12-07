const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Your only competition is / yesterday's you." hand-written, wiped in, held to the end
  const ep = seg(t, 52, 54.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 104px "Cormorant Garamond"';
    const w1 = ctx.measureText('Your only competition is').width, w2 = ctx.measureText("yesterday's you.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 330, (w + 40) * eio(ep), 300); ctx.clip();
    ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 14;
    ctx.fillStyle = INK; ctx.fillText('Your only competition is', 540, 430); ctx.fillText('Your only competition is', 540, 430);
    ctx.fillText("yesterday's you.", 540, 550); ctx.fillText("yesterday's you.", 540, 550);
    ctx.restore();
    const sf = ss(seg(t, 55, 56.5));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba(INK, .7);
      ctx.fillText('W A L K   P A S T   T H E M ,   G E N T L Y', 540, 660);
      ctx.restore();
    }
  }
  drawSubs(t);
}
window.render = render;
(async () => {
  PAPER_IMG = new Image(); PAPER_IMG.src = 'paper.jpg'; await PAPER_IMG.decode();
  await Promise.all([
    '500 52px "Cormorant Garamond"', 'italic 500 46px "Cormorant Garamond"',
    'italic 500 104px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"',
  ].map(f => document.fonts.load(f, 'AaYour only competition is yesterday.')));
  build();
  window.READY = true;
})();

// ---- GitHub shard adapter (adapter copy only; the film's main.js has no renderAt) ----
window.DURATION = 60;
let _initDone = null;
const _origRender = window.render;
window.renderAt = async function (t) {
  if (!_initDone) _initDone = (async () => { while (!window.READY) await new Promise(r => setTimeout(r, 50)); })();
  await _initDone;
  _origRender(t);
};
