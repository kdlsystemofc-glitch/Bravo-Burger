const sharp = require('sharp');
const path = require('path');

const refPath = path.resolve('c:/cli/Bravo Burger/referencia/reference-full.png.png');
const outPath = path.resolve('c:/cli/Bravo Burger/reports/ref-transition.png');

sharp(refPath)
  .extract({ left: 0, top: 650, width: 1440, height: 750 })
  .toFile(outPath)
  .then(() => console.log('Extracted ref transition to reports/ref-transition.png'))
  .catch(err => console.error(err));
