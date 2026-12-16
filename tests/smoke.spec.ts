import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Game boots with no errors, the intro dialogue can be clicked through, then the hero walks.
test('boots, talks, walks', async ({ page }) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });

  await page.goto('/');
  await page.waitForFunction(() => window.__game?.isBooted && window.__game.player);
  await expect(page.locator('canvas')).toBeVisible();

  expect(await page.evaluate(() => window.__game.talking)).toBe(true); // intro plays on boot
  for (let i = 0; i < 40 && await page.evaluate(() => window.__game.talking); i++) await page.keyboard.press('Enter');
  expect(await page.evaluate(() => window.__game.talking)).toBe(false);

  const start = await page.evaluate(() => window.__game.player!);
  await page.keyboard.down('ArrowLeft');
  await page.waitForTimeout(500);
  await page.keyboard.up('ArrowLeft');
  const end = await page.evaluate(() => window.__game.player!);

  expect(end.x).toBeLessThan(start.x - 10);
  expect(errors).toEqual([]);
});

// Every character the script uses must exist in the bitmap font, or it silently vanishes in-game.
test('font covers the script', () => {
  const font = readFileSync('public/assets/font.xml', 'utf8');
  const have = new Set([...font.matchAll(/char id="(\d+)"/g)].map(m => String.fromCodePoint(+m[1])));
  const { names, ...scenes } = JSON.parse(readFileSync('src/data/chapter1.json', 'utf8'));
  // shown text = names + everything after "SPEAKER: " + choice labels
  const shown = (l: unknown): string => typeof l === 'string' ? l.slice(l.indexOf(': ') + 2)
    : Array.isArray(l) ? l.map(shown).join('') : Object.entries((l as { choice: object }).choice).map(([k, v]) => k + shown(v)).join('');
  const text = Object.values(names).join('') + Object.values(scenes).map(shown).join('');
  const missing = [...new Set(text)].filter(c => c.trim() && !have.has(c));
  expect(missing).toEqual([]);
});
