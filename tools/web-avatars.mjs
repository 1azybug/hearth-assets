// 把 avatars/<种类>.png（512×512 原图）缩成网页实际加载的小图 avatars/web/<种类>.webp，每张不超过 50 KB，
// 再把 manifest.json 里的 avatar 指向小图、avatar_original 指向原图。
// 资料卡上头像 96px，手机屏幕 3 倍多，所以缩到 320×320；缩放和编码用本机的 Chrome（借围炉代码仓库里的 playwright-core）。
// 用法：node tools/web-avatars.mjs [围炉代码目录，默认 ../hearth]
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const HEARTH = path.resolve(process.argv[2] || path.join(ROOT, '..', 'hearth'));
const SIZE = 320;
const LIMIT = 50 * 1024;
const { chromium } = createRequire(path.join(HEARTH, 'package.json'))('playwright-core');

const src = path.join(ROOT, 'avatars');
const out = path.join(src, 'web');
fs.mkdirSync(out, { recursive: true });
const manifestPath = path.join(ROOT, 'manifest.json');
const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

const browser = await chromium.launch({ channel: process.env.HEARTH_BROWSER || 'chrome', headless: true });
const page = await browser.newPage();
await page.setContent('<!doctype html><title>缩图</title>');
for (const file of fs.readdirSync(src).filter((f) => f.endsWith('.png')).sort()) {
  const key = path.basename(file, '.png');
  const b64 = fs.readFileSync(path.join(src, file)).toString('base64');
  let quality = 0.86;
  let bytes;
  for (;;) {
    const dataUrl = await page.evaluate(async ({ b64, size, quality }) => {
      const blob = await (await fetch(`data:image/png;base64,${b64}`)).blob();
      const bmp = await createImageBitmap(blob, { resizeWidth: size, resizeHeight: size, resizeQuality: 'high' });
      const c = document.createElement('canvas');
      c.width = size;
      c.height = size;
      c.getContext('2d').drawImage(bmp, 0, 0);
      return c.toDataURL('image/webp', quality);
    }, { b64, size: SIZE, quality });
    bytes = Buffer.from(dataUrl.split(',')[1], 'base64');
    if (bytes.length <= LIMIT || quality <= 0.5) break;
    quality = Math.round((quality - 0.06) * 100) / 100;
  }
  if (bytes.length > LIMIT) throw new Error(`${key} 缩不到 50 KB 以内`);
  fs.writeFileSync(path.join(out, `${key}.webp`), bytes);
  const k = manifest.kinds[key];
  if (k) {
    k.avatar = `avatars/web/${key}.webp`;
    k.avatar_original = `avatars/${file}`;
  }
  console.log(`${key}: ${SIZE}×${SIZE} WebP，质量 ${quality}，${(bytes.length / 1024).toFixed(1)} KB${k ? '' : '（manifest 里没有这一款）'}`);
}
await browser.close();
fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);
console.log('manifest.json 已更新');
