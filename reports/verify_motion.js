const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const PORT = 3457;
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
  console.log(`Verification server running at http://localhost:${PORT}`);

  try {
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });

    await page.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });

    // Test Carousel Click
    console.log('Testing Hero Carousel Next click...');
    await page.click('#heroNextBtn');
    await page.waitForTimeout(400);
    const burgerSrcAfterNext = await page.getAttribute('#mainBurgerImg', 'src');
    console.log('Burger image after Next:', burgerSrcAfterNext);

    // Test FAQ Accordion Click
    console.log('Testing FAQ Accordion click on Question 2...');
    const faqTriggers = await page.$$('.faq-trigger');
    if (faqTriggers.length > 1) {
      await faqTriggers[1].click();
      await page.waitForTimeout(400);
      const isQ2Active = await page.$eval('.faq-item:nth-child(2)', el => el.classList.contains('active'));
      console.log('Is FAQ Q2 active after click?', isQ2Active);
    }

    // Test Smooth Scrolling from top to bottom
    console.log('Simulating full-page scroll from top to bottom...');
    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let totalHeight = 0;
        const distance = 300;
        const timer = setInterval(() => {
          const scrollHeight = document.body.scrollHeight;
          window.scrollBy(0, distance);
          totalHeight += distance;

          if (totalHeight >= scrollHeight) {
            clearInterval(timer);
            resolve();
          }
        }, 60);
      });
    });

    await page.waitForTimeout(500);

    // Verify in-view classes
    const inViewCount = await page.$$eval('.in-view', els => els.length);
    console.log(`Number of elements with .in-view after full scroll: ${inViewCount}`);

    console.log(`Total console errors during execution: ${consoleErrors.length}`);
    if (consoleErrors.length > 0) {
      console.error('Console errors:', consoleErrors);
    }

    await browser.close();
  } catch (err) {
    console.error('Verification error:', err);
  } finally {
    server.close();
    process.exit(0);
  }
});
