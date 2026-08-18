const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function extractAllBurgers() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const root = path.resolve('c:/cli/Bravo Burger');

  await page.setContent(`<!DOCTYPE html><html><body><canvas id="c"></canvas></body></html>`);

  // 1. Double Smash from imgi_52
  const img52Base64 = fs.readFileSync(path.join(root, 'imagens', 'imgi_52_561185944_18068865683519475_6035413485020030083_n.jpg')).toString('base64');
  const png52 = await page.evaluate(async (dataUrl) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.getElementById('c');
        const w = img.naturalWidth; // 1440
        const h = img.naturalHeight; // 1802
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);

        ctx.save();
        ctx.beginPath();
        // Exact contour for full double smash burger in imgi_52
        ctx.moveTo(720, 680);
        ctx.bezierCurveTo(880, 680, 1020, 740, 1060, 850); // top right bun
        ctx.bezierCurveTo(1110, 940, 1100, 1040, 1080, 1120); // upper cheese & patty right
        ctx.bezierCurveTo(1120, 1200, 1100, 1340, 1030, 1420); // lower patty & cheese right
        ctx.bezierCurveTo(960, 1500, 860, 1560, 720, 1570); // bottom bun right to center
        ctx.bezierCurveTo(580, 1560, 480, 1500, 410, 1420); // bottom bun left
        ctx.bezierCurveTo(340, 1340, 320, 1200, 360, 1120); // lower patty left
        ctx.bezierCurveTo(340, 1040, 330, 940, 380, 850); // upper patty & cheese left
        ctx.bezierCurveTo(420, 740, 560, 680, 720, 680); // top left bun
        ctx.closePath();

        ctx.clip();
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        const crop = document.createElement('canvas');
        crop.width = 820;
        crop.height = 920;
        const cropCtx = crop.getContext('2d');
        cropCtx.drawImage(canvas, 310, 670, 820, 920, 0, 0, 820, 920);

        resolve(crop.toDataURL('image/png').split(',')[1]);
      };
      img.src = dataUrl;
    });
  }, `data:image/jpeg;base64,${img52Base64}`);

  fs.writeFileSync(path.join(root, 'imagens', 'burger-hero-02.png'), Buffer.from(png52, 'base64'));
  console.log('Updated burger-hero-02.png');

  // 2. Bravo Salada from imgi_45
  const img45Base64 = fs.readFileSync(path.join(root, 'imagens', 'imgi_45_573211784_18071536361519475_8730584101545511103_n.jpg')).toString('base64');
  const png45 = await page.evaluate(async (dataUrl) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.getElementById('c');
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);

        ctx.save();
        ctx.beginPath();
        // Exact contour for salad burger in imgi_45
        ctx.moveTo(850, 520);
        ctx.bezierCurveTo(1040, 520, 1180, 600, 1220, 740); // top right bun
        ctx.bezierCurveTo(1260, 840, 1240, 980, 1200, 1100); // lettuce, tomato, patty right
        ctx.bezierCurveTo(1160, 1220, 1060, 1340, 850, 1360); // bottom bun right to center
        ctx.bezierCurveTo(640, 1360, 540, 1220, 500, 1100); // bottom bun left
        ctx.bezierCurveTo(460, 980, 440, 840, 480, 740); // lettuce, tomato, patty left
        ctx.bezierCurveTo(520, 600, 660, 520, 850, 520); // top left bun
        ctx.closePath();

        ctx.clip();
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        const crop = document.createElement('canvas');
        crop.width = 800;
        crop.height = 880;
        const cropCtx = crop.getContext('2d');
        cropCtx.drawImage(canvas, 450, 500, 800, 880, 0, 0, 800, 880);

        resolve(crop.toDataURL('image/png').split(',')[1]);
      };
      img.src = dataUrl;
    });
  }, `data:image/jpeg;base64,${img45Base64}`);

  fs.writeFileSync(path.join(root, 'imagens', 'burger-hero-03.png'), Buffer.from(png45, 'base64'));
  console.log('Updated burger-hero-03.png');

  await browser.close();
}

extractAllBurgers().catch(err => console.error(err));
