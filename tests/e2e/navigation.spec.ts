import { expect, test } from '@playwright/test';

test.describe('Navigation, Interactive Telemetry, Command Palette, and Static Assets', () => {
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
    await expect(page.getByText('42.88° N · 8.54° W').first()).toBeVisible();
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(externalRequests).toEqual([]);
  });

  test('switches Hero perspective switch (RRHH <-> IT) with accent transition, live clock, and IncidentFlow 4-step station', async ({
    page,
  }) => {
    await page.goto('/');

    // Hero segmented switch & dynamic accent state
    const chassis = page.locator('[data-hero-chassis]');
    const rrhhTab = page.locator('[data-hero-mode-tab="rrhh"]');
    const itTab = page.locator('[data-hero-mode-tab="it"]');
    const rrhhPanel = page.locator('[data-hero-mode-panel="rrhh"]');
    const itPanel = page.locator('[data-hero-mode-panel="it"]');

    await expect(chassis).toHaveAttribute('data-active-mode', 'rrhh');
    await expect(rrhhTab).toHaveAttribute('aria-selected', 'true');
    await expect(rrhhPanel).toHaveAttribute('aria-hidden', 'false');
    await expect(itPanel).toHaveAttribute('aria-hidden', 'true');

    await itTab.click();
    await expect(chassis).toHaveAttribute('data-active-mode', 'it');
    await expect(itTab).toHaveAttribute('aria-selected', 'true');
    await expect(itPanel).toHaveAttribute('aria-hidden', 'false');
    await expect(rrhhPanel).toHaveAttribute('aria-hidden', 'true');

    await itTab.press('ArrowLeft');
    await expect(chassis).toHaveAttribute('data-active-mode', 'rrhh');
    await expect(rrhhTab).toHaveAttribute('aria-selected', 'true');

    // Live Europe/Madrid clock renders HH:MM:SS
    await expect(page.locator('[data-live-madrid-clock]')).toHaveText(/^\d{2}:\d{2}:\d{2}$/);

    // IncidentFlow 4-step tactile station
    const comunicarTab = page.locator('[data-incident-tab="comunicar"]');
    const comunicarPanel = page.locator('[data-incident-panel="comunicar"]');
    const aislarPanel = page.locator('[data-incident-panel="aislar"]');

    await expect(aislarPanel).toBeVisible();
    await expect(comunicarPanel).toBeHidden();

    await comunicarTab.click();
    await expect(comunicarTab).toHaveAttribute('aria-selected', 'true');
    await expect(comunicarPanel).toBeVisible();
    await expect(aislarPanel).toBeHidden();

    await comunicarTab.press('End');
    await expect(page.locator('[data-incident-tab="documentar"]')).toHaveAttribute(
      'aria-selected',
      'true',
    );
    await expect(page.locator('[data-incident-panel="documentar"]')).toBeVisible();
  });

  test('opens Ctrl+K Command Palette with unique category headers, filters actions, and closes cleanly', async ({
    page,
  }) => {
    await page.goto('/');

    const dialog = page.locator('[data-command-dialog]');
    await expect(dialog).toBeHidden();

    await page.keyboard.press('Control+k');
    await expect(dialog).toBeVisible();

    const groupHeadings = page.locator('[data-cmd-group-heading]');
    await expect(groupHeadings).toHaveText(['Acciones rápidas', 'Navegación', 'Proyectos']);

    const input = page.locator('[data-cmd-input]');
    await expect(input).toBeFocused();
    await input.fill('Netwatch');

    const visibleGroups = page.locator('[data-cmd-group]:not([hidden])');
    await expect(visibleGroups).toHaveCount(1);
    await expect(visibleGroups.first()).toHaveAttribute('data-cmd-group', 'Proyectos');

    const visibleItems = page.locator('[data-cmd-item]:not([hidden])');
    await expect(visibleItems).toHaveCount(1);
    await expect(visibleItems.first()).toContainText('Netwatch');

    await page.locator('[data-cmd-close]').click();
    await expect(dialog).toBeHidden();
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

  test('operates all 4 Projects micro-demos (Netwatch, Halla, Chrome Extension, LogLens), Quick-View Drawer, HomeLab Rack, and Experience accordion', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. Netwatch 4-node live LAN console
    const printerNode = page.locator('[data-netwatch-node="printer-01"]');
    await printerNode.click();
    await expect(printerNode).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-nw-out-ip]')).toHaveText('192.168.1.210');
    await expect(page.locator('[data-nw-out-ports]')).toContainText('631 (IPP)');

    // 2. Halla community item quick selector
    const hallaItems = page.locator('[data-halla-item]:not([hidden])');
    await expect(hallaItems).toHaveCount(3);
    await page.locator('[data-halla-filter="donacion"]').click();
    await expect(hallaItems).toHaveCount(2);
    await page.locator('[data-halla-filter="solicitud"]').click();
    await expect(hallaItems).toHaveCount(1);
    await page.locator('[data-halla-filter="all"]').click();
    await expect(hallaItems).toHaveCount(3);

    // 3. Chrome Extension v1.1 popup interactive toggle
    const extFirstToggle = page.locator('[data-ext-toggle="context-action"]');
    await expect(extFirstToggle).toHaveAttribute('aria-checked', 'true');
    await extFirstToggle.click();
    await expect(extFirstToggle).toHaveAttribute('aria-checked', 'false');
    await expect(page.locator('[data-ext-status]')).toContainText('1 opción activa');

    // 4. LogLens live trace severity filter
    const allLogLines = page.locator('[data-loglens-line]:not([hidden])');
    await expect(allLogLines).toHaveCount(6);
    await page.locator('[data-loglens-filter="ERROR"]').click();
    await expect(allLogLines).toHaveCount(2);
    await page.locator('[data-loglens-filter="WARN"]').click();
    await expect(allLogLines).toHaveCount(2);
    await page.locator('[data-loglens-filter="ALL"]').click();
    await expect(allLogLines).toHaveCount(6);

    // 5. Quick-View Drawer focus trap & Escape close
    const drawer = page.locator('[data-quickview-dialog]');
    await expect(drawer).toBeHidden();
    const qvTrigger = page.locator('[data-open-quickview="netwatch"]');
    await qvTrigger.click();
    await expect(drawer).toBeVisible();
    await expect(page.locator('[data-quickview-panel="netwatch"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(qvTrigger).toBeFocused();

    // 6. Anodized HomeLab 4-Blade Rack + anchored SVG bus update
    const dockerBlade = page.locator('[data-rack-blade="containers"]');
    const dockerPanel = page.locator('[data-rack-panel="containers"]');
    const dualBootPanel = page.locator('[data-rack-panel="dual-boot"]');
    await expect(dualBootPanel).toBeVisible();
    await expect(dockerPanel).toBeHidden();
    await dockerBlade.click();
    await expect(dockerBlade).toHaveAttribute('aria-selected', 'true');
    await expect(dockerPanel).toBeVisible();
    await expect(dualBootPanel).toBeHidden();

    // 7. Experience accordion (Leroy Merlín open by default, Monbus expandable)
    const leroyPanel = page.locator('[data-exp-panel="leroy-merlin"]');
    const monbusTrigger = page.locator('[data-exp-trigger="monbus"]');
    const monbusPanel = page.locator('[data-exp-panel="monbus"]');
    await expect(leroyPanel).toBeVisible();
    await expect(monbusPanel).toBeHidden();
    await monbusTrigger.click();
    await expect(monbusTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(monbusPanel).toBeVisible();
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

  test('serves 1-page ATS /cv route, 1-page A4 PDF (<500 KB), robots.txt, and sitemap', async ({
    page,
    request,
  }) => {
    const cvPage = await page.goto('/cv');
    expect(cvPage?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Andrés González Fernández');
    await expect(
      page.getByText('Soporte Técnico IT · Sistemas, Redes y Desarrollo Web'),
    ).toBeVisible();

    const pdfRes = await request.get('/cv-andres-gonzalez.pdf');
    expect(pdfRes.status()).toBe(200);
    expect(pdfRes.headers()['content-type']).toContain('application/pdf');
    const pdfBytes = await pdfRes.body();
    expect(pdfBytes.byteLength).toBeGreaterThan(1000);
    expect(pdfBytes.byteLength).toBeLessThan(500 * 1024);

    const pdfRaw = pdfBytes.toString('latin1');
    expect(pdfRaw.slice(0, 8)).toContain('%PDF-');
    const pageMatches = pdfRaw.match(/\/Type\s*\/Page\b(?!s)/g) ?? [];
    expect(pageMatches.length).toBe(1);

    const robotsRes = await request.get('/robots.txt');
    expect(robotsRes.status()).toBe(200);
    expect(await robotsRes.text()).toContain('Sitemap: https://agonzalez.dev/sitemap-index.xml');

    const sitemapRes = await request.get('/sitemap-index.xml');
    expect(sitemapRes.status()).toBe(200);
  });
});
