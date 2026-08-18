const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const PORT = 3461;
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

async function capture(browser, filename, width, height, isMobile = false, fullPage = true) {
  const page = await browser.newPage({
    viewport: { width, height },
    isMobile,
    hasTouch: isMobile,
    deviceScaleFactor: isMobile ? 2 : 1
  });

  await page.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });

  // Scroll to ensure all assets are loaded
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
      }, 60);
    });
  });

  await page.waitForTimeout(600);

  const outPath = path.join(ROOT, 'reports', filename);
  await page.screenshot({ path: outPath, fullPage });
  console.log(`Saved: reports/${filename} (${width}x${height}, fullPage: ${fullPage})`);
  await page.close();
}

server.listen(PORT, async () => {
  try {
    const browser = await chromium.launch({ headless: true });

    // 1. Above the fold viewport captures
    await capture(browser, 'production-desktop.png', 1440, 900, false, false);
    await capture(browser, 'production-mobile.png', 390, 844, true, false);

    // 2. Complete full-page captures
    await capture(browser, 'production-full-desktop.png', 1440, 900, false, true);
    await capture(browser, 'production-full-mobile.png', 390, 844, true, true);

    await browser.close();
  } catch (err) {
    console.error(err);
  } finally {
    server.close();
    process.exit(0);
  }
});
