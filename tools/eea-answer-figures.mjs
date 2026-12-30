/* Stacks the overlays of images/quiz/eea-skull-base/ on their base, one flat picture per question answer (answer-*.webp).
   Run after tools/eea-figures.py:  node tools/eea-answer-figures.mjs */
import fs from 'node:fs';
import path from 'node:path';
import { launchBrowser, ROOT } from './smoke-lib.mjs';

const DIR = path.join(ROOT, 'images/quiz/eea-skull-base');
const SETS = {
    corridors: ['sagittal', 'corridors', 'labels'],
    artery: ['septum', 'artery', 'labels'],
    rescue: ['septum', 'artery', 'rescue', 'labels'],
    vidian: ['vidian', 'canal', 'carotid', 'labels'],
    cavernous: ['coronal', 'arteries', 'nerves', 'labels'],
    pterygoid: ['pterygoid', 'nerves', 'window', 'labels'],
};
const uri = (f) => `data:image/${f.endsWith('svg') ? 'svg+xml' : 'webp'};base64,${fs.readFileSync(path.join(DIR, f)).toString('base64')}`;
const browser = await launchBrowser();
const page = await browser.newPage();
for (const [name, [base, ...over]] of Object.entries(SETS)) {
    const out = await page.evaluate(async (srcs) => {
        const imgs = await Promise.all(srcs.map(async (s) => { const i = new Image(); i.src = s; await i.decode(); return i; }));
        const c = document.createElement('canvas');
        c.width = 1200; c.height = Math.round(1200 * imgs[0].naturalHeight / imgs[0].naturalWidth);
        const x = c.getContext('2d');
        x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
        imgs.forEach((i) => x.drawImage(i, 0, 0, c.width, c.height));
        return c.toDataURL('image/webp', 0.86);
    }, [uri(`${base}-blank.webp`), ...over.map((o) => uri(`${base}-${o}.svg`))]);
    fs.writeFileSync(path.join(DIR, `answer-${name}.webp`), Buffer.from(out.split(',')[1], 'base64'));
}
await browser.close();
