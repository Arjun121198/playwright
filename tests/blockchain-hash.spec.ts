import { test, expect } from '@playwright/test';

const URL = 'https://gotocva.github.io/blockchain-demo/hash';

test.describe('Blockchain Demo – Hash Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(URL, { waitUntil: 'networkidle' });
  });

  test('fill data → Find Nonce → prepend nonce to data → hash starts with 0000', async ({ page }) => {
    const originalData = 'Hello Blockchain';

    // Step 1: fill data
    await page.locator('#data').fill(originalData);

    // Step 2: click Find Nonce and wait for result card
    await page.getByRole('button', { name: /find nonce/i }).click();
    await page.locator('h3:has-text("Nonce Found")').waitFor({ timeout: 60000 });

    // Step 3: read the nonce value from the result card (remove commas e.g. "72,542" → "72542")
    const nonceRaw = await page.locator('p:has-text("Nonce") + p').first().textContent();
    const nonce = nonceRaw?.replace(/,/g, '').trim() ?? '';
    expect(nonce).toMatch(/^\d+$/);

    // Step 4: prepend nonce to data in the #data field
    const combined = nonce + originalData;
    await page.locator('#data').fill(combined);

    // Step 5: verify hash starts with 0000
    const hash = await page.locator('#hash').textContent();
    expect(hash?.trim()).toMatch(/^0000/);
    expect(hash?.trim()).toMatch(/^[0-9a-f]{64}$/i);
  });

});
