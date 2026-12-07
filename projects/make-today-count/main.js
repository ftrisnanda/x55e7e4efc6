const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Make today / count." hand-written, wiped in, held to the
  // end — over the window sky, so the ink reads clean over the plain sky
  // gradient. The sun at t=54 sits low-right (x ~790, y ~470), clear of the
  // centred title. Subline sits at y 560 in the sky's lower band, clear of
  // the sun and the window's horizontal bar (y 400) — film 12 lesson: keep
  // labels out of objects' way.
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 104px "Cormorant Garamond"';
    const w1 = ctx.measureText('Make today').width, w2 = ctx.measureText('count.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 220, (w + 40) * eio(ep), 300); ctx.clip();
    ctx.shadowColor = rgba(PAPER, .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#22303c'; ctx.fillText('Make today', 540, 300); ctx.fillText('Make today', 540, 300);
    ctx.fillText('count.', 540, 420); ctx.fillText('count.', 540, 420);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"'; ctx.fillStyle = rgba('#31444f', .9);
      ctx.fillText('THE SAND WILL NOT WAIT', 540, 560);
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
    '400 22px "IBM Plex Mono"', '500 44px Caveat',
  ].map(f => document.fonts.load(f, "AaMake today count. THE SAND WILL NOT WAIT MORNING → DUSK the sand is already falling grain by grain one thing, not ten tonight: proud, or wishing the one thing")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
