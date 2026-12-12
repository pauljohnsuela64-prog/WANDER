import { expect, test } from '@playwright/test';

test('horizontal controls, focus, resizing and live motion preference', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.setViewportSize({ width: 1200, height: 800 });
  await page.goto('/');
  const rail = page.locator('#destination-list');
  const next = page.getByRole('button', { name: 'Next destination' });
  await next.click();
  await expect.poll(() => rail.evaluate(node => node.scrollLeft)).toBeGreaterThan(10);
  await page.getByRole('link', { name: 'Read the Siquijor story' }).focus();
  await expect(page.getByRole('link', { name: 'Read the Siquijor story' })).toBeInViewport();
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(next).toBeHidden();
  await page.setViewportSize({ width: 1200, height: 800 });
  await expect(next).toBeVisible();
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(next).toBeHidden();
  await expect(rail).not.toHaveClass(/explore-row/);
  await expect(page.locator('.aperture img')).toHaveCSS('transform', 'none');
});
