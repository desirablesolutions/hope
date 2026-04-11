import { test, expect } from '@playwright/test';

test('homepage has expected cover text and tags cloud', async ({ page }) => {
  await page.goto('/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/HOPE/);

  // Expect the Cover to have the Hero Text
  const heroText = page.locator('text=Support Where It Matters Most.');
  await expect(heroText).toBeVisible();

  // Domains of concern should be visible
  const tagsHeader = page.locator('text=Domains of Concern');
  await expect(tagsHeader).toBeVisible();
});
