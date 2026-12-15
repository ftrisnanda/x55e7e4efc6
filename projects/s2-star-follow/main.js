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
    const w = Math.max(ctx.measureText("The star you follow").width, ctx.measureText("is already there.").width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = "rgba(12,20,36,0.95)"; ctx.shadowBlur = 16;
    ctx.fillStyle = "#eef0e2";
    ctx.fillText("The star you follow", 540, 158); ctx.fillText("The star you follow", 540, 158);
    ctx.fillText("is already there.", 540, 248); ctx.fillText("is already there.", 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = "rgba(12,20,36,0.95)"; ctx.shadowBlur = 8;
      ctx.fillStyle = "#eef0e2";
      ctx.fillText("THE STAR YOU FOLLOW IS ALREADY THERE", 540, 72);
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
  ].map(f => document.fonts.load(f, "Sailors crossed whole oceans, friend, guided by one steady star in a dark sky. They never reached that star. They only needed it to stay exactly there. Your guiding light works the same way, quiet, patient, and already above you tonight. You do not need a new direction every time the waves push you sideways. Check your star, correct your course by one small degree, and sail on again. Clouds will hide it some nights. Hidden is not the same as gone, friend. When morning comes, the star is still there, exactly where you left it waiting. The star you follow is already there. Look up, friend, and steer by it. already there one steady star one small degree hidden, not gone STEER BY IT THE STAR YOU FOLLOW IS ALREADY THERE")));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
