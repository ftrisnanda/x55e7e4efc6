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
    const w = Math.max(ctx.measureText('Strong winds make').width, ctx.measureText('strong trees.').width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(238,241,226,0.95)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#2e3a2c';
    ctx.fillText('Strong winds make', 540, 158); ctx.fillText('Strong winds make', 540, 158);
    ctx.fillText('strong trees.', 540, 248); ctx.fillText('strong trees.', 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(238,241,226,0.95)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#43563e';
      ctx.fillText('STRONG WINDS MAKE STRONG TREES', 540, 72);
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
  ].map(f => document.fonts.load(f, 'Aa The wind is bending you again today, and you are wondering how much more you can take. Look at the oldest tree on the hill. It did not grow strong in calm weather. Every storm it survived pushed its roots deeper into the dark, patient earth below. Your hard seasons are doing the same quiet work inside you right now. You are not breaking, friend. You are anchoring. There is a difference worth remembering. Bend when you must. Sway when you must. Just do not uproot yourself in panic. One day this wind will pass, and you will still be standing, taller than before. Strong winds make strong trees. Grow roots. it grew strong in storms roots go deeper bend, do not uproot anchoring, not breaking ROOTS GROW IN STORMS STRONG WINDS MAKE STRONG TREES')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
