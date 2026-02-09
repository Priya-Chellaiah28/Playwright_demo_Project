// spec: specs/demoblaze-test-plan.md
// seed: tests/seed.spec.js

import { test, expect } from '@playwright/test';

test.describe('Sign In (Log In) Functionality', () => {
  test('Valid Log In with Correct Credentials', async ({ page }) => {
    // 1. Navigate to https://demoblaze.com/
    await page.goto('https://demoblaze.com/');
    
    // Verify home page loads successfully
    await expect(page).toHaveTitle('STORE');

    // 2. Click on 'Log in' link in the navigation menu
    await page.getByRole('link', { name: 'Log in' }).click();
    
    // Verify log in modal dialog appears with required elements
    const logInDialog = page.getByRole('dialog', { name: 'Log in' });
    await expect(logInDialog).toBeVisible();
    await expect(logInDialog.getByRole('heading', { level: 5 })).toContainText('Log in');
    await expect(logInDialog.locator('#loginusername')).toBeVisible();
    await expect(logInDialog.locator('#loginpassword')).toBeVisible();
    // target the close icon by aria-label to avoid matching the footer 'Close' button
    await expect(logInDialog.getByLabel('Close')).toBeVisible();
    await expect(logInDialog.getByRole('button', { name: 'Log in' })).toBeVisible();

    // 3. Enter a valid registered username in the Username field
    const usernameField = page.locator('#loginusername');
    const testUsername = 'newuser20260209';
    await usernameField.fill(testUsername);
    await expect(usernameField).toHaveValue(testUsername);

    // 4. Enter the correct password for that username in the Password field
    const passwordField = page.locator('#loginpassword');
    const testPassword = 'password123';
    await passwordField.fill(testPassword);
    await expect(passwordField).toHaveValue(testPassword);

    // 5. Click the 'Log in' button
    const logInButton = logInDialog.getByRole('button', { name: 'Log in' });
    await logInButton.click();
    
    // Wait for modal to close and login to complete
    await expect(logInDialog).not.toBeVisible();

    // 6. Verify user is logged in and viewing the home page
    // Verify 'Welcome' text or logged-in user indication appears in navigation
    await expect(page).toHaveURL('https://demoblaze.com/');
    
    // Check for Welcome message with username in navigation
    await expect(page.getByRole('link', { name: /Welcome newuser20260209/ })).toBeVisible();
    
    // Verify Log out link is visible (indicating successful login)
    await expect(page.getByRole('link', { name: 'Log out' })).toBeVisible();
  });
});