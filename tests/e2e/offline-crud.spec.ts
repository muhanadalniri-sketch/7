import { test, expect } from '@playwright/test';

test('offline navigation + CRUD + CSV', async ({ page, context }) => {
  await page.goto('/');
  await page.waitForSelector('text=Oman Oil — Work Orders');

  // Create a new record
  await page.getByRole('button', { name: '+ New' }).click();
  await page.getByLabel('Ref Number').fill('WO-PLAY-01');
  await page.getByLabel('Title').fill('Playwright WO');
  await page.getByRole('button', { name: 'Save' }).click();

  // Record should appear
  await expect(page.getByText('WO-PLAY-01')).toBeVisible();

  // Export CSV (will trigger download)
  await page.getByRole('button', { name: 'Export CSV' }).click();

  // Go offline and navigate to /offline fallback
  await context.setOffline(true);
  await page.goto('/some/unknown/path');
  await expect(page.getByText('أنت غير متصل')).toBeVisible();
});
