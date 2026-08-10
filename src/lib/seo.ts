import { SITE } from '../data/site';

/** Basis-URL ohne trailing slash, z. B. "https://www.purus.de". */
const BASE = SITE.domain.replace(/\/+$/, '');

/**
 * Title nach Muster "Keyword Stadt | purus AG".
 * Enthält der übergebene Title bereits "purus AG" (z. B. der Startseiten-Title),
 * wird nichts angehängt. Leerer Title fällt auf den Startseiten-Title zurück.
 */
export function buildTitle(title: string): string {
  const t = title.trim();
  if (!t) return SITE.titleStartseite;
  return t.includes('purus AG') ? t : `${t} | purus AG`;
}

/**
 * Kanonische URL: erzwingt führenden UND schließenden Slash.
 * canonical('bewerber') → "https://www.purus.de/bewerber/"
 */
export function canonical(path: string): string {
  let p = path.trim();
  if (!p.startsWith('/')) p = `/${p}`;
  if (!p.endsWith('/')) p = `${p}/`;
  return `${BASE}${p}`;
}

/**
 * Absolute URL für Assets/Pfade ohne erzwungenen trailing slash.
 * absUrl('/brand/logos/purus-green.svg') → "https://www.purus.de/brand/..."
 */
export function absUrl(path: string): string {
  let p = path.trim();
  if (!p.startsWith('/')) p = `/${p}`;
  return `${BASE}${p}`;
}
