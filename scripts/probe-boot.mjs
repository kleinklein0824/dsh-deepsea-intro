// Temporary probe: what does the native DSH boot screen look like over time?
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const URL = process.argv[2] || 'http://127.0.0.1:9052/?token=' + process.argv[3];

const browser = await chromium.launch({
  channel: 'msedge',
  headless: true,
  args: ['--enable-unsafe-swiftshader', '--disable-gpu-sandbox'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.addInitScript(() => {
  try {
    sessionStorage.setItem('dsh-deepsea-intro:played:v1', '1');
  } catch {}
});
page.on('console', (m) => {
  if (m.type() === 'error') console.log('[console]', m.text());
});
const started = Date.now();
await page.goto(URL, { waitUntil: 'commit' });

const samples = [];
for (let i = 0; i < 140; i += 1) {
  const snap = await page.evaluate(() => {
    const root = document.getElementById('root');
    const first = root && root.firstElementChild;
    const boot = root && root.querySelector('[class*="_boot_"]');
    return {
      ms: Math.round(performance.now()),
      children: root ? root.childElementCount : -1,
      firstClass: first ? String(first.className).slice(0, 80) : null,
      boot: Boolean(boot),
      bootClass: boot ? String(boot.className).slice(0, 80) : null,
      text: root ? String(root.innerText || '').replace(/\s+/g, ' ').slice(0, 90) : '',
      appShell: Boolean(document.querySelector('[class*="sidebar"], [class*="layout"]')),
    };
  });
  const prev = samples[samples.length - 1];
  if (!prev || prev.children !== snap.children || prev.boot !== snap.boot || prev.firstClass !== snap.firstClass) {
    samples.push(snap);
  }
  if (i === 6) await page.screenshot({ path: '.probe/boot-015.png' });
  if (i === 24) await page.screenshot({ path: '.probe/boot-060.png' });
  if (i === 60) await page.screenshot({ path: '.probe/boot-150.png' });
  if (snap.boot === false && snap.children > 0 && i > 20) break;
  await page.waitForTimeout(60);
}
await page.screenshot({ path: '.probe/boot-final.png' });
console.log('elapsed', Date.now() - started, 'ms');
for (const s of samples) console.log(JSON.stringify(s));
await browser.close();