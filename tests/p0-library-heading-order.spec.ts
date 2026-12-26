import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('library topic cards do not introduce a skipped heading level', async ({ page }) => {
  for (const viewport of [{ width: 1440, height: 1000 }, { width: 390, height: 844 }]) {
    await page.setViewportSize(viewport);
    await page.goto('/?view=library');
    const results = await new AxeBuilder({ page }).withRules(['heading-order']).analyze();
    expect(results.violations, `heading hierarchy at ${viewport.width}px`).toEqual([]);
    await expect(page.locator('.topic-card-title').first()).toBeVisible();
  }
});
