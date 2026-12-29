// Regenerates js/portrait-data.js from a photo (needed because WebGL can't read local files when opened by double-click).
// Usage:  node tools/make-portrait-data.js path/to/your-cutout.webp   (transparent PNG/WebP, ~700px wide is ideal)
const fs = require('fs'), path = require('path');
const f = process.argv[2]; if (!f) { console.log('Usage: node tools/make-portrait-data.js <image>'); process.exit(1); }
const ext = path.extname(f).slice(1).toLowerCase().replace('jpg', 'jpeg');
const b64 = fs.readFileSync(f).toString('base64');
const aspect = process.argv[3] || '0.5917'; // width / height of the image
fs.writeFileSync(path.join(__dirname, '../js/portrait-data.js'), `window.PORTRAIT_DATA = 'data:image/${ext};base64,${b64}';\nwindow.PORTRAIT_ASPECT = ${aspect};\n`);
console.log('Wrote js/portrait-data.js — also replace assets/images/ajmal-portrait.webp for the About/Home images.');
