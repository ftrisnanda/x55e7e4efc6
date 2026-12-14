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
    const w = Math.max(ctx.measureText('Your voice matters.').width, ctx.measureText('Even shaking.').width);
    ctx.beginPath(); ctx.rect(540 - w / 2 - 20, 92, (w + 40) * eio(ep), 215); ctx.clip();
    ctx.shadowColor = 'rgba(20,12,8,0.92)'; ctx.shadowBlur = 16;
    ctx.fillStyle = '#fdf3e0';
    ctx.fillText('Your voice matters.', 540, 158); ctx.fillText('Your voice matters.', 540, 158);
    ctx.fillText('Even shaking.', 540, 248); ctx.fillText('Even shaking.', 540, 248);
    ctx.restore();
    const sf = ss(seg(t, 53.5, 55));
    if (sf > 0) {
      ctx.save(); ctx.globalAlpha = sf; ctx.textAlign = 'center';
      ctx.font = '400 22px "IBM Plex Mono"';
      ctx.shadowColor = 'rgba(20,12,8,0.92)'; ctx.shadowBlur = 8;
      ctx.fillStyle = '#e8c98a';
      ctx.fillText('YOUR VOICE MATTERS. EVEN SHAKING', 540, 72);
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
  ].map(f => document.fonts.load(f, 'Aa Your hands are trembling on the microphone, and your heart is louder than the room. But listen to me, friend. A shaking voice is still a voice worth hearing tonight. Courage was never the absence of fear. Courage is speaking while your knees still knock. Somebody in that quiet crowd needs exactly the words only you can say tonight. So breathe in, lift your chin, and let the first shaky note fly free into the light. Every strong voice you admire once sounded small, nervous, and unsure of itself too. Sing it scared. Say it shaking. The truth does not need a perfect voice. Your voice matters, friend. Even shaking. a shaking voice still counts speak while knees knock let the first note fly sing it scared EVEN SHAKING YOUR VOICE MATTERS. EVEN SHAKING')));
  build();
  console.log('PL_COUNTS', JSON.stringify(window.PL_COUNTS));
  window.READY = true;
  _readyResolve();
})();
window.renderAt = async (t) => { await _ready; render(t); };
window.DURATION = 60;
