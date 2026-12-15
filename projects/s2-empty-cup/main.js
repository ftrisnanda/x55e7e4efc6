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
    const w = Math.max(ctx.measureText("You can't pour from").width, ctx.measureText("an empty cup.").width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = "rgba(238,244,234,0.95)"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#2c3a30";
    ctx.fillText("You can't pour from", 540, 158); ctx.fillText("You can't pour from", 540, 158);
    ctx.fillText("an empty cup.", 540, 248); ctx.fillText("an empty cup.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = "rgba(238,244,234,0.95)"; ctx.shadowBlur = 8;
      ctx.fillStyle = "#2c3a30";
      ctx.fillText("YOU CAN'T POUR FROM AN EMPTY CUP", 540, 72);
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
  ].map(f => document.fonts.load(f, "You keep pouring for everyone else, friend, and wondering why you feel so empty. An empty cup cannot fill another, no matter how generous your heart may be. Rest is not selfish. Sleep, food, and quiet are how the pouring becomes possible. Fill your cup first, slowly, the way warm tea fills porcelain without any hurry. Then what you give your family comes from overflow, not from your last drops. Saying no today protects the yes you truly want to give tomorrow morning. You are not a machine, friend. You are a vessel that needs refilling daily. You cannot pour from an empty cup. Fill yours first, then share the warmth. half full already fill yours first from overflow rest is not selfish FILL YOUR CUP YOU CAN'T POUR FROM AN EMPTY CUP")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
