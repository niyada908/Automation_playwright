const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ storageState: 'playwright/.auth/manager.json' });
  const page = await context.newPage();

  await page.goto('https://stage2.centrim.com.au/assets-list');
  await page.getByRole('heading', { name: 'Assets', exact: true }).waitFor({ state: 'visible', timeout: 30000 });

  const cardCount = await page.locator('a[href*="/asset-detail/"]').count();
  console.log('CARD_COUNT', cardCount);

  if (cardCount > 0) {
    const first = page.locator('a[href*="/asset-detail/"]').first();
    console.log('FIRST_CARD_BLOCK_HTML');
    console.log(await first.evaluate((el) => el.outerHTML.slice(0, 5000)));
  }

  const visibleText = await page.locator('body').innerText();
  console.log('BODY_TEXT_SNIPPET');
  console.log(visibleText.slice(0, 2000));

  const selectors = [
    'button',
    '[data-toggle="dropdown"]',
    '.dropdown-toggle',
    '[aria-label*="more"]',
    '[title*="more"]',
    '[aria-haspopup="menu"]',
    '*:has-text("Copy")',
    '*:has-text("copy")',
    'a:has-text("Copy")',
    'button:has-text("Copy")'
  ];

  for (const selector of selectors) {
    const nodeCount = await page.locator(selector).count();
    console.log('SELECTOR', selector, 'COUNT', nodeCount);
    if (nodeCount) {
      for (let i = 0; i < Math.min(nodeCount, 10); i++) {
        console.log('TEXT', i, await page.locator(selector).nth(i).innerText());
      }
    }
  }

  await browser.close();
})();
