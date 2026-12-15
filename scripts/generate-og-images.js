// Link preview images (KakaoTalk, Facebook...) for the ability tests.
// Run `node scripts/generate-og-images.js` after renaming a test; needs Chrome installed.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import puppeteer from 'puppeteer';
import { abilities, HUB_ID } from '../src/data/abilities.js';

const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public/og');
fs.mkdirSync(out, { recursive: true });

const cards = [
    { id: HUB_ID, title: '내 능력치는 몇 점일까?', text: '10가지 테스트로 확인하는 능력치 그래프' },
    ...abilities.map((a) => ({ id: a.id, title: a.name.ko, text: `내 ${a.axis.ko}, 몇 점일까?` })),
];
const browser = await puppeteer.launch({ channel: 'chrome', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630 });
for (const { id, title, text } of cards) {
    await page.setContent(`<body style="margin:0;width:1200px;height:630px;display:flex;flex-direction:column;justify-content:center;align-items:center;gap:28px;background:linear-gradient(135deg,#312e81,#4f46e5);color:#fff;font-family:Pretendard,'Noto Sans KR','Malgun Gothic',sans-serif;text-align:center">
        <div style="font-size:100px;font-weight:900">${title}</div>
        <div style="font-size:48px;font-weight:700;color:#fde68a">${text}</div>
        <div style="font-size:32px;font-weight:600;color:#c7d2fe;margin-top:30px">Tool Hive</div></body>`);
    await page.screenshot({ path: path.join(out, `${id}.png`) });
}
await browser.close();
console.log(`${cards.length} images written to public/og`);
