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
    const w = Math.max(ctx.measureText("What you build in private,").width, ctx.measureText("the world sees in public.").width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = "rgba(246,240,224,0.95)"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#3a332a";
    ctx.fillText("What you build in private,", 540, 158); ctx.fillText("What you build in private,", 540, 158);
    ctx.fillText("the world sees in public.", 540, 248); ctx.fillText("the world sees in public.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = "rgba(246,240,224,0.95)"; ctx.shadowBlur = 8;
      ctx.fillStyle = "#3a332a";
      ctx.fillText("WHAT YOU BUILD IN PRIVATE, THE WORLD SEES IN PUBLIC", 540, 72);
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
  ].map(f => document.fonts.load(f, "Nobody applauds the sculptor at midnight, friend, alone with marble dust and quiet patience. The world only sees the statue later, standing finished in the bright public square. But every smooth curve was earned in private, one careful strike at a time. Your unseen hours work the same way, building something the world cannot see yet. Do not rush to be noticed. Let the work become undeniable before the unveiling. Private discipline is the chisel. Public success is only the statue it slowly reveals. One day people will call it talent, never knowing the thousand quiet nights behind it. What you build in private, the world sees in public. Keep building, friend, tonight. one careful strike unseen hours the gold flame a thousand quiet nights BUILD IN PRIVATE WHAT YOU BUILD IN PRIVATE, THE WORLD SEES IN PUBLIC")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
