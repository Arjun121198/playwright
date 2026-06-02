import { test, expect } from '@playwright/test';

const BASE = 'https://gotocva.github.io/polymarket-demo';

test.describe('PolyLite – Polymarket Demo', () => {

  // ══════════════════════════════════════════════════════════════════════════
  // HEADER (shared across all pages)
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Header', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    });

    test('logo shows "PolyLite" and "Prediction markets"', async ({ page }) => {
      const logoLink = page.getByRole('link', { name: /polylite prediction markets/i });
      await expect(logoLink).toBeVisible();
    });

    test('logo link navigates to home', async ({ page }) => {
      await page.getByRole('link', { name: /polylite prediction markets/i }).click();
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')));
    });

    test('nav has Markets, Portfolio, Admin links', async ({ page }) => {
      await expect(page.getByRole('navigation').getByText('Markets')).toBeVisible();
      await expect(page.getByRole('navigation').getByText('Portfolio')).toBeVisible();
      await expect(page.getByRole('navigation').getByText('Admin')).toBeVisible();
    });

    test('"Get test USDC" button is visible in header', async ({ page }) => {
      await expect(page.getByRole('button', { name: /get test usdc/i }).first()).toBeVisible();
    });

    test('"Connect wallet" button is visible in header', async ({ page }) => {
      await expect(page.getByRole('button', { name: /connect wallet/i }).first()).toBeVisible();
    });

    test('Markets nav link is active on home page', async ({ page }) => {
      const activeLink = page.locator('nav a[aria-current="page"]');
      await expect(activeLink).toContainText('Markets');
    });

    test('clicking Portfolio nav navigates to /portfolio', async ({ page }) => {
      await page.getByRole('navigation').getByRole('link', { name: 'Portfolio' }).click();
      await expect(page).toHaveURL(/\/portfolio/);
    });

    test('clicking Admin nav navigates to /admin', async ({ page }) => {
      await page.getByRole('navigation').getByRole('link', { name: 'Admin' }).click();
      await expect(page).toHaveURL(/\/admin/);
    });

  });

  // ══════════════════════════════════════════════════════════════════════════
  // MARKETS PAGE
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Markets page', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
    });

    test('page title is "Markets"', async ({ page }) => {
      await expect(page.locator('h1').filter({ hasText: 'Markets' })).toBeVisible();
    });

    test('subtitle text is visible', async ({ page }) => {
      await expect(page.getByText('Trade YES/NO outcomes. Probability = current price.')).toBeVisible();
    });

    test('"Create market" button is visible', async ({ page }) => {
      await expect(page.getByRole('link', { name: /create market/i })).toBeVisible();
    });

    test('"Create market" link goes to /create', async ({ page }) => {
      await page.getByRole('link', { name: /create market/i }).click();
      await expect(page).toHaveURL(/\/create/);
    });

    test('search input is visible with correct placeholder', async ({ page }) => {
      await expect(page.locator('input[placeholder="Search markets…"]')).toBeVisible();
    });

    test('search input is focusable', async ({ page }) => {
      await page.locator('input[placeholder="Search markets…"]').focus();
      await expect(page.locator('input[placeholder="Search markets…"]')).toBeFocused();
    });

    test('search input accepts text', async ({ page }) => {
      await page.locator('input[placeholder="Search markets…"]').fill('IPL');
      await expect(page.locator('input[placeholder="Search markets…"]')).toHaveValue('IPL');
    });

    // ── Filter tabs ───────────────────────────────────────────────────────

    test('all four filter tabs are visible (Open, Ended, Resolved, All)', async ({ page }) => {
      await expect(page.getByRole('tab', { name: /open/i })).toBeVisible();
      await expect(page.getByRole('tab', { name: /ended/i })).toBeVisible();
      await expect(page.getByRole('tab', { name: /resolved/i })).toBeVisible();
      await expect(page.getByRole('tab', { name: /^all/i })).toBeVisible();
    });

    test('Open tab shows count (0)', async ({ page }) => {
      await expect(page.getByRole('tab', { name: /open/i })).toContainText('0');
    });

    test('Ended tab shows count (2)', async ({ page }) => {
      await expect(page.getByRole('tab', { name: /ended/i })).toContainText('2');
    });

    test('Resolved tab shows count (0)', async ({ page }) => {
      await expect(page.getByRole('tab', { name: /resolved/i })).toContainText('0');
    });

    test('All tab shows count (2)', async ({ page }) => {
      await expect(page.getByRole('tab', { name: /^all/i })).toContainText('2');
    });

    test('Open tab is active by default', async ({ page }) => {
      const openTab = page.getByRole('tab', { name: /open/i });
      await expect(openTab).toHaveAttribute('aria-selected', 'true');
    });

    test('Open tab shows empty state message', async ({ page }) => {
      await expect(page.getByText(/no markets here/i)).toBeVisible();
    });

    // ── Ended tab ─────────────────────────────────────────────────────────

    test('clicking Ended tab shows 2 markets', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByRole('link', { name: /trade/i })).toHaveCount(2);
    });

    test('Ended tab shows "Who will win IPL" market', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByText('Who will win IPL')).toBeVisible();
    });

    test('Ended tab shows "Will the Hoodi smoke test work?" market', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByText('Will the Hoodi smoke test work?')).toBeVisible();
    });

    test('IPL market shows YES 50% and NO 50%', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      const iplCard = page.locator('[class*="rounded"]').filter({ hasText: 'Who will win IPL' });
      await expect(iplCard.getByText('YES 50%')).toBeVisible();
      await expect(iplCard.getByText('NO 50%')).toBeVisible();
    });

    test('Hoodi market shows YES 61% and NO 39%', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      const hoodiCard = page.locator('[class*="rounded"]').filter({ hasText: 'Hoodi smoke test' });
      await expect(hoodiCard.getByText('YES 61%')).toBeVisible();
      await expect(hoodiCard.getByText('NO 39%')).toBeVisible();
    });

    test('market cards show Volume and Pool stats', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByText('Volume').first()).toBeVisible();
      await expect(page.getByText('Pool').first()).toBeVisible();
    });

    test('market cards show "Awaiting result" label', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByText('Awaiting result').first()).toBeVisible();
    });

    test('market cards show "Ended X days ago"', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByText(/ended \d+ days ago/i).first()).toBeVisible();
    });

    test('market cards have Trade links', async ({ page }) => {
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByRole('link', { name: /trade/i }).first()).toBeVisible();
    });

    test('All tab shows both markets', async ({ page }) => {
      await page.getByRole('tab', { name: /^all/i }).click();
      await expect(page.getByRole('link', { name: /trade/i })).toHaveCount(2);
    });

    test('Resolved tab shows empty state', async ({ page }) => {
      await page.getByRole('tab', { name: /resolved/i }).click();
      await expect(page.getByText(/no markets here/i)).toBeVisible();
    });

    // ── Footer ────────────────────────────────────────────────────────────

    test('footer shows "PolyLite · running on Hoodi"', async ({ page }) => {
      await expect(page.getByText(/PolyLite · running on Hoodi/i)).toBeVisible();
    });

    test('footer "explorer" link points to Etherscan', async ({ page }) => {
      const explorerLink = page.getByRole('link', { name: /explorer/i });
      await expect(explorerLink).toHaveAttribute('href', /etherscan/i);
    });

  });

  // ══════════════════════════════════════════════════════════════════════════
  // CONNECT WALLET MODAL
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Connect Wallet modal', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.getByRole('button', { name: /connect wallet/i }).first().click();
      await page.waitForTimeout(500);
    });

    test('modal title "Connect a wallet" is visible', async ({ page }) => {
      await expect(page.getByText('Connect a wallet')).toBeVisible();
    });

    test('modal shows description text', async ({ page }) => {
      await expect(page.getByText(/WalletConnect lets you scan a QR code/i)).toBeVisible();
    });

    test('Injected wallet option is visible', async ({ page }) => {
      await expect(page.getByText('Injected')).toBeVisible();
    });

    test('MetaMask wallet option is visible', async ({ page }) => {
      await expect(page.getByText('MetaMask')).toBeVisible();
    });

    test('WalletConnect option is visible', async ({ page }) => {
      await expect(page.getByRole('button', { name: /walletconnect/i })).toBeVisible();
    });

    test('"Browser extension" label appears for Injected/MetaMask', async ({ page }) => {
      await expect(page.getByText('Browser extension').first()).toBeVisible();
    });

    test('"Scan with a mobile wallet" label appears for WalletConnect', async ({ page }) => {
      await expect(page.getByText('Scan with a mobile wallet')).toBeVisible();
    });

    test('"Close" button is visible and closes the modal', async ({ page }) => {
      const closeBtn = page.getByRole('button', { name: /close/i });
      await expect(closeBtn).toBeVisible();
      await closeBtn.click();
      await expect(page.getByText('Connect a wallet')).not.toBeVisible();
    });

  });

  // ══════════════════════════════════════════════════════════════════════════
  // MARKET DETAIL PAGE
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Market Detail page', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + '/markets/2', { waitUntil: 'networkidle' });
    });

    test('page URL is /markets/2', async ({ page }) => {
      await expect(page).toHaveURL(/\/markets\/2/);
    });

    test('"All markets" back link is visible', async ({ page }) => {
      await expect(page.getByRole('link', { name: /all markets/i })).toBeVisible();
    });

    test('"All markets" link navigates back to home', async ({ page }) => {
      await page.getByRole('link', { name: /all markets/i }).click();
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
    });

    test('market title "Who will win IPL" is visible', async ({ page }) => {
      await expect(page.getByText('Who will win IPL')).toBeVisible();
    });

    test('"expired" badge is visible', async ({ page }) => {
      await expect(page.getByText('expired')).toBeVisible();
    });

    test('market category "sports" is visible', async ({ page }) => {
      await expect(page.getByText('sports')).toBeVisible();
    });

    test('END TIME stat is visible', async ({ page }) => {
      await expect(page.getByText('END TIME')).toBeVisible();
    });

    test('TOTAL VOLUME stat is visible', async ({ page }) => {
      await expect(page.getByText('TOTAL VOLUME')).toBeVisible();
    });

    test('YES POOL stat is visible', async ({ page }) => {
      await expect(page.getByText('YES POOL')).toBeVisible();
    });

    test('NO POOL stat is visible', async ({ page }) => {
      await expect(page.getByText('NO POOL')).toBeVisible();
    });

    test('YES price percentage is shown', async ({ page }) => {
      await expect(page.getByText(/YES \d+\.?\d*%/)).toBeVisible();
    });

    test('NO price percentage is shown', async ({ page }) => {
      await expect(page.getByText(/NO \d+\.?\d*%/)).toBeVisible();
    });

    test('YES and NO prices sum to 100%', async ({ page }) => {
      const yesText = await page.getByText(/YES \d+\.?\d*%/).textContent();
      const noText  = await page.getByText(/NO \d+\.?\d*%/).textContent();
      const yes = parseFloat(yesText?.match(/[\d.]+/)?.[0] ?? '0');
      const no  = parseFloat(noText?.match(/[\d.]+/)?.[0] ?? '0');
      expect(Math.round(yes + no)).toBe(100);
    });

    test('RESOLUTION CRITERIA section is visible', async ({ page }) => {
      await expect(page.getByText('RESOLUTION CRITERIA')).toBeVisible();
    });

    test('"Your position" section is visible', async ({ page }) => {
      await expect(page.getByText('Your position')).toBeVisible();
    });

    test('YES shares and NO shares labels are visible', async ({ page }) => {
      await expect(page.getByText('YES shares')).toBeVisible();
      await expect(page.getByText('NO shares')).toBeVisible();
    });

    test('Mark value is shown', async ({ page }) => {
      await expect(page.getByText('Mark value')).toBeVisible();
    });

    test('clicking Trade on a market card opens the detail page', async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.getByRole('tab', { name: /ended/i }).click();
      await page.getByRole('link', { name: /trade/i }).first().click();
      await expect(page).toHaveURL(/\/markets\//);
    });

  });

  // ══════════════════════════════════════════════════════════════════════════
  // PORTFOLIO PAGE
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Portfolio page', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + '/portfolio', { waitUntil: 'networkidle' });
    });

    test('page URL is /portfolio', async ({ page }) => {
      await expect(page).toHaveURL(/\/portfolio/);
    });

    test('"Portfolio" heading is visible', async ({ page }) => {
      await expect(page.locator('main').getByText('Portfolio', { exact: true })).toBeVisible();
    });

    test('"Back to markets" link is visible', async ({ page }) => {
      await expect(page.getByRole('link', { name: /back to markets/i })).toBeVisible();
    });

    test('"Back to markets" navigates to home', async ({ page }) => {
      await page.getByRole('link', { name: /back to markets/i }).click();
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
    });

    test('wallet connect prompt is shown', async ({ page }) => {
      await expect(page.getByText(/connect a wallet to view your positions/i)).toBeVisible();
    });

    test('"Portfolio" nav link is active on portfolio page', async ({ page }) => {
      const activeLink = page.locator('nav a[aria-current="page"]');
      await expect(activeLink).toContainText('Portfolio');
    });

  });

  // ══════════════════════════════════════════════════════════════════════════
  // ADMIN PAGE
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Admin page', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + '/admin', { waitUntil: 'networkidle' });
    });

    test('page URL is /admin', async ({ page }) => {
      await expect(page).toHaveURL(/\/admin/);
    });

    test('"Admin" heading is visible', async ({ page }) => {
      await expect(page.locator('main').getByText('Admin', { exact: true })).toBeVisible();
    });

    test('"Back to markets" link is visible', async ({ page }) => {
      await expect(page.getByRole('link', { name: /back to markets/i })).toBeVisible();
    });

    test('wallet connect prompt is shown', async ({ page }) => {
      await expect(page.getByText(/connect a wallet to view admin tools/i)).toBeVisible();
    });

    test('"Admin" nav link is active on admin page', async ({ page }) => {
      const activeLink = page.locator('nav a[aria-current="page"]');
      await expect(activeLink).toContainText('Admin');
    });

  });

  // ══════════════════════════════════════════════════════════════════════════
  // CREATE MARKET PAGE
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Create Market page', () => {

    test.beforeEach(async ({ page }) => {
      await page.goto(BASE + '/create', { waitUntil: 'networkidle' });
    });

    test('page URL is /create', async ({ page }) => {
      await expect(page).toHaveURL(/\/create/);
    });

    test('"Create a new market" heading is visible', async ({ page }) => {
      await expect(page.getByText('Create a new market')).toBeVisible();
    });

    test('LP description text is visible', async ({ page }) => {
      await expect(page.getByText(/You become the LP/i)).toBeVisible();
    });

    test('"Back to markets" link is visible', async ({ page }) => {
      await expect(page.getByRole('link', { name: /back to markets/i })).toBeVisible();
    });

    // ── Form fields ───────────────────────────────────────────────────────

    test('Question input is visible', async ({ page }) => {
      await expect(page.locator('#question')).toBeVisible();
    });

    test('Question input has correct placeholder', async ({ page }) => {
      await expect(page.locator('#question')).toHaveAttribute('placeholder', /Will BTC/);
    });

    test('Question input accepts text', async ({ page }) => {
      await page.locator('#question').fill('Will ETH reach $10,000?');
      await expect(page.locator('#question')).toHaveValue('Will ETH reach $10,000?');
    });

    test('Description textarea is visible', async ({ page }) => {
      await expect(page.locator('#description')).toBeVisible();
    });

    test('Description textarea accepts text', async ({ page }) => {
      await page.locator('#description').fill('Test description');
      await expect(page.locator('#description')).toHaveValue('Test description');
    });

    test('Resolution criteria textarea is visible', async ({ page }) => {
      await expect(page.locator('#resolution')).toBeVisible();
    });

    test('Resolution textarea accepts text', async ({ page }) => {
      await page.locator('#resolution').fill('Resolves YES if ETH > $10,000');
      await expect(page.locator('#resolution')).toHaveValue('Resolves YES if ETH > $10,000');
    });

    test('Category selector shows "crypto" by default', async ({ page }) => {
      await expect(page.locator('#category')).toContainText('crypto');
    });

    test('Category dropdown has all expected options', async ({ page }) => {
      const select = page.locator('select');
      const options = await select.locator('option').allTextContents();
      expect(options).toEqual(expect.arrayContaining([
        'crypto', 'sports', 'politics', 'tech', 'entertainment', 'weather', 'other'
      ]));
    });

    test('Category can be changed', async ({ page }) => {
      await page.locator('select').selectOption('sports');
      await expect(page.locator('select')).toHaveValue('sports');
    });

    test('End date & time input is visible', async ({ page }) => {
      await expect(page.locator('#end-time')).toBeVisible();
    });

    test('End date & time input is type datetime-local', async ({ page }) => {
      await expect(page.locator('#end-time')).toHaveAttribute('type', 'datetime-local');
    });

    test('Image URL input is visible', async ({ page }) => {
      await expect(page.locator('#image')).toBeVisible();
    });

    test('Image URL input has correct placeholder', async ({ page }) => {
      await expect(page.locator('#image')).toHaveAttribute('placeholder', /https/i);
    });

    test('Image URL input accepts a URL', async ({ page }) => {
      await page.locator('#image').fill('https://example.com/image.png');
      await expect(page.locator('#image')).toHaveValue('https://example.com/image.png');
    });

    test('Initial liquidity input is visible', async ({ page }) => {
      await expect(page.locator('#liquidity')).toBeVisible();
    });

    test('Initial liquidity defaults to 100', async ({ page }) => {
      await expect(page.locator('#liquidity')).toHaveValue('100');
    });

    test('Initial liquidity accepts a new value', async ({ page }) => {
      await page.locator('#liquidity').fill('500');
      await expect(page.locator('#liquidity')).toHaveValue('500');
    });

    test('"Your balance" info text is visible', async ({ page }) => {
      await expect(page.getByText(/Your balance/i)).toBeVisible();
    });

    test('submit button shows "Connect wallet" when not connected', async ({ page }) => {
      await expect(page.locator('button[type="submit"]')).toContainText(/connect wallet/i);
    });

    test('"Get test USDC" shortcut link is visible on create page', async ({ page }) => {
      await expect(page.getByText('Get test USDC').first()).toBeVisible();
    });

  });

  // ══════════════════════════════════════════════════════════════════════════
  // NAVIGATION FLOWS
  // ══════════════════════════════════════════════════════════════════════════

  test.describe('Navigation flows', () => {

    test('Home → Create market → Back to markets', async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.getByRole('link', { name: /create market/i }).click();
      await expect(page).toHaveURL(/\/create/);
      await page.getByRole('link', { name: /back to markets/i }).click();
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
    });

    test('Home → Ended tab → Trade → All markets (back)', async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.getByRole('tab', { name: /ended/i }).click();
      await page.getByRole('link', { name: /trade/i }).first().click();
      await expect(page).toHaveURL(/\/markets\//);
      await page.getByRole('link', { name: /all markets/i }).click();
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
    });

    test('Home → Portfolio → Markets (via nav)', async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.getByRole('navigation').getByRole('link', { name: 'Portfolio' }).click();
      await expect(page).toHaveURL(/\/portfolio/);
      await page.getByRole('navigation').getByRole('link', { name: 'Markets' }).click();
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
    });

    test('Home → Admin → Markets (via nav)', async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.getByRole('navigation').getByRole('link', { name: 'Admin' }).click();
      await expect(page).toHaveURL(/\/admin/);
      await page.getByRole('navigation').getByRole('link', { name: 'Markets' }).click();
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
    });

    test('tab switching persists on the page without reload', async ({ page }) => {
      await page.goto(BASE + '/', { waitUntil: 'networkidle' });
      await page.getByRole('tab', { name: /ended/i }).click();
      await expect(page.getByText('Who will win IPL')).toBeVisible();
      await page.getByRole('tab', { name: /open/i }).click();
      await expect(page.getByText(/no markets here/i)).toBeVisible();
      // URL stays on home
      await expect(page).toHaveURL(new RegExp(BASE.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '/?$'));
    });

  });

});
