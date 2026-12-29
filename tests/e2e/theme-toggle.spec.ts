import { expect, test } from '@playwright/test';

test.describe('Theme Toggle (Anti-FOUC) and Responsive Mobile Navigation', () => {
  test('defaults to dark mode in dark preference, toggles to light, and persists across reloads without FOUC', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    const html = page.locator('html');
    await expect(html).toHaveClass(/dark/);

    const toggleButton = page.locator('[data-theme-toggle]').first();
    await expect(toggleButton).toHaveAttribute('aria-pressed', 'true');

    await toggleButton.click();
    await expect(html).not.toHaveClass(/dark/);
    await expect(toggleButton).toHaveAttribute('aria-pressed', 'false');

    const storedTheme = await page.evaluate(() => localStorage.getItem('theme'));
    expect(storedTheme).toBe('light');

    await page.reload();
    await expect(html).not.toHaveClass(/dark/);
    await expect(toggleButton).toHaveAttribute('aria-pressed', 'false');

    await toggleButton.click();
    await expect(html).toHaveClass(/dark/);
    expect(await page.evaluate(() => localStorage.getItem('theme'))).toBe('dark');
  });

  test('opens mobile navigation menu and closes cleanly on Escape restoring focus', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');

    const menuButton = page.locator('[data-mobile-menu-button]');
    const menuPanel = page.locator('[data-mobile-menu-panel]');

    await expect(menuButton).toBeVisible();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuPanel).toBeHidden();

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(menuPanel).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await expect(menuPanel).toBeHidden();
    await expect(menuButton).toBeFocused();
  });
});
