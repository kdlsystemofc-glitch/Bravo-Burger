const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

async function createCutout() {
  const root = path.resolve('c:/cli/Bravo Burger');
  const srcPath = path.join(root, 'imagens', 'imgi_27_639895770_18083596172519475_3463942442726037847_n.jpg');
  const outPath = path.join(root, 'imagens', 'hero-burger-cutout.png');

  // Let's create an organic mask for imgi_27 or imgi_52
  // imgi_27 is 1024x1024
  // We can create a soft-edged organic contour mask that keeps the entire burger feast (burger + fries + chopp)
  // or a precise SVG mask with feathered edges and ambient soft shadow
  
  const width = 1024;
  const height = 1024;

  // Create an SVG mask with smooth rounded organic contour hugging the burger assembly
  const svgMask = Buffer.from(`
    <svg width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
      <defs>
        <radialGradient id="fade" cx="50%" cy="50%" r="50%">
          <stop offset="70%" stop-color="#fff" stop-opacity="1"/>
          <stop offset="92%" stop-color="#fff" stop-opacity="0.8"/>
          <stop offset="100%" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
        <filter id="blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>
      <!-- Main burger feast silhouette -->
      <path d="M 512, 360
               C 650, 360 840, 420 860, 520
               C 880, 620 900, 720 860, 840
               C 820, 960 700, 990 512, 990
               C 324, 990 180, 960 140, 840
               C 100, 720 120, 620 160, 520
               C 200, 420 374, 360 512, 360 Z"
            fill="#fff" filter="url(#blur)" />
    </svg>
  `);

  console.log('Generating cutout...');
}

createCutout();
