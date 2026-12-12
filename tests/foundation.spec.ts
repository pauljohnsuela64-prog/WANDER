import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('keyboard users can skip to main and follow the story', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skip = page.getByRole('link', { name: 'Skip to content' });
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main')).toBeFocused();
  const story = page.getByRole('link', { name: 'Read the Batanes story' });
  await story.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveTitle('Batanes — WANDER');
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText('Batanes');
  await page.goBack();
  await expect(page).toHaveTitle(/Philippine Travel Journal/);
  await page.goForward();
  await expect(page).toHaveTitle('Batanes — WANDER');
});

for (const width of [320, 390, 768, 1440]) {
  test(`all pages fit at ${width} CSS px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    for (const path of ['/', '/destinations/batanes/', '/destinations/banaue/', '/destinations/siquijor/']) {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
      for (const image of await page.getByRole('img').all()) {
        await image.scrollIntoViewIfNeeded();
        await expect.poll(() => image.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
      }
    }
  });
}

test('direct link and destination navigation work without JavaScript', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ baseURL, javaScriptEnabled: false });
  try {
    const page = await context.newPage();
    await page.goto('/destinations/batanes/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Batanes');
    await page.getByRole('link', { name: 'All destinations' }).click();
    await expect(page).toHaveURL(/\/#destinations$/);
    await expect(page.getByRole('heading', { name: 'Where to wander' })).toBeInViewport();
  } finally {
    await context.close();
  }
});

for (const path of ['/', '/destinations/batanes/', '/destinations/banaue/', '/destinations/siquijor/']) {
  test(`WCAG A/AA automated checks for ${path}`, async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(path);
    const result = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(result.violations).toEqual([]);
  });
}
