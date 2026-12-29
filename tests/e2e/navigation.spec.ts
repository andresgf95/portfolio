import { expect, test } from '@playwright/test';

test.describe('Navigation, Project Filtering, and Static Assets', () => {
  test('loads home page with zero console/page errors and zero external third-party requests', async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    const externalRequests: string[] = [];

    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        consoleErrors.push(msg.text());
      }
    });

    page.on('pageerror', (err) => {
      pageErrors.push(err.message);
    });

    page.on('request', (req) => {
      const url = new URL(req.url());
      if (url.protocol.startsWith('http') && url.hostname !== '127.0.0.1') {
        externalRequests.push(req.url());
      }
    });

    const response = await page.goto('/');
    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Andrés González');
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(externalRequests).toEqual([]);
  });

  test('filters project case studies dynamically by technical category (RF-02)', async ({
    page,
  }) => {
    await page.goto('/');

    const visibleCards = page.locator('[data-project-card]:not([hidden])');
    await expect(visibleCards).toHaveCount(4);

    const networkFilter = page.locator('[data-project-filter="sistemas-redes"]');
    await networkFilter.click();
    await expect(networkFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleCards).toHaveCount(1);
    await expect(visibleCards.first()).toContainText('Netwatch');

    const webFilter = page.locator('[data-project-filter="desarrollo-web"]');
    await webFilter.click();
    await expect(webFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleCards).toHaveCount(2);

    const automationFilter = page.locator('[data-project-filter="automatizacion"]');
    await automationFilter.click();
    await expect(automationFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleCards).toHaveCount(1);
    await expect(visibleCards.first()).toContainText('LogLens');

    const allFilter = page.locator('[data-project-filter="all"]');
    await allFilter.click();
    await expect(visibleCards).toHaveCount(4);
  });

  test('navigates across dynamic case study pages and sequential links', async ({ page }) => {
    await page.goto('/proyectos/netwatch');
    await expect(page.locator('h1')).toContainText('Netwatch');
    await expect(page.getByText('Problema detectado')).toBeVisible();
    await expect(page.getByText('Solución aplicada')).toBeVisible();

    await page.getByRole('link', { name: /Siguiente caso/i }).click();
    await expect(page).toHaveURL(/\/proyectos\/halla$/);
    await expect(page.locator('h1')).toContainText('Halla');
  });

  test('serves printable /cv route, ATS PDF download, robots.txt, and sitemap', async ({
    page,
    request,
  }) => {
    const cvPage = await page.goto('/cv');
    expect(cvPage?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Andrés González Fernández');

    const pdfRes = await request.get('/cv-andres-gonzalez.pdf');
    expect(pdfRes.status()).toBe(200);
    expect(pdfRes.headers()['content-type']).toContain('application/pdf');
    const pdfBytes = await pdfRes.body();
    expect(pdfBytes.byteLength).toBeGreaterThan(1000);
    expect(pdfBytes.byteLength).toBeLessThan(1_048_576);
    expect(pdfBytes.subarray(0, 8).toString('ascii')).toContain('%PDF-1.4');

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain('Sitemap: https://agonzalez.dev/sitemap-index.xml');

    const sitemapRes = await request.get('/sitemap-index.xml');
    expect(sitemapRes.status()).toBe(200);
  });
});
