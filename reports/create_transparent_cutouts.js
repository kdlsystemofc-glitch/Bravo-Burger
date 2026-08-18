const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function generateCutouts() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  const root = path.resolve('c:/cli/Bravo Burger');

  // Load an HTML page with canvas script that creates a clean feathered cutout
  await page.setContent(`
    <!DOCTYPE html>
    <html>
    <head><style>body { margin: 0; background: transparent; }</style></head>
    <body>
      <canvas id="c"></canvas>
    </body>
    </html>
  `);

  const imagesToProcess = [
    {
      src: path.join(root, 'imagens', 'imgi_52_561185944_18068865683519475_6035413485020030083_n.jpg'),
      out: path.join(root, 'imagens', 'hero-burger-cutout-52.png'),
      type: 'burger52' // Double Cheeseburger on dark background
    },
    {
      src: path.join(root, 'imagens', 'imgi_27_639895770_18083596172519475_3463942442726037847_n.jpg'),
      out: path.join(root, 'imagens', 'hero-burger-cutout-27.png'),
      type: 'burger27' // Double Burger with coleslaw & bacon
    },
    {
      src: path.join(root, 'imagens', 'imgi_45_573211784_18071536361519475_8730584101545511103_n.jpg'),
      out: path.join(root, 'imagens', 'hero-burger-cutout-45.png'),
      type: 'burger45' // Classic Salad Burger
    }
  ];

  for (const item of imagesToProcess) {
    const imgBase64 = fs.readFileSync(item.src).toString('base64');
    const mimeType = 'image/jpeg';
    const dataUrl = `data:${mimeType};base64,${imgBase64}`;

    const pngBase64 = await page.evaluate(async ({ dataUrl, type }) => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.getElementById('c');
          canvas.width = img.naturalWidth;
          canvas.height = img.naturalHeight;
          const ctx = canvas.getContext('2d');
          ctx.clearRect(0, 0, canvas.width, canvas.height);

          // Draw the image
          ctx.drawImage(img, 0, 0);

          const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
          const data = imgData.data;
          const w = canvas.width;
          const h = canvas.height;

          // Compute center coordinates of the burger
          let cx = w * 0.5;
          let cy = h * 0.55;
          let rx = w * 0.42;
          let ry = h * 0.42;

          if (type === 'burger52') {
            // imgi_52: 1440x1802. Burger is in middle (y: 600..1600)
            cx = w * 0.5;
            cy = h * 0.62;
            rx = w * 0.42;
            ry = h * 0.36;
          } else if (type === 'burger27') {
            // imgi_27: 1024x1024. Burger is in center-bottom (y: 400..950)
            cx = w * 0.55;
            cy = h * 0.65;
            rx = w * 0.42;
            ry = h * 0.35;
          } else if (type === 'burger45') {
            // imgi_45: 1440x1802. Burger in middle
            cx = w * 0.58;
            cy = h * 0.52;
            rx = w * 0.42;
            ry = h * 0.36;
          }

          // Apply distance-based smooth feather alpha masking to extract burger seamlessly
          for (let y = 0; y < h; y++) {
            for (let x = 0; x < w; x++) {
              const idx = (y * w + x) * 4;
              const r = data[idx];
              const g = data[idx + 1];
              const b = data[idx + 2];

              // Normalized elliptical distance from burger center
              const dx = (x - cx) / rx;
              const dy = (y - cy) / ry;
              const dist = Math.sqrt(dx * dx + dy * dy);

              // Background darkness factor in dark regions
              const brightness = (r * 0.299 + g * 0.587 + b * 0.114);

              let alpha = 1.0;
              if (dist > 1.0) {
                // Beyond outer ellipse
                const fade = (dist - 1.0) / 0.18;
                alpha = Math.max(0, 1.0 - fade);
              } else if (dist > 0.85) {
                // Smooth feather edge
                const fade = (dist - 0.85) / 0.15;
                alpha = 1.0 - (fade * 0.3);
              }

              // In dark background corners, remove dark pixels
              if (dist > 0.7 && brightness < 45) {
                const darkFade = Math.max(0, (brightness - 15) / 30);
                alpha = Math.min(alpha, darkFade);
              }

              data[idx + 3] = Math.round(data[idx + 3] * alpha);
            }
          }

          ctx.putImageData(imgData, 0, 0);

          // Add a tight crop to the burger bounding box
          const cropCanvas = document.createElement('canvas');
          const cropW = Math.round(rx * 2.1);
          const cropH = Math.round(ry * 2.1);
          cropCanvas.width = cropW;
          cropCanvas.height = cropH;
          const cropCtx = cropCanvas.getContext('2d');

          cropCtx.drawImage(
            canvas,
            Math.max(0, cx - cropW / 2),
            Math.max(0, cy - cropH / 2),
            cropW,
            cropH,
            0,
            0,
            cropW,
            cropH
          );

          resolve(cropCanvas.toDataURL('image/png').split(',')[1]);
        };
        img.src = dataUrl;
      });
    }, { dataUrl, type: item.type });

    fs.writeFileSync(item.out, Buffer.from(pngBase64, 'base64'));
    console.log(`Saved transparent cutout: ${item.out}`);
  }

  await browser.close();
}

generateCutouts().catch(err => console.error(err));
