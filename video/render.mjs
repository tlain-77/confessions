// Render the animation to frames, then encode with the soundtrack.
// node render.mjs [--fps 60] [--from 0] [--to <sec>] [--workers 4] [--audio out/sample_mix.wav] [--out out/sample.mp4]
// RESHOOT=0：渲完不查 worker 一致性（默认要查，见下）
import fs from 'node:fs'; import { execFileSync } from 'node:child_process'; import { chromium, serve, openPage } from './lib.mjs';
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const fps = +arg('fps', 60), workers = +arg('workers', 4), audio = arg('audio', 'out/sample_mix.wav'), out = arg('out', 'out/sample.mp4'), crf = arg('crf', '17'), preset = arg('preset', 'slow');
// --cfix 1：截下来的 JPEG 是 BT.601 的全范围 YUV（JFIF），编码时换成 BT.709 的有限范围再打 bt709 的标签。
// 不加的话像素还是 BT.601 的，标签却是 bt709，播放器按 709 还原，鲜艳的颜色会偏（红偏橙、绿发暗，最多差二十来级）。
// 默认关着：已经渲好一半的分块目录不能混着两种颜色；新开的渲染脚本都带上 --cfix 1。
const cfix = arg('cfix', '0') === '1';
const dir = process.env.FRAMES_DIR || 'out/frames'; fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });   // FRAMES_DIR：同时跑两个渲染时各用各的帧目录
const { server, port } = await serve(); const browser = await chromium.launch();   // one browser per worker below: screenshots don't parallelize inside one
const query = arg('query', '');
const probe = await openPage(browser, port, true, query); const dur = await probe.evaluate('window.DURATION'); await probe.close();
const from = +arg('from', 0), to = +arg('to', dur);
const f0 = Math.round(from * fps), f1 = Math.round(to * fps), total = f1 - f0;
console.log(`rendering ${total} frames (${from}s → ${to.toFixed(2)}s) at ${fps} fps with ${workers} workers`);
const t0 = Date.now(); let done = 0;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const name = i => `${dir}/f_${String(i).padStart(6, '0')}.jpg`;
// 开一个浏览器，从头走到 upto（0.5 秒一步，像正常播放一样；走的时候名画不画）
// 打开页面失败（超时、崩掉）也要把这个浏览器关掉，不然它一直挂着，node 渲完也退不出去
const open1 = async upto => { const b = await chromium.launch({ args: (process.env.CHROME_ARGS || '').split(' ').filter(Boolean) });
  try { const page = await openPage(b, port, false, query);
    for (let s = 0; s < upto; s += +(process.env.WALK_STEP || 0.5)) await page.evaluate(x => { window.__WALK = 1; window.seek(x); }, s);
    await page.evaluate(() => { window.__WALK = 0; }); return { b, page, t: upto }; }
  catch (e) { try { await b.close(); } catch {} throw e; } };
// 已经开着的浏览器往后走到 t（跟开新浏览器时一样 0.5 秒一步；已经走过了就不动）
const walkTo = async (W, t) => {
  if (t <= W.t) return;
  for (let s = W.t + 0.5; s < t; s += 0.5) await W.page.evaluate(x => { window.__WALK = 1; window.seek(x); }, s);
  await W.page.evaluate(() => { window.__WALK = 0; }); W.t = t; };
