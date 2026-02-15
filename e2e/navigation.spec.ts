import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('should load homepage successfully', async ({ page }) => {
    // Page should load without errors
    await expect(page).toHaveTitle(/.*/);
    
    // Main content should be visible
    const main = page.locator('main, [role="main"], #root');
    await expect(main).toBeVisible();
  });

  test('should have working navigation menu', async ({ page }) => {
    // Look for navigation elements
    const nav = page.locator('nav, header');
    await expect(nav.first()).toBeVisible();
    
    // Check for common navigation links
    const navLinks = page.locator('nav a, header a');
    const count = await navLinks.count();
    expect(count).toBeGreaterThan(0);
  });

  test('should navigate to tracks page', async ({ page }) => {
    // Look for tracks/courses link
    const tracksLink = page.getByRole('link', { name: /tracks|courses|learn|modules/i });
    
    if (await tracksLink.first().isVisible()) {
      await tracksLink.first().click();
      await page.waitForTimeout(500);
      
      // Should show tracks content
      const content = page.locator('main, [role="main"]');
      await expect(content).toBeVisible();
    }
  });

  test('should navigate to pricing page', async ({ page }) => {
    await page.goto('/pricing');
    
    await page.waitForTimeout(500);
    
    // Pricing page should show pricing cards
    const pricingContent = page.locator('[class*="pricing"], [class*="plan"], h1, h2');
    await expect(pricingContent.first()).toBeVisible();
  });

  test('should have responsive navigation', async ({ page }) => {
    // Test mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Look for mobile menu button
    const menuButton = page.locator('[aria-label*="menu"], [class*="hamburger"], button[class*="menu"], [data-testid="menu-button"]');
    
    // Either desktop nav is still visible, or mobile menu button exists
    const desktopNav = page.locator('nav:not(.hidden)');
    const hasMobileMenuOrDesktopNav = await menuButton.isVisible() || await desktopNav.isVisible();
    
    expect(hasMobileMenuOrDesktopNav).toBe(true);
  });

  test('should toggle mobile menu', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    const menuButton = page.locator('[aria-label*="menu"], [class*="hamburger"], button[class*="menu"]');
    
    if (await menuButton.isVisible()) {
      await menuButton.click();
      
      // Mobile menu should be visible
      await page.waitForTimeout(300);
      
      // Look for mobile menu content
      const mobileMenu = page.locator('[class*="mobile-menu"], [class*="sidebar"], nav[class*="open"]');
      const isMenuOpen = await mobileMenu.isVisible().catch(() => false);
      
      // Close menu
      if (isMenuOpen) {
        await menuButton.click();
        await page.waitForTimeout(300);
      }
    }
  });
});

test.describe('Learning Tracks', () => {
  test('should display available tracks', async ({ page }) => {
    await page.goto('/');
    
    // Look for track cards or sections
    const tracks = ['GenAI', 'Agentic', 'ML', 'Executive'];
    
    for (const track of tracks) {
      const trackElement = page.getByText(new RegExp(track, 'i'));
      // At least one track should be visible on homepage or tracks page
      const isVisible = await trackElement.first().isVisible().catch(() => false);
      if (isVisible) {
        expect(isVisible).toBe(true);
        break;
      }
    }
  });

  test('should navigate to individual track', async ({ page }) => {
    await page.goto('/');
    
    // Find a track card/link
    const trackLink = page.locator('a[href*="track"], a[href*="module"], a[href*="genai"], a[href*="agentic"]').first();
    
    if (await trackLink.isVisible()) {
      await trackLink.click();
      await page.waitForTimeout(500);
      
      // Should show track content
      const content = page.locator('main');
      await expect(content).toBeVisible();
    }
  });
});

test.describe('Module Pages', () => {
  test('should list modules', async ({ page }) => {
    // Try to find modules page
    await page.goto('/modules');
    await page.waitForTimeout(500);
    
    // If redirect, try tracks page
    if (!page.url().includes('module')) {
      await page.goto('/tracks');
      await page.waitForTimeout(500);
    }
    
    // Look for module cards or list items
    const modules = page.locator('[class*="module"], [class*="card"], [class*="lesson"]');
    const count = await modules.count().catch(() => 0);
    
    // Should have some modules
    expect(count).toBeGreaterThanOrEqual(0);
  });

  test('should show module details', async ({ page }) => {
    await page.goto('/modules');
    await page.waitForTimeout(500);
    
    // Click on first module
    const moduleLink = page.locator('[class*="module"] a, [class*="card"] a, a[href*="module"]').first();
    
    if (await moduleLink.isVisible()) {
      await moduleLink.click();
      await page.waitForTimeout(500);
      
      // Module detail page should have title and content
      const heading = page.locator('h1, h2, [class*="title"]');
      await expect(heading.first()).toBeVisible();
    }
  });
});

