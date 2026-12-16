import { test, expect } from '@playwright/test';

// The one smoke test: game boots with no errors, and the hero moves when a key is held.
test('boots and walks', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

  await page.goto('/');
  await page.waitForFunction(() => window.__game?.isBooted && window.__game.player);
  await expect(page.locator('canvas')).toBeVisible();

  const start = await page.evaluate(() => window.__game.player!);
  await page.keyboard.down('ArrowLeft');
  await page.waitForTimeout(500);
  await page.keyboard.up('ArrowLeft');
  const end = await page.evaluate(() => window.__game.player!);

  expect(end.x).toBeLessThan(start.x - 10);
  expect(errors).toEqual([]);
});
