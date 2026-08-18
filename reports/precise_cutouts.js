const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function createPreciseBurgerCutout() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const root = path.resolve('c:/cli/Bravo Burger');

  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <body>
      <canvas id="c"></canvas>
    </body>
    </html>
  `);

  // Process imgi_52 (Double Cheeseburger)
  const img52Base64 = fs.readFileSync(path.join(root, 'imagens', 'imgi_52_561185944_18068865683519475_6035413485020030083_n.jpg')).toString('base64');

  const pngBase64 = await page.evaluate(async (dataUrl) => {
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

        // Define smooth organic burger contour path
        // Top Bun: center ~ (720, 720), width ~ 860, height ~ 500
        // Patties: width ~ 920, height ~ 550
        // Bottom Bun: width ~ 780, bottom at ~ 1480
        ctx.save();
        ctx.beginPath();
        
        // Start top center of brioche bun
        ctx.moveTo(720, 390);
        ctx.bezierCurveTo(960, 390, 1150, 480, 1160, 660); // top right bun curve
        ctx.bezierCurveTo(1170, 750, 1120, 800, 1150, 860); // cheese & upper patty right
        ctx.bezierCurveTo(1180, 920, 1180, 1020, 1150, 1080); // mid patty right
        ctx.bezierCurveTo(1160, 1160, 1130, 1260, 1050, 1340); // lower patty right
        ctx.bezierCurveTo(980, 1420, 880, 1480, 720, 1490); // bottom bun right to center
        ctx.bezierCurveTo(560, 1480, 460, 1420, 390, 1340); // bottom bun left
        ctx.bezierCurveTo(310, 1260, 280, 1160, 290, 1080); // lower patty left
        ctx.bezierCurveTo(260, 1020, 260, 920, 290, 860); // mid patty left
        ctx.bezierCurveTo(320, 800, 270, 750, 280, 660); // upper patty & cheese left
        ctx.bezierCurveTo(290, 480, 480, 390, 720, 390); // top left bun curve to center
        ctx.closePath();

        ctx.clip();
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        // Crop tightly to bounding box (x: 240..1200, y: 370..1510)
        const crop = document.createElement('canvas');
        crop.width = 960;
        crop.height = 1140;
        const cropCtx = crop.getContext('2d');
        cropCtx.drawImage(canvas, 240, 370, 960, 1140, 0, 0, 960, 1140);

        resolve(crop.toDataURL('image/png').split(',')[1]);
      };
      img.src = dataUrl;
    });
  }, `data:image/jpeg;base64,${img52Base64}`);

  const outPath = path.join(root, 'imagens', 'bravo-double-cutout.png');
  fs.writeFileSync(outPath, Buffer.from(pngBase64, 'base64'));
  console.log(`Saved precise cutout: ${outPath}`);

  // Also create cutout for imgi_27 (The Full Feast with burger, fries, and chopp)
  const img27Base64 = fs.readFileSync(path.join(root, 'imagens', 'imgi_27_639895770_18083596172519475_3463942442726037847_n.jpg')).toString('base64');

  const png27Base64 = await page.evaluate(async (dataUrl) => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.getElementById('c');
        const w = img.naturalWidth; // 1024
        const h = img.naturalHeight; // 1024
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, w, h);

        ctx.save();
        ctx.beginPath();
        // Contour path for the double burger with slaw and bacon
        ctx.moveTo(560, 375);
        ctx.bezierCurveTo(720, 375, 840, 440, 850, 560); // top right bun
        ctx.bezierCurveTo(880, 600, 860, 660, 840, 710); // bacon & slaw right
        ctx.bezierCurveTo(860, 750, 850, 820, 830, 860); // patties right
        ctx.bezierCurveTo(800, 910, 720, 940, 560, 945); // bottom bun right to center
        ctx.bezierCurveTo(400, 940, 320, 910, 290, 860); // bottom bun left
        ctx.bezierCurveTo(270, 820, 260, 750, 280, 710); // patties left
        ctx.bezierCurveTo(260, 660, 240, 600, 270, 560); // bacon & slaw left
        ctx.bezierCurveTo(280, 440, 400, 375, 560, 375); // top left bun to center
        ctx.closePath();

        ctx.clip();
        ctx.drawImage(img, 0, 0);
        ctx.restore();

        const crop = document.createElement('canvas');
        crop.width = 620;
        crop.height = 600;
        const cropCtx = crop.getContext('2d');
        cropCtx.drawImage(canvas, 250, 360, 620, 600, 0, 0, 620, 600);

        resolve(crop.toDataURL('image/png').split(',')[1]);
      };
      img.src = dataUrl;
    });
  }, `data:image/jpeg;base64,${img27Base64}`);

  const out27Path = path.join(root, 'imagens', 'bravo-classic-cutout.png');
  fs.writeFileSync(out27Path, Buffer.from(png27Base64, 'base64'));
  console.log(`Saved precise cutout: ${out27Path}`);

  await browser.close();
}

createPreciseBurgerCutout().catch(err => console.error(err));
