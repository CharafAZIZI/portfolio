import { expect, test } from '@playwright/test';
import { portfolioConfig } from '../src/app/core/config/portfolio.config';

/**
 * Delivery path depends on the build-time EmailJS configuration: real delivery
 * when the three values are set (.env locally, CI variables in production),
 * the mail-client fallback otherwise. CI builds without .env → fallback.
 */
const emailjsConfigured = Boolean(
  portfolioConfig.emailjs.serviceId.trim() &&
    portfolioConfig.emailjs.templateId.trim() &&
    portfolioConfig.emailjs.publicKey.trim(),
);

test('home renders with metadata and no browser errors', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.goto('/');
  await expect(page).toHaveTitle('Charaf Azizi — Software Engineer & Full Stack Developer');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Charaf');
  await expect(page.locator('#about')).toBeVisible();
  // Projects are imported from GitHub (scripts/sync-github-projects.mjs);
  // assert that the section renders at least one synced card.
  await expect(page.locator('#projects article')).not.toHaveCount(0);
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

// Safety net: EmailJS requests are always intercepted so no real email can
// ever leave CI. The tests below cover both the success and failure paths.
async function interceptEmailJs(
  page: import('@playwright/test').Page,
  status: number,
): Promise<string[]> {
  const requests: string[] = [];
  await page.route('**/api.emailjs.com/**', async (route) => {
    requests.push(route.request().url());
    await route.fulfill({ status, contentType: 'text/plain', body: status === 200 ? 'OK' : 'error' });
  });
  return requests;
}

test('contact form keeps the send button disabled until every field is valid', async ({ page }) => {
  const emailjsRequests = await interceptEmailJs(page, 200);
  await page.goto('/#contact');

  // Nothing filled: the button is disabled.
  await expect(page.getByRole('button', { name: 'Send message' })).toBeDisabled();

  await page.locator('[formcontrolname="name"]').fill('Recruiter Test');
  await page.locator('[formcontrolname="email"]').fill('not-an-email');
  await page.locator('[formcontrolname="subject"]').fill('Internship opportunity');
  await page.locator('[formcontrolname="message"]').fill('Too short');
  await page.getByRole('heading', { level: 2 }).first().click();
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(2);
  await expect(page.getByRole('button', { name: 'Send message' })).toBeDisabled();

  await page.locator('[formcontrolname="email"]').fill('recruiter@example.com');
  await page.locator('[formcontrolname="message"]').fill('This is a validation test message with enough detail.');
  await expect(page.getByRole('button', { name: 'Send message' })).toBeEnabled();

  await page.getByRole('button', { name: 'Send message' }).click();

  // Delivery path depends on the build-time EmailJS configuration.
  await expect(page.locator('#contact form').getByRole('status')).toContainText(
    emailjsConfigured
      ? 'Your message has been sent. Thank you!'
      : 'Your mail app should now open with the message ready to send.',
  );
  await expect(page.locator('[aria-invalid="true"]')).toHaveCount(0);
  // With EmailJS configured the form calls the provider; without it, the call
  // count is 0 and the mail-client fallback takes over (covered in unit tests).
  if (emailjsRequests.length > 0) {
    expect(emailjsRequests[0]).toContain('api.emailjs.com');
  }
});

test('contact form shows a clear error state with a retry when delivery fails', async ({ page }) => {
  // The failure path only exists when EmailJS is configured; without it the
  // mail-client fallback always succeeds (covered by the unit tests instead).
  test.skip(!emailjsConfigured, 'EmailJS is not configured in this build: the mail-client fallback has no failure path.');
  await interceptEmailJs(page, 400);
  await page.goto('/#contact');
  await page.locator('[formcontrolname="name"]').fill('Recruiter Test');
  await page.locator('[formcontrolname="email"]').fill('recruiter@example.com');
  await page.locator('[formcontrolname="subject"]').fill('Internship opportunity');
  await page.locator('[formcontrolname="message"]').fill('This is a validation test message with enough detail.');
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(page.getByRole('alert')).toContainText('Your message could not be sent');
  await expect(page.getByRole('button', { name: 'Try again' })).toBeVisible();
});

test('the honeypot field silently absorbs bot submissions', async ({ page }) => {
  await interceptEmailJs(page, 200);
  await page.goto('/#contact');
  await page.locator('[formcontrolname="name"]').fill('Recruiter Test');
  await page.locator('[formcontrolname="email"]').fill('recruiter@example.com');
  await page.locator('[formcontrolname="subject"]').fill('Internship opportunity');
  await page.locator('[formcontrolname="message"]').fill('This is a validation test message with enough detail.');
  await page.locator('input[name="website"]').fill('spam');
  await page.getByRole('button', { name: 'Send message' }).click();

  await expect(page.locator('#contact form').getByRole('status')).toContainText('Your message has been sent. Thank you!');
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
  await expect(page.locator(`a[href="mailto:${portfolioConfig.contactEmail}"]`).first()).toBeVisible();
});

test('mobile menu closes on Escape and returns focus to the toggle', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.locator('#mobile-navigation')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobile-navigation')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
});

test('scroll progress bar advances with scroll position', async ({ page }) => {
  await page.goto('/');
  const bar = page.locator('.scroll-progress');
  await expect(bar).toHaveCount(1);
  expect(await bar.evaluate((element) => getComputedStyle(element).opacity)).toBe('1');

  const atTop = await bar.evaluate((element) => getComputedStyle(element).transform);
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(600);
  const atBottom = await bar.evaluate((element) => getComputedStyle(element).transform);
  expect(atBottom).not.toBe(atTop);
});

test('case-study navigation from home works through view transitions', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[href="/projects/cvt-knowledge-ai"]').first().click();
  await expect(page).toHaveURL(/\/projects\/cvt-knowledge-ai$/);
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('CVT Knowledge AI');
});

test('crawler files are available', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  const sitemap = await request.get('/sitemap.xml');
  expect(robots.ok()).toBe(true);
  expect(sitemap.ok()).toBe(true);
  expect(await robots.text()).toContain('User-agent: *');
});

test('project gallery lightbox opens on the first image and navigates through the set', async ({ page }) => {
  await page.goto('/projects/cvt-knowledge-ai');
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(800);

  const galleryImages = page.locator('button:has(img[src*="images/projects/"])');
  await expect(galleryImages.first()).toBeVisible();

  // Opening on the FIRST image (index 0) must work.
  await galleryImages.first().click();
  const lightbox = page.locator('.lightbox');
  await expect(lightbox).toBeVisible();
  await expect(page.locator('.lightbox-counter')).toHaveText('1 / 5');
  await expect(page.locator('.lightbox-image')).toHaveAttribute('src', /cvt-knowledge-ai\/screenshot-1\.webp$/);

  // Arrows, keyboard and wrap-around.
  await page.locator('.lightbox-next').click();
  await expect(page.locator('.lightbox-counter')).toHaveText('2 / 5');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.lightbox-counter')).toHaveText('1 / 5');
  await page.keyboard.press('ArrowLeft');
  await expect(page.locator('.lightbox-counter')).toHaveText('5 / 5');

  // Escape closes and restores the page scroll.
  await page.keyboard.press('Escape');
  await expect(lightbox).toHaveCount(0);
  expect(await page.evaluate(() => document.body.style.overflow)).toBe('');
});
