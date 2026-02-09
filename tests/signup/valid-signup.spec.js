// spec: specs/demoblaze-test-plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('Sign Up Functionality', () => {
  test('Valid Sign Up Registration', async ({ page }) => {
    // 1. Navigate to https://demoblaze.com/
    await page.goto('https://demoblaze.com/');
    
    // Verify home page loads and sign up link is visible
    await expect(page).toHaveTitle('STORE');
    await expect(page.getByRole('link', { name: 'Sign up' })).toBeVisible();

    // 2. Click on 'Sign up' link in the navigation menu
    await page.getByRole('link', { name: 'Sign up' }).click();
    
    // Verify sign up modal appears with required elements
    const signUpDialog = page.getByRole('dialog', { name: 'Sign up' });
    await expect(signUpDialog).toBeVisible();
    await expect(signUpDialog.getByRole('heading', { level: 5 })).toContainText('Sign up');
    await expect(signUpDialog.getByRole('textbox', { name: 'Username:' })).toBeVisible();
    await expect(signUpDialog.getByRole('textbox', { name: 'Password:' })).toBeVisible();
    // target the close icon (aria-label="Close") to avoid matching the footer 'Close' button
    await expect(signUpDialog.getByLabel('Close')).toBeVisible();
    await expect(signUpDialog.getByRole('button', { name: 'Sign up' })).toBeVisible();

    // 3. Enter a unique username in the Username field
    const usernameField = page.getByRole('textbox', { name: 'Username:' });
    const uniqueUsername = `testuser_${Date.now()}`;
    await usernameField.fill(uniqueUsername);
    await expect(usernameField).toHaveValue(uniqueUsername);

    // 4. Enter a valid password in the Password field
    const passwordField = page.getByRole('textbox', { name: 'Password:' });
    const password = 'password123';
    await passwordField.fill(password);
    await expect(passwordField).toHaveValue(password);

    // 5. Click the 'Sign up' button
    const signUpButton = signUpDialog.getByRole('button', { name: 'Sign up' });

    // set up dialog handler before the action that triggers it (Playwright best practice)
    page.once('dialog', dialog => {
      expect(dialog.message()).toContain('Sign up successful');
      dialog.accept();
    });

    await signUpButton.click();

    // 6. Click OK on the success alert and verify user is back on home page
    await expect(page).toHaveURL('https://demoblaze.com/');
    await expect(page.getByRole('heading', { level: 4 })).toBeVisible(); // About Us heading should be visible
  });
});