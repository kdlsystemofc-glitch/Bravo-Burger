const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const PORT = 3459;
const ROOT = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(ROOT, reqPath);

  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found: ' + filePath);
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

async function captureViewport(browser, name, width, height, isMobile = false) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile,
    hasTouch: isMobile,
    deviceScaleFactor: isMobile ? 2 : 1
  });

  await page.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });

  // Smooth scroll down to trigger IntersectionObservers and lazy loads
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let totalHeight = 0;
      const distance = 400;
      const timer = setInterval(() => {
        const scrollHeight = document.body.scrollHeight;
        window.scrollBy(0, distance);
        totalHeight += distance;

        if (totalHeight >= scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 80);
    });
  });

  await page.waitForTimeout(1000);

  const outPath = path.join(ROOT, 'reports', name);
  await page.screenshot({ path: outPath, fullPage: true });
  console.log(`Saved: reports/${name} (${width}x${height})`);
  await page.close();
}

server.listen(PORT, async () => {
  console.log(`Phase 07 capture server running at http://localhost:${PORT}`);

  try {
    const browser = await chromium.launch({ headless: true });

    // 1. Desktop (1440x900)
    await captureViewport(browser, 'phase07-1440.png', 1440, 900, false);

    // 2. Small Laptop / Tablet Landscape (1024x768)
    await captureViewport(browser, 'phase07-1024.png', 1024, 768, false);

    // 3. Tablet Portrait / iPad (768x1024)
    await captureViewport(browser, 'phase07-768.png', 768, 1024, false);

    // 4. Mobile Standard / iPhone (390x844)
    await captureViewport(browser, 'phase07-390.png', 390, 844, true);

    await browser.close();
  } catch (err) {
    console.error('Error during Phase 07 capture:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
