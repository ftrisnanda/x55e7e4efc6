const cv = document.getElementById('c'), ctx = cv.getContext('2d');
let PAPER_IMG;
function render(t) {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; ctx.shadowBlur = 0;
  ctx.drawImage(PAPER_IMG, 0, 0);
  drawWorld(t);
  // end card: "The echo of one kind word." dark ink on the soft yellow wall
  const ep = seg(t, 50.5, 52.5);
  if (ep > 0) {
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.font = 'italic 500 80px "Cormorant Garamond"';
    const w1 = ctx.measureText("The echo of").width, w2 = ctx.measureText("one kind word.").width;
    const w = Math.max(w1, w2);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(253,243,216,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#4a3826'; ctx.fillText("The echo of", 540, 158); ctx.fillText("The echo of", 540, 158);
    ctx.fillText("one kind word.", 540, 248); ctx.fillText("one kind word.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(253,243,216,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#8a5a2e';
      ctx.fillText("KINDNESS ECHOES", 540, 72);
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
  ].map(f => document.fonts.load(f, "Aa You said one kind word to someone this morning, and you have already forgotten it. But they have not forgotten. Your words are still sitting warm inside their chest. A kind word is a paper note passed across a classroom. It keeps traveling, hand to hand. The person you encouraged today will encourage someone else tomorrow, without even knowing why. You will never see most of the ripples your kindness makes. That does not make them small. So speak gently, especially to yourself. Your own heart is listening to every word too. One honest, warm sentence can carry a stranger through the hardest week of their year. The echo of one kind word. be kind words travel far pass it on ABCDE one kind word still warm in their chest hand to hand ripples you will never see KINDNESS ECHOES")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();

window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
