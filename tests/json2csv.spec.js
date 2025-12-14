import { test, expect } from '@playwright/test';

test('json to csv conversion works correctly', async ({ page }) => {
  await page.goto('http://localhost:5173');
  await expect(page.locator('h1')).toHaveText('JSON to CSV Converter');

  const sampleJson = JSON.stringify([
    { name: 'John Doe', age: 30, email: 'john@example.com' },
    { name: 'Jane Smith', age: 25, email: 'jane@example.com' }
  ]);
  await page.fill('textarea[placeholder="Enter JSON data here..."]', sampleJson);

  await page.click('button:has-text("Convert to CSV")');

  const expectedCsv = 'name,age,email\nJohn Doe,30,john@example.com\nJane Smith,25,jane@example.com';
  await expect(page.locator('textarea[readonly]')).toHaveValue(expectedCsv);
});

test('download button works', async ({ page }) => {
  await page.goto('http://localhost:5173');

  const sampleJson = JSON.stringify([{ name: 'Test User', value: 100 }]);
  await page.fill('textarea[placeholder="Enter JSON data here..."]', sampleJson);

  await page.click('button:has-text("Convert to CSV")');

  const downloadPromise = page.waitForEvent('download');
  await page.click('button:has-text("Download CSV")');
  
  const download = await downloadPromise;
  const path = await download.path();
  
  expect(download.suggestedFilename()).toBe('converted.csv');
  expect(path).not.toBeNull();
  
  // Check if the file was downloaded successfully by verifying path exists
  // We don't need to read the file content for basic download functionality test
});

test('empty JSON input shows error', async ({ page }) => {
  await page.goto('http://localhost:5173');

  await page.fill('textarea[placeholder="Enter JSON data here..."]', '');
  await page.click('button:has-text("Convert to CSV")');

  await expect(page.locator('.error')).toHaveText('JSON input is empty');
});

test('invalid JSON shows error', async ({ page }) => {
  await page.goto('http://localhost:5173');

  await page.fill('textarea[placeholder="Enter JSON data here..."]', '{ invalid json }');
  await page.click('button:has-text("Convert to CSV")');

  await expect(page.locator('.error')).toBeVisible();
});
