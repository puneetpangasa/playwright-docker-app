import { test, expect } from '@playwright/test';

const uniqueEmail = `user${Date.now()}@example.com`;



test.describe('Registration Flow', () => {
  test('Successful registration redirects to login', async ({ page }) => {
    await page.goto('http://localhost:3000/register');

    await page.fill('[data-testid="username-input"]', uniqueEmail);
    await page.fill('[data-testid="password-input"]', 'StrongPass1');
    await page.fill('[data-testid="confirm-password-input"]', 'StrongPass1');
    await page.click('[data-testid="register-button"]');

    await expect(page).toHaveURL('http://localhost:3000/login');
  });

  test('Shows error for mismatched passwords', async ({ page }) => {
    await page.goto('http://localhost:3000/register');

    await page.fill('[data-testid="username-input"]', 'user@example.com');
    await page.fill('[data-testid="password-input"]', 'StrongPass1');
    await page.fill('[data-testid="confirm-password-input"]', 'WrongPass1');
    await page.click('[data-testid="register-button"]');

    const error = page.locator('[data-testid="error-message"]');
    await expect(error).toHaveText('Passwords do not match');
  });

  test('Shows error for weak password', async ({ page }) => {
    await page.goto('http://localhost:3000/register');

    await page.fill('[data-testid="username-input"]', 'user@example.com');
    await page.fill('[data-testid="password-input"]', 'weak');
    await page.fill('[data-testid="confirm-password-input"]', 'weak');
    await page.click('[data-testid="register-button"]');

    const error = page.locator('[data-testid="error-message"]');
    await expect(error).toHaveText('Password must be at least 8 characters and include uppercase, lowercase, and a number');
  });
});
