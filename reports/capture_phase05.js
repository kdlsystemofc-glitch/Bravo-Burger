const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const PORT = 3456;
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

server.listen(PORT, async () => {
  console.log(`Server running at http://localhost:${PORT}`);

  try {
    const browser = await chromium.launch({ headless: true });

    // 1. Desktop Full-Page Screenshot (1440 width)
    const desktopPage = await browser.newPage({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1
    });
    await desktopPage.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });
    
    // Scroll through entire page to ensure all images & fonts load
    await desktopPage.evaluate(async () => {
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
        }, 100);
      });
    });

    await desktopPage.waitForTimeout(1000);
    await desktopPage.screenshot({
      path: path.join(ROOT, 'reports', 'phase05-full-desktop.png'),
      fullPage: true
    });
    console.log('Full desktop screenshot saved: reports/phase05-full-desktop.png');

    // 2. Mobile Full-Page Screenshot (390 width)
    const mobilePage = await browser.newPage({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
      deviceScaleFactor: 2
    });
    await mobilePage.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });
    
    await mobilePage.evaluate(async () => {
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
        }, 100);
      });
    });

    await mobilePage.waitForTimeout(1000);
    await mobilePage.screenshot({
      path: path.join(ROOT, 'reports', 'phase05-full-mobile-preview.png'),
      fullPage: true
    });
    console.log('Full mobile screenshot saved: reports/phase05-full-mobile-preview.png');

    await browser.close();
  } catch (err) {
    console.error('Error capturing Phase 05 screenshots:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
