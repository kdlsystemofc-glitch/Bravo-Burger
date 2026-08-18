const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function fineTuneCutouts() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const root = path.resolve('c:/cli/Bravo Burger');

  await page.setContent(`<!DOCTYPE html><html><body><canvas id="c"></canvas></body></html>`);

  // 1. Double Bravo with Slaw & Bacon (imgi_27)
  const img27Base64 = fs.readFileSync(path.join(root, 'imagens', 'imgi_27_639895770_18083596172519475_3463942442726037847_n.jpg')).toString('base64');
  const png27 = await page.evaluate(async (dataUrl) => {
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
        // Exact contour for brioche top bun to bottom bun
        ctx.moveTo(560, 390);
        ctx.bezierCurveTo(680, 390, 780, 435, 815, 520); // top right bun
        ctx.bezierCurveTo(835, 560, 830, 620, 820, 680); // bacon right
        ctx.bezierCurveTo(835, 720, 830, 790, 810, 840); // patties right
        ctx.bezierCurveTo(780, 900, 700, 930, 560, 935); // bottom bun right to center
        ctx.bezierCurveTo(420, 930, 340, 900, 310, 840); // bottom bun left
        ctx.bezierCurveTo(290, 790, 285, 720, 300, 680); // patties left
        ctx.bezierCurveTo(290, 620, 285, 560, 305, 520); // bacon left
        ctx.bezierCurveTo(340, 435, 440, 390, 560, 390); // top left bun
        ctx.closePath();

        ctx.clip();
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        const crop = document.createElement('canvas');
        crop.width = 560;
        crop.height = 570;
        const cropCtx = crop.getContext('2d');
        cropCtx.drawImage(canvas, 280, 380, 560, 570, 0, 0, 560, 570);

        resolve(crop.toDataURL('image/png').split(',')[1]);
      };
      img.src = dataUrl;
    });
  }, `data:image/jpeg;base64,${img27Base64}`);

  fs.writeFileSync(path.join(root, 'imagens', 'burger-hero-01.png'), Buffer.from(png27, 'base64'));
  console.log('Saved burger-hero-01.png');

  // 2. Double Cheeseburger (imgi_52)
  const img52Base64 = fs.readFileSync(path.join(root, 'imagens', 'imgi_52_561185944_18068865683519475_6035413485020030083_n.jpg')).toString('base64');
  const png52 = await page.evaluate(async (dataUrl) => {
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
        // Exact contour for double smash burger
        ctx.moveTo(720, 530);
        ctx.bezierCurveTo(900, 530, 1040, 590, 1080, 720); // top right bun
        ctx.bezierCurveTo(1120, 800, 1100, 880, 1090, 960); // cheese & patty right
        ctx.bezierCurveTo(1110, 1060, 1080, 1200, 1010, 1280); // lower patty right
        ctx.bezierCurveTo(940, 1370, 850, 1430, 720, 1440); // bottom bun right to center
        ctx.bezierCurveTo(590, 1430, 500, 1370, 430, 1280); // bottom bun left
        ctx.bezierCurveTo(360, 1200, 330, 1060, 350, 960); // lower patty left
        ctx.bezierCurveTo(340, 880, 320, 800, 360, 720); // cheese & patty left
        ctx.bezierCurveTo(400, 590, 540, 530, 720, 530); // top left bun
        ctx.closePath();

        ctx.clip();
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        const crop = document.createElement('canvas');
        crop.width = 800;
        crop.height = 940;
        const cropCtx = crop.getContext('2d');
        cropCtx.drawImage(canvas, 320, 520, 800, 940, 0, 0, 800, 940);

        resolve(crop.toDataURL('image/png').split(',')[1]);
      };
      img.src = dataUrl;
    });
  }, `data:image/jpeg;base64,${img52Base64}`);

  fs.writeFileSync(path.join(root, 'imagens', 'burger-hero-02.png'), Buffer.from(png52, 'base64'));
  console.log('Saved burger-hero-02.png');

  // 3. El Cabrón / Special Burger (imgi_47)
  const img47Base64 = fs.readFileSync(path.join(root, 'imagens', 'imgi_47_564672428_1129789072685200_151919221042625748_n.jpg')).toString('base64');
  const png47 = await page.evaluate(async (dataUrl) => {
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
        // Exact contour for El Cabrón
        ctx.moveTo(540, 280);
        ctx.bezierCurveTo(700, 280, 840, 360, 870, 480); // top right bun
        ctx.bezierCurveTo(900, 560, 880, 680, 860, 760); // fillings right
        ctx.bezierCurveTo(830, 840, 740, 900, 540, 910); // bottom right to center
        ctx.bezierCurveTo(340, 910, 250, 840, 220, 760); // bottom left
        ctx.bezierCurveTo(200, 680, 180, 560, 210, 480); // fillings left
        ctx.bezierCurveTo(240, 360, 380, 280, 540, 280); // top left bun
        ctx.closePath();

        ctx.clip();
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        const crop = document.createElement('canvas');
        crop.width = 700;
        crop.height = 660;
        const cropCtx = crop.getContext('2d');
        cropCtx.drawImage(canvas, 190, 265, 700, 660, 0, 0, 700, 660);

        resolve(crop.toDataURL('image/png').split(',')[1]);
      };
      img.src = dataUrl;
    });
  }, `data:image/jpeg;base64,${img47Base64}`);

  fs.writeFileSync(path.join(root, 'imagens', 'burger-hero-03.png'), Buffer.from(png47, 'base64'));
  console.log('Saved burger-hero-03.png');

  await browser.close();
}

fineTuneCutouts().catch(err => console.error(err));
