import { expect, test } from '@playwright/test';

test('Phase 1 placeholder page renders', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /LIS — Phase 1/ })).toBeVisible();
});
