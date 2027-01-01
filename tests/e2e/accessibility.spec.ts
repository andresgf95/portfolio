import { brotliCompressSync, constants as zlibConstants } from 'node:zlib';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const auditedRoutes = [
  '/',
  '/proyectos/systemdcraft',
  '/proyectos/loglens',
  '/proyectos/netwatch',
  '/proyectos/contextxray',
  '/proyectos/convertit',
  '/proyectos/tasora',
  '/proyectos/cv-builder',
  '/cv',
  '/404',
] as const;

test.describe('WCAG 2.1 AA Accessibility, SEO Metadata, and Performance Budgets', () => {
  for (const route of auditedRoutes) {
    test(`passes Axe WCAG 2.1 A/AA audit on ${route} in Light-First default and Dark themes`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme: 'dark' });
      await page.goto(route);
      await expect(page.locator('html')).not.toHaveClass(/dark/);

      const lightResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(lightResults.violations).toEqual([]);

      await page.locator('[data-theme-toggle]').first().click();
      await expect(page.locator('html')).toHaveClass(/dark/);

      const darkResults = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      expect(darkResults.violations).toEqual([]);
    });
  }

  test('mounts zero iframes on /, meets < 150 KB Edge transfer budget (RNF-02), keyboard skip-link, and zero-CLS images', async ({
    page,
  }) => {
    const responseTasks: Promise<number>[] = [];

    page.on('response', (response) => {
      const url = new URL(response.url());
      if (url.hostname !== '127.0.0.1') return;

      responseTasks.push(
        (async () => {
          try {
            const rawBody = await response.body();
            const contentType = response.headers()['content-type'] ?? '';
            const isCompressibleText =
              contentType.includes('text/') ||
              contentType.includes('application/javascript') ||
              contentType.includes('application/json') ||
              contentType.includes('image/svg+xml');

            if (isCompressibleText) {
              const compressed = brotliCompressSync(rawBody, {
                params: { [zlibConstants.BROTLI_PARAM_QUALITY]: 6 },
              });
              return compressed.byteLength;
            }
            return rawBody.byteLength;
          } catch {
            return 0;
          }
        })(),
      );
    });

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    // v2.2 guardrail: strictly 0 iframes on landing page initial load
    await expect(page.locator('iframe')).toHaveCount(0);

    const sizes = await Promise.all(responseTasks);
    const totalEdgeBytes = sizes.reduce((acc, size) => acc + size, 0);

    // RNF-02: Initial landing page network transfer strictly < 150 KB (153,600 bytes)
    expect(totalEdgeBytes).toBeGreaterThan(20_000);
    expect(totalEdgeBytes).toBeLessThan(150 * 1024);

    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'Saltar al contenido principal' });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toHaveAttribute('href', '#main-content');

    // Zero-CLS check: all images have explicit numeric width & height
    const images = page.locator('img');
    const imgCount = await images.count();
    expect(imgCount).toBeGreaterThan(0);

    for (let i = 0; i < imgCount; i += 1) {
      const img = images.nth(i);
      const width = await img.getAttribute('width');
      const height = await img.getAttribute('height');
      const alt = await img.getAttribute('alt');
      expect(Number(width)).toBeGreaterThan(0);
      expect(Number(height)).toBeGreaterThan(0);
      expect((alt ?? '').trim().length).toBeGreaterThan(10);
    }

    // Hero LCP priority check
    const heroImg = images.first();
    await expect(heroImg).toHaveAttribute('loading', 'eager');
    await expect(heroImg).toHaveAttribute('fetchpriority', 'high');
  });

  test('enforces semantic SEO, JSON-LD Person schema, and personal privacy rules on andresgf.dev', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://andresgf.dev/',
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://andresgf.dev/og-default.png',
    );

    const jsonLdRaw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLdRaw).toBeTruthy();
    const jsonLd = JSON.parse(jsonLdRaw ?? '{}') as Record<string, unknown>;
    expect(jsonLd['@type']).toBe('Person');
    expect(jsonLd['name']).toBe('Andrés González Fernández');

    const bodyText = (await page.locator('body').textContent()) ?? '';
    expect(bodyText).not.toMatch(/\bTIC\b/);
    expect(bodyText).not.toMatch(/\+34\s*\d{3}/);
  });
});
