import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { join } from 'node:path';
import { chromium } from '@playwright/test';

const base = process.env.N02_PREVIEW_URL || 'http://127.0.0.1:4731';
const output = process.env.N02_REVIEW_DIR;
if (output) await mkdir(output, { recursive: true });
const browser = await chromium.launch({
  headless: true,
  ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}),
});

try {
  for (const [lang, path] of [['fr', '/magazine/n02/'], ['en', '/magazine/n02/en/'], ['ar', '/magazine/n02/ar/']]) {
    for (const width of [390, 1280]) {
      const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: 'reduce' });
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto(base + path, { waitUntil: 'networkidle' });
      assert.equal(await page.locator('html').getAttribute('dir'), lang === 'ar' ? 'rtl' : 'ltr');
      assert.equal(await page.locator('.n02-evidence > div').count(), 3, `${lang}: evidence cards`);
      assert.equal(await page.locator('#sources li').count(), 6, `${lang}: research sources`);
      assert.equal(await page.locator(lang === 'fr' ? '#maroc' : '#morocco').count(), 1, `${lang}: local case`);
      assert(await page.locator('h1').innerText(), `${lang}: missing headline`);
      assert(await page.locator('.n02-hero img').evaluate(image => image.complete && image.naturalWidth > 0), `${lang}: cover failed to load`);
      const dimensions = await page.evaluate(() => ({ page: document.documentElement.scrollWidth, viewport: document.documentElement.clientWidth }));
      assert(dimensions.page <= dimensions.viewport + 3, `${lang}/${width}: horizontal overflow ${dimensions.page - dimensions.viewport}px`);
      assert.deepEqual(errors, [], `${lang}/${width}: page errors`);
      if (output && (lang === 'fr' || lang === 'ar')) {
        await page.locator('.n02-hero').screenshot({ path: join(output, `${lang}-${width}-cover.png`) });
        await page.locator(lang === 'fr' ? '#essentiel' : '#essentials').screenshot({ path: join(output, `${lang}-${width}-evidence.png`) });
        if (width === 390) {
          await page.locator(lang === 'fr' ? '#propose' : '#proposes').screenshot({ path: join(output, `${lang}-${width}-delegation.png`) });
          await page.locator(lang === 'fr' ? '#maroc' : '#morocco').screenshot({ path: join(output, `${lang}-${width}-morocco.png`) });
        }
      }
      await page.close();
      console.log(`PASS ${lang} ${width}px: cover, sources, evidence, local case, reading direction and width`);
    }
  }
} finally {
  await browser.close();
}
