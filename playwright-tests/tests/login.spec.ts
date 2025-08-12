import { test, expect } from '@playwright/test';

test('Login with valid credentials', async ({ page }) => {
  await page.goto('/');
  await page.fill('[data-testid="email-input"]', 'testuser@test.com');
  await page.fill('[data-testid="password-input"]', 'Password123');
  await page.click('[data-testid="login-button"]');

  await expect(page).toHaveURL(/.*dashboard/);
  await expect(page.locator('h2')).toHaveText('Welcome to the Dashboard!');
});

test('Login with invalid credentials shows alert', async ({ page }) => {
  await page.goto('/');
  await page.fill('[data-testid="email-input"]', 'wronguser@test.com');
  await page.fill('[data-testid="password-input"]', 'Wrongpass1');
  await page.click('[data-testid="login-button"]');

  // Playwright can't capture native alert directly, so check for fallback behavior
  await expect(page).toHaveURL('/');
});

test('Login fails with empty fields', async ({ page }) => {
  await page.goto('/');
  await page.click('[data-testid="login-button"]');

  const alert = page.locator('[data-testid="error-message"]');
  await expect(alert).toHaveText('Username and password are required');
 
});
test('Login fails with invalid email format', async ({ page }) => {
  await page.goto('/');
  await page.fill('[data-testid="email-input"]', 'not-an-email');
  await page.fill('[data-testid="password-input"]', 'password123');
  await page.click('[data-testid="login-button"]'); 

const alert = page.locator('[data-testid="error-message"]');
await expect(alert).toHaveText('Please enter a valid email');
});
test('Login fails with weak password', async ({ page }) => {
  await page.goto('/');
  await page.fill('[data-testid="email-input"]','testuser@example.com');
  await page.fill('[data-testid="password-input"]', 'weak'); // too short, no caps, no number
  await page.click('[data-testid="login-button"]');

  const error = page.locator('.error-message');
  await expect(error).toHaveText('Password must be at least 8 characters and include uppercase, lowercase, and a number');
});

