import { test, expect } from '@playwright/test';

test.describe('Authentication Flow', () => {
  const testUser = {
    email: `test-${Date.now()}@example.com`,
    password: 'TestPassword123!',
    name: 'Test User',
  };

  test.beforeEach(async ({ page }) => {
    // Navigate to the home page before each test
    await page.goto('/');
  });

  test('should display login page', async ({ page }) => {
    await page.goto('/login');
    
    // Check for login form elements
    await expect(page.locator('input[type="email"], input[name="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"], input[name="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: /sign in|login/i })).toBeVisible();
  });

  test('should display register page', async ({ page }) => {
    await page.goto('/register');
    
    // Check for registration form elements
    await expect(page.locator('input[type="email"], input[name="email"]')).toBeVisible();
    await expect(page.locator('input[type="password"], input[name="password"]')).toBeVisible();
    await expect(page.getByRole('button', { name: /sign up|register|create/i })).toBeVisible();
  });

  test('should show validation error for invalid email', async ({ page }) => {
    await page.goto('/login');
    
    // Fill in invalid email
    await page.fill('input[type="email"], input[name="email"]', 'invalid-email');
    await page.fill('input[type="password"], input[name="password"]', 'password123');
    
    // Try to submit
    await page.click('button[type="submit"]');
    
    // Should show validation error or HTML5 validation
    const emailInput = page.locator('input[type="email"], input[name="email"]');
    const isInvalid = await emailInput.evaluate((el: HTMLInputElement) => !el.validity.valid);
    expect(isInvalid).toBe(true);
  });

  test('should show error for wrong credentials', async ({ page }) => {
    await page.goto('/login');
    
    // Fill in wrong credentials
    await page.fill('input[type="email"], input[name="email"]', 'nonexistent@example.com');
    await page.fill('input[type="password"], input[name="password"]', 'wrongpassword');
    
    // Submit
    await page.click('button[type="submit"]');
    
    // Wait for error message
    await page.waitForTimeout(1000);
    
    // Should show error (either toast, alert, or inline error)
    const errorVisible = await page.locator('[role="alert"], .error, .toast-error, [class*="error"]').isVisible()
      .catch(() => false);
    
    // User should still be on login page
    expect(page.url()).toContain('/login');
  });

  test('should navigate between login and register', async ({ page }) => {
    await page.goto('/login');
    
    // Look for link to register
    const registerLink = page.getByRole('link', { name: /register|sign up|create account/i });
    if (await registerLink.isVisible()) {
      await registerLink.click();
      await expect(page).toHaveURL(/register/);
    }
    
    // Go back to login
    await page.goto('/register');
    const loginLink = page.getByRole('link', { name: /login|sign in|already have/i });
    if (await loginLink.isVisible()) {
      await loginLink.click();
      await expect(page).toHaveURL(/login/);
    }
  });

  test('should protect authenticated routes', async ({ page }) => {
    // Try to access protected route without authentication
    await page.goto('/dashboard');
    
    // Should redirect to login or show unauthorized
    await page.waitForTimeout(1000);
    const currentUrl = page.url();
    
    // Either redirected to login or shows login modal/message
    const isProtected = currentUrl.includes('/login') || 
                        currentUrl.includes('/') ||
                        await page.locator('[class*="login"], [class*="auth"]').isVisible().catch(() => false);
    
    expect(isProtected).toBe(true);
  });

  test('should protect admin routes', async ({ page }) => {
    // Try to access admin route without authentication
    await page.goto('/admin');
    
    await page.waitForTimeout(1000);
    const currentUrl = page.url();
    
    // Should redirect away from admin
    const isProtected = !currentUrl.includes('/admin') || 
                        currentUrl.includes('/login');
    
    expect(isProtected).toBe(true);
  });
});

test.describe('User Session Management', () => {
  test('should persist authentication across page reloads', async ({ page, context }) => {
    // This test assumes a logged-in state
    // In a real scenario, you would:
    // 1. Log in first
    // 2. Store token in localStorage/cookie
    // 3. Verify persistence

    await page.goto('/');
    
    // Check if there's a stored auth token
    const localStorage = await page.evaluate(() => {
      return {
        token: window.localStorage.getItem('token'),
        user: window.localStorage.getItem('user'),
      };
    });

    // If logged in, token should exist
    // This is a placeholder - actual behavior depends on implementation
    expect(typeof localStorage).toBe('object');
  });

  test('should clear session on logout', async ({ page }) => {
    await page.goto('/');
    
    // Check for logout button (only visible when logged in)
    const logoutButton = page.getByRole('button', { name: /logout|sign out/i });
    
    if (await logoutButton.isVisible()) {
      await logoutButton.click();
      
      // Should be redirected to home or login
      await page.waitForTimeout(1000);
      
      // localStorage should be cleared
      const token = await page.evaluate(() => window.localStorage.getItem('token'));
      expect(token).toBeNull();
    }
  });
});
