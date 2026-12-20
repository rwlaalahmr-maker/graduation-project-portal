const { test, expect } = require('@playwright/test');
const path = require('path');

test('portal UI loads with RTL, form, date, and slot', async ({ page }) => {
  const fileUrl = 'file://' + path.resolve('index.html');
  await page.goto(fileUrl);

  const dir = await page.evaluate(() =>
    document.documentElement.dir || document.querySelector('[dir="rtl"]')?.getAttribute('dir')
  );
  expect(dir).toBe('rtl');

  await expect(page.locator('form')).toBeVisible();
  await expect(page.locator('input[type="date"]')).toBeVisible();
  await expect(page.locator('#slot')).toBeVisible();
});
