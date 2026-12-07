const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "The mountain you / climb is you." hand-written in DARK ink
  // over the pale peach sky band above the summit (y 150–420), wiped in,
  // held to the end. The sun sits at (880, ~300), clear of the title
  // (centred at x 500, right edge ~780). The subline sits at y 150 above
  // the title — dark film rule does NOT apply here: the sky is pale, so
  // dark ink over a light halo (film 30's approach).
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 96px "Cormorant Garamond"';
    const w1 = ctx.measureText('The mountain you').width, w2 = ctx.measureText('climb is you.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(500 - w / 2 - 20, 200, (w + 40) * eio(ep), 280); ctx.clip();
    ctx.shadowColor = rgba('#f7ead3', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#2b2520'; ctx.fillText('The mountain you', 500, 270); ctx.fillText('The mountain you', 500, 270);
    ctx.fillText('climb is you.', 500, 375); ctx.fillText('climb is you.', 500, 375);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#3d3129', .95);
      ctx.fillText('THE SUMMIT IS YOU', 500, 150);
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
    'italic 500 96px "Cormorant Garamond"', '500 34px Caveat', '600 34px Caveat',
    '400 22px "IBM Plex Mono"', '500 44px Caveat',
  ].map(f => document.fonts.load(f, "AaThe mountain you climb is THE SUMMIT IS YOU LOOK HOW FAR not rock — it is you a doubt left behind look how far you have come the summit is a person")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
