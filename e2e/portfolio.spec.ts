import { expect, test } from '@playwright/test';

test('home renders with metadata and no browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page).toHaveTitle('Charaf Azizi — Software Engineer & Full Stack Developer');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Charaf');
  await expect(page.locator('#about')).toBeVisible();
  await expect(page.locator('#projects article')).toHaveCount(5);
  expect(errors).toEqual([]);
});

test('theme toggles and persists across reloads', async ({ page }) => {
  await page.goto('/');
  const initialTheme = await page.locator('html').getAttribute('data-theme');
  await page.getByRole('button', { name: initialTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme' }).click();
  const expectedTheme = initialTheme === 'dark' ? 'light' : 'dark';
  await expect(page.locator('html')).toHaveAttribute('data-theme', expectedTheme);
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', expectedTheme);
});

test('French translations and language persistence work', async ({ page }) => {
  await page.goto('/');
  await page.getByLabel('Language', { exact: true }).selectOption('fr');
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.locator('#about h2')).toHaveText('Concevoir des logiciels utiles et rigoureux.');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('lang', 'fr');
  await expect(page.locator('#about h2')).toHaveText('Concevoir des logiciels utiles et rigoureux.');
  await page.getByLabel('Langue', { exact: true }).selectOption('en');
});

test('project detail route renders the correct case study and metadata', async ({ page }) => {
  await page.goto('/projects/cvt-knowledge-ai');
  await expect(page).toHaveTitle('CVT Knowledge AI — Charaf Azizi');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('CVT Knowledge AI');
  await expect(page.getByRole('heading', { name: 'Technical architecture' })).toBeVisible();
});

test('contact form validates fields and reports local-only delivery honestly', async ({ page }) => {
  await page.goto('/#contact');
  await page.getByRole('button', { name: 'Validate message' }).click();
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(4);

  await page.locator('[formcontrolname="name"]').fill('Recruiter Test');
  await page.locator('[formcontrolname="email"]').fill('recruiter@example.com');
  await page.locator('[formcontrolname="subject"]').fill('Internship opportunity');
  await page.locator('[formcontrolname="message"]').fill('This is a validation test message with enough detail.');
  await page.getByRole('button', { name: 'Validate message' }).click();

  await expect(page.getByRole('status')).toContainText('No email was sent');
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(0);
});

test('mobile menu opens, navigates, closes, and has no overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.locator('#mobile-navigation')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');
  await page.locator('#mobile-navigation a[href="/#about"]').click();
  await expect(page.locator('#mobile-navigation')).toHaveCount(0);
  await expect(page).toHaveURL(/#about$/);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflow).toBe(false);
});

test('responsive layouts do not overflow at target widths', async ({ page }) => {
  for (const width of [375, 390, 768, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
    expect(overflow, `horizontal overflow at ${width}px`).toBe(false);
  }
});

test('internal navigation links resolve successfully', async ({ page, request }) => {
  await page.goto('/');
  const hrefs = await page.locator('a[href]').evaluateAll((links) =>
    [...new Set(links.map((link) => link.getAttribute('href')).filter((href): href is string => !!href))],
  );

  for (const href of hrefs) {
    const url = new URL(href, 'http://127.0.0.1:4201');
    if (url.origin !== 'http://127.0.0.1:4201') continue;
    const response = await request.get(`${url.pathname}${url.search}`);
    expect(response.ok(), `${url.pathname} should resolve`).toBe(true);
  }
});

test('portrait, CV download, and professional contact links are available', async ({ page, request }) => {
  await page.goto('/');
  const portrait = page.getByRole('img', { name: 'Portrait of Charaf Azizi, Software Engineer and Full Stack Developer' }).first();
  await expect(portrait).toBeVisible();
  expect(await portrait.evaluate((image: HTMLImageElement) => image.naturalWidth > 0)).toBe(true);

  const cvResponse = await request.get('/documents/CV_Azizi_Charaf.pdf');
  expect(cvResponse.ok()).toBe(true);
  expect(cvResponse.headers()['content-type']).toContain('application/pdf');
  await expect(page.getByRole('link', { name: 'Download CV' }).first()).toHaveAttribute('href', '/documents/CV_Azizi_Charaf.pdf');
  await expect(page.getByRole('link', { name: 'LinkedIn — Charaf Azizi' })).toHaveAttribute('href', 'https://www.linkedin.com/in/charaf-azizi-4ba398351/');
  await expect(page.locator('a[href="mailto:azizicharaf@outlook.com"]').first()).toBeVisible();
});

test('crawler files are available', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  const sitemap = await request.get('/sitemap.xml');
  expect(robots.ok()).toBe(true);
  expect(sitemap.ok()).toBe(true);
  expect(await robots.text()).toContain('User-agent: *');
});
