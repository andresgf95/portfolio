import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from '@playwright/test';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
};

/**
 * Counts pages in a generated PDF buffer deterministically without external PDF libraries.
 * @param {Buffer} pdfBuffer
 * @returns {number}
 */
function countPdfPages(pdfBuffer) {
  const raw = pdfBuffer.toString('latin1');
  if (!raw.startsWith('%PDF-')) {
    throw new Error('El archivo generado no tiene una cabecera PDF válida (%PDF-).');
  }

  const pageObjects = raw.match(/\/Type\s*\/Page\b(?!s)/g) ?? [];
  const pagesCountMatch = raw.match(/\/Type\s*\/Pages\b[\s\S]*?\/Count\s+(\d+)/);
  const declaredCount = pagesCountMatch ? Number(pagesCountMatch[1]) : pageObjects.length;

  if (pageObjects.length > 0 && declaredCount !== pageObjects.length) {
    return Math.max(declaredCount, pageObjects.length);
  }
  return declaredCount;
}

/**
 * Starts a zero-dependency static server over dist/ on an ephemeral local port.
 * @param {string} distRoot
 * @returns {Promise<{ server: http.Server, baseUrl: string }>}
 */
function startDistStaticServer(distRoot) {
  const cvHtml = path.join(distRoot, 'cv', 'index.html');
  if (!fs.existsSync(cvHtml)) {
    throw new Error(
      `No se encontró ${cvHtml}. Ejecuta primero "pnpm run build" antes de "pnpm run generate:cv".`,
    );
  }

  const server = http.createServer((req, res) => {
    const reqUrl = new URL(req.url ?? '/', 'http://127.0.0.1');
    const cleanPathname = decodeURIComponent(reqUrl.pathname).replace(/^\/+/, '');
    let candidate = path.resolve(distRoot, cleanPathname);

    if (!candidate.startsWith(distRoot)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }

    if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
      candidate = path.join(candidate, 'index.html');
    } else if (!fs.existsSync(candidate) && fs.existsSync(`${candidate}.html`)) {
      candidate = `${candidate}.html`;
    } else if (!fs.existsSync(candidate) && fs.existsSync(path.join(candidate, 'index.html'))) {
      candidate = path.join(candidate, 'index.html');
    }

    if (!fs.existsSync(candidate) || !fs.statSync(candidate).isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }

    const ext = path.extname(candidate).toLowerCase();
    const contentType = MIME_TYPES[ext] ?? 'application/octet-stream';
    res.writeHead(200, { 'Content-Type': contentType });
    fs.createReadStream(candidate).pipe(res);
  });

  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      if (!addr || typeof addr === 'string') {
        reject(new Error('No se pudo obtener el puerto efímero del servidor local.'));
        return;
      }
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function generateCvPdf() {
  const distRoot = path.resolve('dist');
  const outputPath = path.resolve('public/cv-andres-gonzalez.pdf');
  const distPdfPath = path.join(distRoot, 'cv-andres-gonzalez.pdf');

  let localServer = null;
  let targetUrl = process.env.CV_RENDER_URL;

  if (!targetUrl) {
    const started = await startDistStaticServer(distRoot);
    localServer = started.server;
    targetUrl = `${started.baseUrl}/cv`;
  }

  const browser = await chromium.launch();
  try {
    const page = await browser.newPage();
    await page.emulateMedia({ media: 'print', colorScheme: 'light' });

    const response = await page.goto(targetUrl, { waitUntil: 'networkidle' });
    if (!response || !response.ok()) {
      throw new Error(`Error al cargar ${targetUrl}: estado HTTP ${response?.status() ?? 'N/A'}`);
    }

    await page.evaluate(() => document.fonts.ready);

    await page.pdf({
      path: outputPath,
      format: 'A4',
      printBackground: true,
      preferCSSPageSize: true,
      margin: { top: '0mm', right: '0mm', bottom: '0mm', left: '0mm' },
    });
  } finally {
    await browser.close();
    if (localServer) {
      await new Promise((resolve) => localServer.close(resolve));
    }
  }

  const pdfBytes = fs.readFileSync(outputPath);
  const pageCount = countPdfPages(pdfBytes);
  const fileSizeKb = pdfBytes.byteLength / 1024;

  if (pageCount !== 1) {
    throw new Error(
      `Fallo de compilación de CV: el documento tiene ${pageCount} páginas (debe ser exactamente 1 página A4).`,
    );
  }

  if (fileSizeKb > 500) {
    throw new Error(
      `Alerta de peso de CV: el archivo pesa ${fileSizeKb.toFixed(2)} KB (límite máximo: 500 KB).`,
    );
  }

  if (fs.existsSync(distRoot)) {
    fs.copyFileSync(outputPath, distPdfPath);
  }

  console.log(`CV generado con éxito: 1 página A4 (${fileSizeKb.toFixed(2)} KB) -> ${outputPath}`);
}

generateCvPdf().catch((err) => {
  console.error(err);
  process.exit(1);
});
