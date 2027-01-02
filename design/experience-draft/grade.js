// Brings the world render up to the page's paper white, with real blacks. node grade.js
const s = require('../../node_modules/sharp');
(async () => { for (const n of ['world', 'world-tall']) { const k = 251 / (223 - 34); await s(`${__dirname}/renders/${n}.png`).removeAlpha().linear([k, k * 1.003, k * 1.004], [-34 * k, -34 * k, -34 * k]).modulate({ saturation: 1.06 }).toFile(`${__dirname}/renders/${n}-page.png`); } })();
