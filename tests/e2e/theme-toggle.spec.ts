import { expect, test } from '@playwright/test';

test.describe('Theme Toggle (Light-First v2.1 Anti-FOUC) and Responsive Mobile Navigation', () => {
  test('enforces Light-First default even under OS dark preference, toggles cleanly, and persists via agonzalez-theme-v2', async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.addInitScript(() => {
      // Simulate stale v1 key only if v2 key has not been set yet
      if (!localStorage.getItem('agonzalez-theme-v2')) {
        localStorage.setItem('theme', 'dark');
      }
    });
    await page.goto('/');

    const html = page.locator('html');
    await expect(html).not.toHaveClass(/dark/);

    const toggleButton = page.locator('[data-theme-toggle]').first();
    await expect(toggleButton).toHaveAttribute('aria-pressed', 'false');

    await toggleButton.click();
    await expect(html).toHaveClass(/dark/);
    await expect(toggleButton).toHaveAttribute('aria-pressed', 'true');

    const storedTheme = await page.evaluate(() => localStorage.getItem('agonzalez-theme-v2'));
    expect(storedTheme).toBe('dark');

    await page.reload();
    await expect(html).toHaveClass(/dark/);
    await expect(toggleButton).toHaveAttribute('aria-pressed', 'true');

    await toggleButton.click();
    await expect(html).not.toHaveClass(/dark/);
    expect(await page.evaluate(() => localStorage.getItem('agonzalez-theme-v2'))).toBe('light');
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
