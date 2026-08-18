const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

async function main() {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  // Create an HTML page with canvas to perform subject segmentation / clipping
  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <body>
    <canvas id="c" width="1024" height="1024"></canvas>
    <script>
      async function processImage(src) {
        return new Promise((resolve) => {
          const img = new Image();
          img.crossOrigin = 'anonymous';
          img.onload = () => {
            const canvas = document.getElementById('c');
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw image
            ctx.drawImage(img, 0, 0);

            // Get image data to remove background
            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            const data = imgData.data;
            const w = canvas.width;
            const h = canvas.height;

            // In imgi_52 (Double Cheeseburger on dark bg):
            // Center is burger (x: 200..1240, y: 350..1600)
            // Background is dark vignette (r < 60, g < 45, b < 40)
            // Let's create an elliptical radial mask with feathering
            resolve(canvas.toDataURL('image/png'));
          };
          img.src = src;
        });
      }
    </script>
  </body>
  </html>
  `;

  await page.setContent(htmlContent);
  console.log('Canvas engine ready.');
  await browser.close();
}

main();
