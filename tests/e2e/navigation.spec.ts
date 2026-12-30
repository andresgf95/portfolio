import { expect, test } from '@playwright/test';

const privateProjectSlugs = ['netwatch', 'convertit', 'tasora', 'cv-builder'] as const;

test.describe('Navigation, Native Micro-Tools (v2.2), Sandbox & Privacy Guardrails', () => {
  test('loads home page with zero iframes, zero console/page errors, and zero external third-party requests', async ({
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
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.getByText('42.88° N · 8.54° W').first()).toBeVisible();
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
    expect(externalRequests).toEqual([]);
  });

  test('switches Hero perspective switch (RRHH <-> IT) with accent transition, live clock, and IncidentFlow 4-step station', async ({
    page,
  }) => {
    await page.goto('/');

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

    await expect(page.locator('[data-live-madrid-clock]')).toHaveText(/^\d{2}:\d{2}:\d{2}$/);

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

  test('opens Ctrl+K Command Palette indexing all 6 real projects automatically', async ({
    page,
  }) => {
    await page.goto('/');

    const dialog = page.locator('[data-command-dialog]');
    await expect(dialog).toBeHidden();

    await page.keyboard.press('Control+k');
    await expect(dialog).toBeVisible();

    const groupHeadings = page.locator('[data-cmd-group-heading]');
    await expect(groupHeadings).toHaveText(['Acciones rápidas', 'Navegación', 'Proyectos']);

    const projectItems = page.locator('[data-cmd-group="Proyectos"] [data-cmd-item]');
    await expect(projectItems).toHaveCount(6);

    const input = page.locator('[data-cmd-input]');
    await expect(input).toBeFocused();

    for (const expectedName of [
      'SystemdCraft',
      'LogLens',
      'Netwatch',
      'Convertit',
      'Tasora',
      'CV Builder',
    ]) {
      await input.fill(expectedName);
      const visibleItems = page.locator('[data-cmd-item]:not([hidden])');
      await expect(visibleItems.first()).toContainText(expectedName);
    }

    await page.locator('[data-cmd-close]').click();
    await expect(dialog).toBeHidden();
  });

  test('filters the 6 real project cards dynamically by technical category', async ({ page }) => {
    await page.goto('/');

    const visibleCards = page.locator('[data-project-card]:not([hidden])');
    await expect(visibleCards).toHaveCount(6);

    const systemsFilter = page.locator('[data-project-filter="sistemas-redes"]');
    await systemsFilter.click();
    await expect(systemsFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleCards).toHaveCount(3);

    const webFilter = page.locator('[data-project-filter="desarrollo-web"]');
    await webFilter.click();
    await expect(webFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleCards).toHaveCount(2);

    const utilsFilter = page.locator('[data-project-filter="utilidades-it"]');
    await utilsFilter.click();
    await expect(utilsFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(visibleCards).toHaveCount(1);
    await expect(visibleCards.first()).toContainText('Convertit');

    const allFilter = page.locator('[data-project-filter="all"]');
    await allFilter.click();
    await expect(visibleCards).toHaveCount(6);
  });

  test('operates SystemdCraft Mini-Builder, LogLens Anonymizer/Regex Inspector, Netwatch LAN console, Quick-View Drawer, HomeLab Rack, and Experience accordion', async ({
    page,
  }) => {
    await page.goto('/');

    // 1. SystemdCraft Mini-Builder: preset switch + hardening switches recalculate score 60/100 -> 95/100 & update [Service]
    const sdScore = page.locator('[data-systemd-score]');
    const sdOutput = page.locator('[data-systemd-output]');
    await expect(sdScore).toHaveText('60/100');
    await expect(sdOutput).toContainText('/usr/bin/python3');

    const nodePreset = page.locator('[data-systemd-preset="node"]');
    await nodePreset.click();
    await expect(nodePreset).toHaveAttribute('aria-pressed', 'true');
    await expect(sdOutput).toContainText('ExecStart=/usr/bin/node /srv/app/worker.mjs');
    await expect(sdOutput).toContainText('User=www-data');

    const protectSystemToggle = page.locator('[data-systemd-toggle="protect-system"]');
    await protectSystemToggle.click();
    await expect(protectSystemToggle).toHaveAttribute('aria-checked', 'true');
    await expect(sdScore).toHaveText('75/100');
    await expect(sdOutput).toContainText('ProtectSystem=strict');

    await page.locator('[data-systemd-toggle="no-new-privs"]').click();
    await page.locator('[data-systemd-toggle="private-tmp"]').click();
    await expect(sdScore).toHaveText('95/100');
    await expect(sdOutput).toContainText('NoNewPrivileges=true');
    await expect(sdOutput).toContainText('PrivateTmp=true');

    // 2. LogLens Mini-Inspector: severity filter + search/regex + live anonymization of IPs, emails, and /home paths
    const visibleLogLines = page.locator('[data-loglens-line]:not([hidden])');
    await expect(visibleLogLines).toHaveCount(6);
    await expect(page.locator('[data-loglens-list]')).toContainText('192.168.1.210');
    await expect(page.locator('[data-loglens-list]')).toContainText('alertas.it@empresa.local');
    await expect(page.locator('[data-loglens-list]')).toContainText('/home/andres/backups');

    const anonSwitch = page.locator('[data-loglens-anonymize]');
    await expect(anonSwitch).toHaveAttribute('aria-checked', 'false');
    await anonSwitch.click();
    await expect(anonSwitch).toHaveAttribute('aria-checked', 'true');

    await expect(page.locator('[data-loglens-list]')).not.toContainText('192.168.1.210');
    await expect(page.locator('[data-loglens-list]')).not.toContainText('alertas.it@empresa.local');
    await expect(page.locator('[data-loglens-list]')).not.toContainText('/home/andres/backups');
    await expect(page.locator('[data-loglens-list]')).toContainText('[REDACTED_IP]');
    await expect(page.locator('[data-loglens-list]')).toContainText('[REDACTED_EMAIL]');
    await expect(page.locator('[data-loglens-list]')).toContainText('[REDACTED_PATH]');

    await page.locator('[data-loglens-filter="ERROR"]').click();
    await expect(visibleLogLines).toHaveCount(2);

    const logSearch = page.locator('[data-loglens-search]');
    await logSearch.fill('postfix');
    await expect(visibleLogLines).toHaveCount(1);
    await logSearch.fill('');
    await page.locator('[data-loglens-filter="ALL"]').click();
    await expect(visibleLogLines).toHaveCount(6);

    // 3. Netwatch 4-node live LAN console
    const printerNode = page.locator('[data-netwatch-node="printer-01"]');
    await printerNode.click();
    await expect(printerNode).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-nw-out-ip]')).toHaveText('192.168.1.210');
    await expect(page.locator('[data-nw-out-ports]')).toContainText('631 (IPP)');

    // 4. Quick-View Drawer focus trap & Escape close
    const drawer = page.locator('[data-quickview-dialog]');
    await expect(drawer).toBeHidden();
    const qvTrigger = page.locator('[data-open-quickview="systemdcraft"]');
    await qvTrigger.click();
    await expect(drawer).toBeVisible();
    await expect(page.locator('[data-quickview-panel="systemdcraft"]')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(drawer).toBeHidden();
    await expect(qvTrigger).toBeFocused();

    // 5. HomeLab Rack & Experience Accordion
    const dockerBlade = page.locator('[data-rack-blade="containers"]');
    await dockerBlade.click();
    await expect(dockerBlade).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-rack-panel="containers"]')).toBeVisible();

    const monbusTrigger = page.locator('[data-exp-trigger="monbus"]');
    await monbusTrigger.click();
    await expect(monbusTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('[data-exp-panel="monbus"]')).toBeVisible();
  });

  test('enforces strict repository privacy: no private project exposes github.com links on cards, Quick-View panels, or detail pages, and aligns v2.2 Bento ergonomics', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto('/');

    // 1. Desktop filter bar stays strictly on a single horizontal row
    const filterBtns = page.locator('[data-project-filter]');
    await expect(filterBtns).toHaveCount(4);
    const firstFilterBox = await filterBtns.first().boundingBox();
    expect(firstFilterBox).not.toBeNull();
    for (let i = 1; i < 4; i += 1) {
      const box = await filterBtns.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(Math.abs((box?.y ?? 0) - (firstFilterBox?.y ?? 0))).toBeLessThanOrEqual(2);
    }

    // 2. SystemdCraft switches have full title attributes and zero text truncation
    const sdToggleButtons = page.locator('[data-systemd-toggle]');
    await expect(sdToggleButtons).toHaveCount(3);
    for (let i = 0; i < 3; i += 1) {
      const btn = sdToggleButtons.nth(i);
      const titleAttr = await btn.getAttribute('title');
      expect((titleAttr ?? '').length).toBeGreaterThan(15);
      const isTruncated = await btn
        .locator('[data-sd-label]')
        .evaluate((el) => el.scrollWidth > el.clientWidth);
      expect(isTruncated).toBe(false);
    }

    // 3. Convertit, Tasora & CV Builder limit stack chips to 3 and align bottom CTAs
    const showcaseStacks = page.locator('[data-showcase-stack]');
    await expect(showcaseStacks).toHaveCount(3);
    for (let i = 0; i < 3; i += 1) {
      const chipCount = await showcaseStacks.nth(i).locator('li').count();
      expect(chipCount).toBeLessThanOrEqual(3);
    }

    const showcaseCtas = page.locator('[data-showcase-ctas]');
    await expect(showcaseCtas).toHaveCount(3);
    const firstCtaBox = await showcaseCtas.first().boundingBox();
    expect(firstCtaBox).not.toBeNull();
    for (let i = 1; i < 3; i += 1) {
      const box = await showcaseCtas.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(Math.abs((box?.y ?? 0) - (firstCtaBox?.y ?? 0))).toBeLessThanOrEqual(2);
    }

    // 4. Zero github.com links in private project cards, Quick-View panels, and detail pages
    const privateCards = page.locator('[data-project-card][data-project-visibility="private"]');
    await expect(privateCards).toHaveCount(4);
    await expect(privateCards.locator('a[href*="github.com"]')).toHaveCount(0);

    const privateQuickPanels = page.locator(
      '[data-quickview-panel][data-project-visibility="private"]',
    );
    await expect(privateQuickPanels).toHaveCount(4);
    await expect(privateQuickPanels.locator('a[href*="github.com"]')).toHaveCount(0);

    for (const slug of privateProjectSlugs) {
      await page.goto(`/proyectos/${slug}`);
      const detailArticle = page.locator('[data-project-detail]');
      await expect(detailArticle).toHaveAttribute('data-project-visibility', 'private');
      await expect(detailArticle.locator('a[href*="github.com"]')).toHaveCount(0);
    }
  });

  test('mounts LiveDemoSandbox iframe strictly on click for embeddable projects and renders external launch card when embeddable is false', async ({
    page,
  }) => {
    await page.route('https://andresgf95.github.io/**', async (route) => {
      await route.fulfill({
        status: 200,
        contentType: 'text/html; charset=utf-8',
        body: '<!doctype html><html lang="es"><title>SystemdCraft Mock</title><body>SystemdCraft</body></html>',
      });
    });

    // Embeddable project: SystemdCraft
    await page.goto('/proyectos/systemdcraft');
    await expect(page.locator('iframe')).toHaveCount(0);

    const mountBtn = page.locator('[data-sandbox-mount]');
    await expect(mountBtn).toBeVisible();
    await mountBtn.click();

    const iframe = page.locator('iframe');
    await expect(iframe).toHaveCount(1);
    await expect(iframe).toHaveAttribute(
      'sandbox',
      'allow-scripts allow-same-origin allow-forms allow-downloads',
    );
    await expect(iframe).toHaveAttribute('loading', 'lazy');
    await expect(iframe).toHaveAttribute('referrerpolicy', 'no-referrer');

    await page.locator('[data-sandbox-close]').click();
    await expect(page.locator('iframe')).toHaveCount(0);

    // Non-embeddable project (X-Frame-Options: DENY): Convertit
    await page.goto('/proyectos/convertit');
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.locator('[data-sandbox-mount]')).toHaveCount(0);
    await expect(page.locator('[data-sandbox-external]')).toBeVisible();
  });

  test('serves synchronized 1-page ATS /cv route (with SystemdCraft, Netwatch Python, Convertit, andresgf.dev, and no Halla), 1-page A4 PDF (<500 KB), robots.txt, and sitemap', async ({
    page,
    request,
  }) => {
    const cvPage = await page.goto('/cv');
    expect(cvPage?.status()).toBe(200);
    await expect(page.locator('h1')).toHaveText('Andrés González Fernández');

    const cvSheetText = (await page.locator('[data-cv-sheet]').textContent()) ?? '';
    expect(cvSheetText).toContain('andresgf.dev');
    expect(cvSheetText).toContain('SystemdCraft');
    expect(cvSheetText).toContain('LogLens');
    expect(cvSheetText).toContain('Netwatch (Python)');
    expect(cvSheetText).toContain('Convertit');
    expect(cvSheetText).toContain('HomeLab Operativo');
    expect(cvSheetText).not.toContain('Halla');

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
    expect(await robotsRes.text()).toContain('Sitemap: https://andresgf.dev/sitemap-index.xml');

    const sitemapRes = await request.get('/sitemap-index.xml');
    expect(sitemapRes.status()).toBe(200);
  });
});
