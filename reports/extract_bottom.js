const sharp = require('sharp');
const path = require('path');

const refPath = path.resolve('c:/cli/Bravo Burger/referencia/reference-full.png.png');
const outDir = path.resolve('c:/cli/Bravo Burger/reports');

sharp(refPath)
  .extract({ left: 0, top: 9800, width: 1920, height: 2500 })
  .toFile(path.join(outDir, 'ref_bottom_complete.png'))
  .then(() => console.log('Saved ref_bottom_complete.png'))
  .catch(err => console.error(err));
