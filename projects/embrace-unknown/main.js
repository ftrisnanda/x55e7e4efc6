const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "Embrace the / unknown." hand-written in DARK ink
  // over the pale silver fog band (y 150–420), wiped in, held to the end.
  // The fog band is clear across the top, so the title is centred at x 540.
  // The subline sits at y 150 above the title — dark film rule does NOT
  // apply here: the fog is pale, so dark ink over a light halo
  // (film 30's approach).
  const ep = seg(t, 49.5, 52);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 96px "Cormorant Garamond"';
    const w1 = ctx.measureText('Embrace the').width, w2 = ctx.measureText('unknown.').width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 200, (w + 40) * eio(ep), 280); ctx.clip();
    ctx.shadowColor = rgba('#f7ead3', .95); ctx.shadowBlur = 14;
    ctx.fillStyle = '#2b2520'; ctx.fillText('Embrace the', 540, 270); ctx.fillText('Embrace the', 540, 270);
    ctx.fillText('unknown.', 540, 375); ctx.fillText('unknown.', 540, 375);
    ctx.restore();
    const sf = ss(seg(t, 52.5, 54));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = rgba('#f7ead3', .9); ctx.shadowBlur = 8;
      ctx.fillStyle = rgba('#3d3129', .95);
      ctx.fillText('THE BRIDGE HOLDS', 540, 150);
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
  ].map(f => document.fonts.load(f, "AaEmbrace the unknown. THE BRIDGE HOLDS WALK INTO THE FOG the fog is a curtain, not a wall one light is enough every step thins the fog the far side is closer than it looks")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
