import { test, expect } from '@playwright/test';

const BASE = 'https://gotocva.github.io/polymarket-demo';

test('connect wallet', async ({ page }) => {
  // Step 1: Go to the app
  await page.goto(BASE + '/', { waitUntil: 'networkidle' });

  // Step 2: Click "Connect wallet" button
  await page.getByRole('button', { name: /connect wallet/i }).first().click();

  // Step 3: Verify modal opens
  await expect(page.locator('[role="dialog"]')).toBeVisible();

  // Step 4: Click MetaMask option
  await page.getByRole('dialog').getByRole('button', { name: /metamask/i }).click();

  // Step 5: Modal stays open (no extension installed in test environment)
  await expect(page.locator('[role="dialog"]')).toBeVisible();

  // Step 6: Close the modal
  await page.getByRole('dialog').getByRole('button', { name: /close/i }).click();
  await expect(page.locator('[role="dialog"]')).not.toBeVisible();
});