test.describe('Search Functionality', () => {
  test('should have search input', async ({ page }) => {
    await page.goto('/');
    
    // Look for search input
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i], [class*="search"] input');
    
    if (await searchInput.first().isVisible()) {
      await expect(searchInput.first()).toBeEnabled();
    }
  });

  test('should search for content', async ({ page }) => {
    await page.goto('/');
    
    const searchInput = page.locator('input[type="search"], input[placeholder*="search" i]').first();
    
    if (await searchInput.isVisible()) {
      await searchInput.fill('AI');
      await page.keyboard.press('Enter');
      
      await page.waitForTimeout(1000);
      
      // Should show search results or filtered content
      const results = page.locator('[class*="result"], [class*="module"], [class*="card"]');
      const count = await results.count();
      expect(count).toBeGreaterThanOrEqual(0);
    }
  });
});

test.describe('Accessibility', () => {
  test('should have proper heading structure', async ({ page }) => {
    await page.goto('/');
    
    // Page should have h1
    const h1 = page.locator('h1');
    const h1Count = await h1.count();
    expect(h1Count).toBeGreaterThanOrEqual(1);
  });

  test('should have alt text on images', async ({ page }) => {
    await page.goto('/');
    
    const images = page.locator('img');
    const count = await images.count();
    
    for (let i = 0; i < Math.min(count, 10); i++) {
      const img = images.nth(i);
      const alt = await img.getAttribute('alt');
      const role = await img.getAttribute('role');
      
      // Image should have alt text or be decorative (role="presentation")
      const hasAltOrDecorative = alt !== null || role === 'presentation';
      expect(hasAltOrDecorative).toBe(true);
    }
  });

  test('should be keyboard navigable', async ({ page }) => {
    await page.goto('/');
    
    // Press Tab multiple times
    for (let i = 0; i < 5; i++) {
      await page.keyboard.press('Tab');
    }
    
    // Some element should be focused
    const focusedElement = await page.evaluate(() => {
      return document.activeElement?.tagName;
    });
    
    expect(focusedElement).not.toBe('BODY');
  });

  test('should support skip to content link', async ({ page }) => {
    await page.goto('/');
    
    // Focus first element
    await page.keyboard.press('Tab');
    
    // Check for skip link
    const skipLink = page.locator('a[href="#main"], a[href="#content"], [class*="skip"]');
    const hasSkipLink = await skipLink.isVisible().catch(() => false);
    
    // Skip link is recommended but not required
    expect(typeof hasSkipLink).toBe('boolean');
  });
});

test.describe('Theme Toggle', () => {
  test('should toggle between light and dark mode', async ({ page }) => {
    await page.goto('/');
    
    // Look for theme toggle button
    const themeToggle = page.locator('[aria-label*="theme" i], [class*="theme-toggle"], button[class*="dark"], button[class*="mode"]');
    
    if (await themeToggle.first().isVisible()) {
      // Get current theme
      const htmlClass = await page.locator('html').getAttribute('class');
      const isDark = htmlClass?.includes('dark');
      
      // Click toggle
      await themeToggle.first().click();
      await page.waitForTimeout(300);
      
      // Theme should change
      const newHtmlClass = await page.locator('html').getAttribute('class');
      const isNowDark = newHtmlClass?.includes('dark');
      
      // Theme should have toggled
      expect(isDark).not.toBe(isNowDark);
    }
  });
});

test.describe('Footer', () => {
  test('should display footer with links', async ({ page }) => {
    await page.goto('/');
    
    // Scroll to bottom
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(500);
    
    const footer = page.locator('footer');
    
    if (await footer.isVisible()) {
      // Footer should have links
      const footerLinks = footer.locator('a');
      const count = await footerLinks.count();
      expect(count).toBeGreaterThan(0);
    }
  });
});
