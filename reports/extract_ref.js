const sharp = require('sharp');
const path = require('path');

const refPath = path.resolve('c:/cli/Bravo Burger/referencia/reference-full.png.png');
const outPath = path.resolve('c:/cli/Bravo Burger/reports/ref-hero.png');

sharp(refPath)
  .extract({ left: 0, top: 0, width: 1440, height: 1000 })
  .toFile(outPath)
  .then(() => console.log('Extracted ref hero to reports/ref-hero.png'))
  .catch(err => console.error(err));
