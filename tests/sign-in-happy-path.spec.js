// spec: specs/demoblaze_test_plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('Demoblaze - Auth & Cart', () => {
  test('Sign In - Happy Path', async ({ page }) => {
    // Create a fresh unique user via Sign up modal
    await page.goto('https://demoblaze.com/');
    const username = `e2e_signin_user_${Date.now()}`;
    const password = 'P@ssw0rd!123';

    await page.getByRole('link', { name: 'Sign up' }).click();
    await expect(page.getByLabel('Username:')).toBeVisible();
    await page.getByLabel('Username:').fill(username);
    await page.getByLabel('Password:').fill(password);
    const [signupDialog] = await Promise.all([
      page.waitForEvent('dialog'),
      page.getByRole('button', { name: 'Sign up' }).click(),
    ]);
    expect(signupDialog.message()).toContain('Sign up successful');
    await signupDialog.accept();

    // Open Log in modal and sign in with the created credentials
    await page.getByRole('link', { name: 'Log in' }).click();
    const modal = page.locator('#logInModal');
    const inputs = modal.locator('input[type="text"], input[type="password"]');
    await inputs.nth(0).fill(username);
    await inputs.nth(1).fill(password);
    
    // Click Log in button and wait for potential dialog or page update
    const dialogPromise = page.waitForEvent('dialog').catch(() => null);
    await page.getByRole('button', { name: 'Log in' }).click();
    const dialog = await Promise.race([dialogPromise, page.waitForTimeout(1000).then(() => null)]);
    
    if (dialog) {
      expect(dialog.message()).toMatch(/(Log in successful|logged in|Welcome)/i);
      await dialog.accept();
    }

    // Post-condition: user-specific UI is visible (Log out link)
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  });
});
