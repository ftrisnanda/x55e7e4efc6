const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "The lighthouse / does not chase ships." PALE ink over dark
  // halo (dark film). Clear wall band y 560-760 between window sill (ends
  // y 588 left) and book top (y 774); title centred x 540.
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 84px "Cormorant Garamond"';
    const w1 = ctx.measureText('The lighthouse').width, w2 = ctx.measureText('does not chase ships.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(620 - w / 2 - 20, 150, (w + 40) * eio(ep), 205); ctx.clip();
    ctx.shadowColor = rgba('#0a0c14', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#f2ead8'; ctx.fillText('The lighthouse', 620, 207); ctx.fillText('The lighthouse', 620, 207);
    ctx.fillText('does not chase ships.', 620, 307); ctx.fillText('does not chase ships.', 620, 307);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#0a0c14', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#e8dcc2', .95);
      ctx.fillText('STAND STILL. SHINE.', 620, 120);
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
  ].map(f => document.fonts.load(f, "AaThe lighthouse does not chase ships. STAND STILL. SHINE. it never runs after ships the right ships change course your job: stay lit shine anyway N")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
