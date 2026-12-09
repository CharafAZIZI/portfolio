/**
 * Visual QA helper (not part of the app): screenshots the production SSR build
 * at 390 / 768 / 1440 px in both themes into ./artifacts and reports horizontal
 * overflow and console/page errors.
 *
 * Usage:
 *   PORT=4202 npm run serve:ssr:portfolio   # in another shell
 *   QA_BASE_URL=http://127.0.0.1:4202 node scripts/qa-screenshots.mjs
 */
import { chromium } from '@playwright/test';

const BASE = process.env.QA_BASE_URL || 'http://127.0.0.1:4202';
const WIDTHS = [390, 768, 1440];
const THEMES = ['dark', 'light'];

const browser = await chromium.launch({ channel: 'msedge' });
const results = [];

for (const width of WIDTHS) {
  for (const theme of THEMES) {
    const context = await browser.newContext({ viewport: { width, height: 900 } });
    await context.addInitScript((storedTheme) => {
      localStorage.setItem('charaf-portfolio-theme', storedTheme);
      localStorage.setItem('charaf-portfolio-language', 'en');
    }, theme);

    const page = await context.newPage();
    const consoleErrors = [];
    const resourceErrors = [];
    page.on('console', (message) => {
      if (message.type() !== 'error') return;
      const text = message.text();
      // External font fetch failures are environmental (offline sandbox), not app bugs.
      if (message.location()?.url?.includes('fonts.g')) resourceErrors.push(text);
      else consoleErrors.push(text);
    });
    page.on('pageerror', (error) => consoleErrors.push(error.message));

    await page.goto(BASE, { waitUntil: 'networkidle' });

    // Wait for hydration: the reveal directive attaches `.reveal` in the browser.
    await page.waitForSelector('.reveal', { timeout: 20000 }).catch(() => {});

    // Scroll slowly through the whole page so every one-shot reveal fires.
    await page.evaluate(async () => {
      const height = document.documentElement.scrollHeight;
      for (let y = 0; y <= height; y += 300) {
        window.scrollTo(0, y);
        await new Promise((resolve) => setTimeout(resolve, 120));
      }
    });
    await page
      .waitForFunction(() => document.querySelectorAll('.reveal:not(.is-revealed)').length === 0, null, { timeout: 20000 })
      .catch(() => {});
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(900);

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    const revealed = await page.evaluate(() => document.querySelectorAll('.reveal:not(.is-revealed)').length);

    await page.screenshot({ path: `artifacts/home-${width}-${theme}.png`, fullPage: true });
    results.push({ width, theme, overflow, unrevealed: revealed, consoleErrors, resourceErrors });
    await context.close();
  }
}

await browser.close();

for (const result of results) console.log(JSON.stringify(result));
const failed = results.filter((result) => result.overflow || result.consoleErrors.length > 0);
console.log(failed.length === 0 ? 'QA-OK' : `QA-FAILED (${failed.length} viewports with issues)`);
process.exit(failed.length === 0 ? 0 : 1);
