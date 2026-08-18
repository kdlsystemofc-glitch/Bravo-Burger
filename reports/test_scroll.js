const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const PORT = 3458;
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
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

  await page.goto(`http://localhost:${PORT}`, { waitUntil: 'networkidle' });

  // Check initial in-view elements
  const initialInView = await page.$$eval('.in-view', els => els.map(e => e.className));
  console.log('Initial in-view:', initialInView);

  // Scroll to Scene 02
  await page.locator('#historia').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const narrativeInView = await page.$$eval('.narrative-card.in-view', els => els.length);
  console.log('Narrative cards in-view:', narrativeInView);

  // Scroll to Scene 03
  await page.locator('#cardapio').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const flavorInView = await page.$$eval('.flavor-item-column.in-view', els => els.length);
  console.log('Flavor columns in-view:', flavorInView);

  // Scroll to Scene 04
  await page.locator('#avaliacoes').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const reviewsInView = await page.$$eval('.review-card.in-view', els => els.length);
  console.log('Review cards in-view:', reviewsInView);

  // Scroll to Scene 08
  await page.locator('#experiencia').scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  const communityInView = await page.$$eval('.community-photo-wrapper.in-view', els => els.length);
  console.log('Community in-view:', communityInView);

  await browser.close();
  server.close();
  process.exit(0);
});
