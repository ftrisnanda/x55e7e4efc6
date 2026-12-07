const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Quiet consistency / wins." hand-written, wiped in, held to the end
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 104px "Cormorant Garamond"';
    const w1 = ctx.measureText('Rest is part').width, w2 = ctx.measureText('wins.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 420, (w + 40) * eio(ep), 340); ctx.clip();
    ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#f1e9da'; ctx.fillText('Rest is part', 540, 520); ctx.fillText('Rest is part', 540, 520);
    ctx.fillText('of the work.', 540, 640); ctx.fillText('of the work.', 540, 640);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba('#c8d2e0', .8);
      ctx.fillText('T O M O R R O W ,   Y O U   C O M E   B A C K   S H A R P E R', 540, 760);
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
    'italic 500 104px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"',
  ].map(f => document.fonts.load(f, 'AaRest is part of the work tomorrow sharper.')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
