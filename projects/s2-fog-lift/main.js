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
    const w = Math.max(ctx.measureText("Keep walking,").width, ctx.measureText("the fog will lift.").width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = "rgba(242,244,242,0.95)"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#33393c";
    ctx.fillText("Keep walking,", 540, 158); ctx.fillText("Keep walking,", 540, 158);
    ctx.fillText("the fog will lift.", 540, 248); ctx.fillText("the fog will lift.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = "rgba(242,244,242,0.95)"; ctx.shadowBlur = 8;
      ctx.fillStyle = "#33393c";
      ctx.fillText("KEEP WALKING, THE FOG WILL LIFT", 540, 72);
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
  ].map(f => document.fonts.load(f, "Some mornings you cannot see the road ahead, friend, only fog and your feet. Waiting for perfect clarity feels safe, but the fog rarely lifts for those standing still. Take one step. The path reveals itself one honest step at a time, always. Every step you take teaches your feet what your eyes cannot see yet today. The fog is not a wall, friend. It is only weather, and weather passes. Others have walked this same white silence and found sunlight on the other side. Keep your pace gentle, keep your heart steady, and trust the ground beneath you. Keep walking, friend. The fog will lift, and the road was there all along. the path ahead one honest step sunlight, other side trust the ground KEEP WALKING KEEP WALKING, THE FOG WILL LIFT")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