const open = async (who, upto) => { for (let k = 0; ; k++) { try { return await open1(upto); } catch (e) { if (k >= 4) throw e; console.log(`  worker ${who}: reopen failed (${String(e.message).split('\n')[0].slice(0, 60)}), retry ${k + 1}`); await sleep(3000); } } };
// 截一帧（f 是绝对帧号）。浏览器偶尔截图失败或崩掉（页面重、几个一起跑时）：关掉重开一个，从头走到这一帧再截——
// 不在出过错的页面上接着截：出过错的页面，之后的帧有时会少一层、偏暗，跟别的 worker 对不上（视频里就是隔帧闪）
async function shoot(W, f, who) {
  for (let k = 0; ; k++) {
    try {
      await W.page.evaluate(x => window.seek(x), f / fps);
      let buf = await W.page.screenshot({ type: 'jpeg', quality: 97 });
      // 机器忙的时候偶尔截到一帧全黑（合成器没画好）：比这个 worker 上一帧小得多（黑帧压出来只有几 KB），等一下、重新定位再截，最多两次
      for (let k2 = 0; k2 < 3 && W.last && buf.length < W.last * 0.3; k2++) {
        console.log(`  worker ${who}: frame ${f} looks blank (${buf.length} vs ${W.last} bytes), retake`);
        if (k2 === 2) { try { await W.b.close(); } catch {} Object.assign(W, await open(who, f / fps - 0.25)); }   // 两次都一样：这个浏览器多半坏了，重开一个再截一次（还是暗，就当它本来就暗）
        else await sleep(800);
        await W.page.evaluate(x => window.seek(x), f / fps);
        const b2 = await W.page.screenshot({ type: 'jpeg', quality: 97 }); if (b2.length > buf.length) buf = b2;
      }
      fs.writeFileSync(name(f - f0), buf); W.last = buf.length; W.t = f / fps;
      return;
    } catch (e) {
      if (k >= 5) throw e;
      console.log(`  worker ${who}: frame ${f} failed (${String(e.message).split('\n')[0].slice(0, 80)}), retry ${k + 1} in a fresh browser`);
      try { await W.b.close(); } catch {}
      Object.assign(W, await open(who, f / fps - 0.25));
    }
  }
}
await Promise.all(Array.from({ length: workers }, async (_, w) => {
  const W = { ...(await open(w, from)), last: 0 };
  for (let f = f0 + w; f < f1; f += workers) {
    await shoot(W, f, w);
    if (++done % 300 === 0) console.log(`  ${done}/${total}  ${(done / ((Date.now() - t0) / 1000)).toFixed(1)} fps`);
  }
  await W.b.close();
}));
console.log(`frames done in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
// 渲完查一遍几个 worker 截的帧对不对得上（tools/wkr4.py：某个浏览器一段时间里状态不对，每 4 帧就有一两帧不一样）。
// 对不上的那一段（前后各多 1 秒），用一个新开的浏览器一帧一帧从头到尾重截；再查，最多重截两遍
if (process.env.RESHOOT !== '0' && workers > 1 && total >= 120) for (let pass = 1; pass <= 3; pass++) {
  const spans = JSON.parse(execFileSync('python3', ['tools/wkr4.py', dir, '0', '--json']).toString());
  if (!spans.length) { console.log(pass === 1 ? '  workers agree' : '  workers agree now'); break; }
  const where = spans.map(([a, b]) => `${(from + a).toFixed(1)}–${(from + b).toFixed(1)}s`).join(', ');
  if (pass === 3) { console.log(`  WARNING: workers still disagree at ${where} after two reshoots — check by hand`); break; }
  console.log(`  workers disagree at ${where} — reshooting with one fresh browser (pass ${pass})`);
  for (const [a, b] of spans) {
    const ia = Math.max(0, Math.round((a - 1) * fps)), ib = Math.min(total - 1, Math.round((b + 1) * fps));
    const W = { ...(await open('R', (f0 + ia) / fps - 0.25)), last: 0 };
    for (let i = ia; i <= ib; i++) await shoot(W, f0 + i, 'R');
    await W.b.close();
  }
}
// 再查零星的单帧突变（tools/dips.py：前后两帧很像、中间一两帧偏暗/偏亮——那一下浏览器没画好，wkr4 查不出这种零星的）。
// 用一个新开的浏览器按时间顺序走过去，每一处连同前后各一两帧重截；再查一遍，最多重截两遍
if (process.env.RESHOOT !== '0' && total >= 5) for (let pass = 1; pass <= 3; pass++) {
  const dips = JSON.parse(execFileSync('python3', ['tools/dips.py', dir, '--json']).toString());
  if (!dips.length) { console.log(pass === 1 ? '  no single-frame dips' : '  dips fixed'); break; }
  const where = dips.map(i => ((f0 + i) / fps).toFixed(2) + 's').join(', ');
  if (pass === 3) { console.log(`  WARNING: single-frame dips still at ${where} after two reshoots — check by hand`); break; }
  console.log(`  single-frame dips at ${where} — reshooting (pass ${pass})`);
  const W = { ...(await open('D', (f0 + Math.max(0, dips[0] - 1)) / fps - 0.25)), last: 0 };
  let upto = -1;
  for (const i of dips) {                                       // 帧号从小到大，只往后走
    const ia = Math.max(upto + 1, i - 1), ib = Math.min(total - 1, i + 2);
    if (ia > ib) continue;
    await walkTo(W, (f0 + ia) / fps - 0.25);
    for (let j = ia; j <= ib; j++) await shoot(W, f0 + j, 'D');
    upto = ib;
  }
  await W.b.close();
}
await browser.close(); server.close();
console.log('encoding');
const a = fs.existsSync(audio) ? ['-ss', String(from), '-t', String(to - from), '-i', audio] : [];
execFileSync('ffmpeg', ['-y', '-hide_banner', '-loglevel', 'error', '-framerate', String(fps), '-i', `${dir}/f_%06d.jpg`, ...a,
  ...(cfix ? ['-vf', 'scale=in_color_matrix=bt601:in_range=pc:out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int,format=yuv420p'] : []),
  '-c:v', 'libx264', '-preset', preset, '-crf', crf, '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-x264-params', 'aq-mode=3:aq-strength=1.1:deblock=-1,-1',
  '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', ...(a.length ? ['-c:a', 'aac', '-b:a', '192k', '-shortest'] : []), '-movflags', '+faststart', out], { stdio: 'inherit' });
console.log('wrote', out, (fs.statSync(out).size / 1e6).toFixed(1) + ' MB');
process.exit(0);   // 万一还有哪个崩过的浏览器没关干净，也不要挂着
