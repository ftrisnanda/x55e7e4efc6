// Render one shard (a frame range) of a deterministic three.js HTML explainer.
// The HTML must expose window.renderAt(t) and window.DURATION (see projects/*/).
// Env: PROJECT (default "dispenser"), SHARD_START, SHARD_END (end exclusive),
//      FPS (default 30), OUT_DIR (default "out/shard"), PORT (default 8765),
//      CHROMIUM_PATH (optional override, used for local testing),
//      LANDSCAPE=1 for a 1920x1080 stage (default is the 1080x1920 portrait stage).
// Frames are written as OUT_DIR/f0000.png ... (sequential within the shard),
// so the caller can encode them with:
//   ffmpeg -y -framerate <FPS> -i <OUT_DIR>/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 18 -r <FPS> shard.mp4
const fs = require('fs');
const http = require('http');
const path = require('path');

let chromium;
try {
  chromium = require('playwright-core').chromium;
} catch (e) {
  // Local fallback: reuse the playwright-core bundled with lemo-opuscar-src.
  chromium = require('/home/hatch/workspace/lemo-opuscar-src/node_modules/playwright-core').chromium;
}

const ROOT = __dirname;
const PROJECT = process.env.PROJECT || 'dispenser';
const FPS = parseInt(process.env.FPS || '30', 10);
const START = parseInt(process.env.SHARD_START || '0', 10);
const END = parseInt(process.env.SHARD_END || String(START + 90), 10);
const OUT_DIR = process.env.OUT_DIR || 'out/shard';
const PORT = parseInt(process.env.PORT || '8765', 10);
const HTML = `projects/${PROJECT}/${PROJECT}.html`;
const VENDOR = path.join(ROOT, 'projects', PROJECT, 'vendor', 'three.module.min.js');

const LANDSCAPE = process.env.LANDSCAPE === '1';
const STAGE_W = LANDSCAPE ? 1920 : 1080, STAGE_H = LANDSCAPE ? 1080 : 1920;
const VIEW_W = STAGE_W + 24, VIEW_H = STAGE_H + 180;

const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2' };

const OVERRIDES = `
  body{padding:0 !important;background:#eef1f4 !important}
  .stage{width:${STAGE_W}px !important;height:${STAGE_H}px !important;max-width:none !important;border-radius:0 !important;box-shadow:none !important}
  .controls,.scrub,.scrub-row,.status,.hint{display:none !important}
  #caption{display:none !important}
  #toolbar,#progress{display:none !important}
  *{transition:none !important}
`;

function serve() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = decodeURIComponent(req.url.split('?')[0]);
      const file = path.join(ROOT, urlPath === '/' ? HTML : urlPath);
      if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
      fs.readFile(file, (err, data) => {
        if (err) { res.writeHead(404); return res.end('not found'); }
        res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.listen(PORT, '127.0.0.1', () => resolve(server));
  });
}

(async () => {
  if (!Number.isFinite(START) || !Number.isFinite(END) || END <= START) {
    throw new Error(`bad shard range START=${process.env.SHARD_START} END=${process.env.SHARD_END}`);
  }
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const server = await serve();
  const launchOpts = {
    args: ['--no-sandbox', '--disable-dev-shm-usage', '--enable-unsafe-swiftshader',
           '--disable-gpu-sandbox', '--force-device-scale-factor=1',
           '--use-gl=angle', '--use-angle=swiftshader'],
  };
  if (process.env.CHROMIUM_PATH) launchOpts.executablePath = process.env.CHROMIUM_PATH;
  const browser = await chromium.launch(launchOpts);
  try {
    const page = await browser.newPage({ viewport: { width: VIEW_W, height: VIEW_H }, deviceScaleFactor: 1 });
    page.on('pageerror', (e) => console.log('[pageerror]', e.message));
    // Serve three.js from the local vendor copy (same 0.160.0 build as the CDN
    // importmap) so rendering never depends on CDN reachability.
    if (fs.existsSync(VENDOR)) {
      await page.route('https://cdnjs.cloudflare.com/ajax/libs/three.js/0.160.0/three.module.min.js',
        (r) => r.fulfill({ path: VENDOR, contentType: 'text/javascript' }));
    }
    await page.goto(`http://127.0.0.1:${PORT}/${HTML}`, { waitUntil: 'load', timeout: 60000 });
    // The module runs PMREM + a first full frame on SwiftShader before
    // window.renderAt exists; the stapler scene (200-instance strip, lofted
    // cover, soft shadows) needs more than 30 s for that on a cold runner.
    await page.waitForFunction(() => typeof window.renderAt === 'function', null, { timeout: 180000 });
    console.log('loaded', HTML, 'DURATION =', await page.evaluate(() => window.DURATION));
    await page.addStyleTag({ content: OVERRIDES });
    await page.evaluate(() => { window.dispatchEvent(new Event('resize')); window.renderAt(0); });
    const box = await page.locator('#stage').boundingBox();
    if (!box || box.width !== STAGE_W || box.height !== STAGE_H) {
      throw new Error(`stage not ${STAGE_W}x${STAGE_H}: ` + JSON.stringify(box));
    }
    console.log(`page ready, stage ${STAGE_W}x${STAGE_H}, shard frames ${START}-${END - 1} (${END - START} frames)`);
    const t0 = Date.now();
    for (let i = START, n = 0; i < END; i++, n++) {
      const p = path.join(OUT_DIR, `f${String(n).padStart(4, '0')}.png`);
      await page.evaluate((t) => window.renderAt(t), i / FPS);
      // Screenshot needs a long timeout: a heavy SwiftShader frame can keep
      // the compositor busy well past Playwright's 30 s default (the font
      // wait is where the timeout surfaces).
      await page.screenshot({ path: p, clip: { x: 12, y: 0, width: STAGE_W, height: STAGE_H }, timeout: 180000 });
      if ((n + 1) % 30 === 0 || i === END - 1) {
        const el = (Date.now() - t0) / 1000;
        console.log(`frame ${n + 1}/${END - START} (global ${i}) elapsed=${el.toFixed(0)}s eta=${(el / (n + 1) * (END - START - n - 1)).toFixed(0)}s`);
      }
    }
    console.log(`SHARD DONE ${END - START} frames in ${((Date.now() - t0) / 1000 / 60).toFixed(1)} min`);
  } finally {
    await browser.close();
    server.close();
  }
})().catch((e) => { console.error('FATAL', e && e.message); process.exit(1); });
