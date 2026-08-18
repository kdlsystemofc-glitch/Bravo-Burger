const sharp = require('sharp');
const path = require('path');

const refPath = path.resolve('c:/cli/Bravo Burger/referencia/reference-full.png.png');
const outDir = path.resolve('c:/cli/Bravo Burger/reports');

async function extractScenes() {
  const metadata = await sharp(refPath).metadata();
  console.log(`Reference image dimensions: ${metadata.width} x ${metadata.height}`);

  const cuts = [
    { name: 'scene02_panels', top: 900, height: 1600 },
    { name: 'scene03_flavors', top: 2500, height: 1400 },
    { name: 'scene04_reviews', top: 3900, height: 1200 },
    { name: 'scene05_banner', top: 5100, height: 800 },
    { name: 'scene06_faq', top: 5900, height: 1200 },
    { name: 'scene08_community', top: 7100, height: 1400 },
    { name: 'scene10_footer', top: 8500, height: 1400 }
  ];

  for (const c of cuts) {
    const actualHeight = Math.min(c.height, metadata.height - c.top);
    if (actualHeight <= 0) continue;
    await sharp(refPath)
      .extract({ left: 0, top: c.top, width: metadata.width, height: actualHeight })
      .toFile(path.join(outDir, `ref_${c.name}.png`));
    console.log(`Saved ref_${c.name}.png`);
  }
}

extractScenes().catch(err => console.error(err));
