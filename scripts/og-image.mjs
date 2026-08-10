/**
 * Erzeugt das sitewide Default-OG-Bild (1200×630) unter public/og/og-default.png.
 *
 * Wiederholbar ausführen mit:  node scripts/og-image.mjs
 *
 * Komposition: weißes purus-Logo zentriert auf Markengrün-Fläche (#93ba4c,
 * Designsystem-Token --gruen). Quelle ist das freigegebene Marken-Asset
 * public/brand/logos/purus-white-on-green.svg — dessen eigene Grünfläche hat
 * exakt denselben Farbwert wie der Canvas, dadurch fügt es sich nahtlos ein.
 * Bewusst ohne Text: sharp/librsvg hat keine verlässlichen Webfonts, und das
 * Logo allein ist als Vorschaubild eindeutig.
 */
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const LOGO_SVG = path.join(root, 'public/brand/logos/purus-white-on-green.svg');
const OUT_DIR = path.join(root, 'public/og');
const OUT_DATEI = path.join(OUT_DIR, 'og-default.png');

const BREITE = 1200;
const HOEHE = 630;
const GRUEN = '#93ba4c'; // Markengrün — nur Fläche, nie Textfarbe (global.css)

// Logo-SVG (744×350 inkl. Grünfläche) auf gut lesbare Breite rastern.
const logo = await sharp(LOGO_SVG)
  .resize({ width: 560 })
  .png()
  .toBuffer();

await mkdir(OUT_DIR, { recursive: true });

await sharp({
  create: { width: BREITE, height: HOEHE, channels: 3, background: GRUEN },
})
  .composite([{ input: logo, gravity: 'centre' }])
  .png()
  .toFile(OUT_DATEI);

console.log(
  `OG-Bild geschrieben: ${path.relative(root, OUT_DATEI)} (${BREITE}×${HOEHE})`,
);
