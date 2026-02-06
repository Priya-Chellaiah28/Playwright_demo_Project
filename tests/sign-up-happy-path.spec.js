// spec: specs/demoblaze_test_plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('Demoblaze - Auth & Cart', () => {
  test('Sign Up - Happy Path', async ({ page }) => {
    // 1. Open https://demoblaze.com
    await page.goto('https://demoblaze.com/');

    // 2. Click 'Sign up' in the nav
    await page.getByRole('link', { name: 'Sign up' }).click();

    // Verify: Sign up modal appears with title 'Sign up'
    await expect(page.getByLabel('Username:')).toBeVisible();

    // 3. Enter a unique username and a valid password, then click 'Sign up'
    const username = `e2e_user_${Date.now()}`;
    const password = 'P@ssw0rd!123';
    await page.getByLabel('Username:').fill(username);
    await page.getByLabel('Password:').fill(password);

    // Click 'Sign up' and accept the resulting alert
    const [dialog] = await Promise.all([
      page.waitForEvent('dialog'),
      page.getByRole('button', { name: 'Sign up' }).click(),
    ]);
    expect(dialog.message()).toContain('Sign up successful');
    await dialog.accept();

    // Post-condition: sign-up modal is no longer visible (inputs hidden)
    await expect(page.getByLabel('Username:')).toBeHidden();
  });
});
