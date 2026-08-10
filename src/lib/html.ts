/**
 * HTML-Hilfsfunktionen für Fremdinhalte (zvoove-Stellentexte).
 *
 * Die Anzeigentexte entstehen redaktionell in einem Rich-Text-Editor und
 * kommen als Word-/Copy-Paste-Markup an: tausende `<span>`s, `style`-Attribute
 * mit hartem Arial, HTML-Entities (`&uuml;`, `&nbsp;` …), dekorative Symbole
 * (Sterne, Häkchen) in Titeln und Texten sowie Absätze, die nur aus
 * `<p>&nbsp;</p>` bestehen. Alle Datenfallen sind dokumentiert in
 * `my-brain/04 Ressourcen/zvoove Recruit API/zvoove Recruit API.md`.
 *
 * Dieses Modul bereinigt in zwei Formen:
 * - `sanitizeJobHtml()` → sichere, typografisch neutrale HTML-Fragmente
 *   (Allowlist p/ul/ol/li/strong/b/br, keine Attribute) für die Detailseite.
 * - `htmlToPlainText()` → Klartext für Meta-Descriptions und Leer-Prüfungen.
 *
 * Unsichtbare Zeichen werden über `String.fromCharCode` gebildet statt als
 * Literal geschrieben — ein geschütztes Leerzeichen mitten im Quelltext ist
 * beim Lesen nicht erkennbar.
 */

import sanitizeHtml from 'sanitize-html';

/** Geschütztes Leerzeichen (U+00A0). */
export const NBSP = String.fromCharCode(0x00a0);
/** Bedingter Trennstrich (U+00AD) — unsichtbar, muss für Klartext weg. */
export const SOFT_HYPHEN = String.fromCharCode(0x00ad);

/**
 * Zero-Width-Joiner (U+200D) und Variation Selector-16 (U+FE0F) halten
 * Emoji-Sequenzen zusammen. Numerisch gebildet, weil sie als Literal im
 * Quelltext unsichtbar wären.
 */
const INVISIBLE_MODIFIERS = String.fromCharCode(0x200d, 0xfe0f);

/**
 * Dekorative Symbole, die die Redaktion in zvoove in Titel und Anzeigentexte
 * setzt (Sterne, Häkchen, Rauten, Ausrufezeichen-Embleme). Die Ranges sind
 * eng gefasst, damit fachlich nötige Zeichen überleben: `–` (U+2013) in
 * "Helfer – Lebensmittelherstellung" und `€` (U+20AC) liegen außerhalb.
 */
const DECORATIVE_RANGES = [
  '←-⇿', // Pfeile
  '⌀-⏿', // Technische Zeichen
  '■-➿', // Geometrie, Symbole, Dingbats
  '⬀-⯿', // weitere Symbole, u. a. der Stern
  '\u{1f000}-\u{1faff}', // Emoji-Ebenen
].join('');

const DECORATIVE_SYMBOLS = new RegExp(`[${DECORATIVE_RANGES}${INVISIBLE_MODIFIERS}]`, 'gu');

/** Trennzeichen-Reste, die nach dem Entfernen der Symbole am Rand stehen bleiben. */
const EDGE_NOISE = /^[\s·•\-–—|,;:]+|[\s·•\-–—|,;:]+$/g;

/** Entfernt dekorative Symbole und normalisiert die entstandenen Leerräume. */
export function stripDecorativeSymbols(value: string): string {
  return value.replace(DECORATIVE_SYMBOLS, ' ').replace(/\s+/g, ' ').trim();
}

/**
 * Entfernt dekoratives Beiwerk aus einem Stellentitel, ohne Wörter zu
 * verändern (7 von 36 Titeln tragen Sterne/Häkchen als Rahmen).
 */
export function normalizeJobTitle(raw: string): string {
  return stripDecorativeSymbols(decodeHtmlEntities(raw))
    .replace(/\s+([!?])/g, '$1')
    .replace(EDGE_NOISE, '')
    .trim();
}

/** Nur die Entities, die im Bestand tatsächlich vorkommen, plus die naheliegenden. */
const NAMED_ENTITIES: Record<string, string> = {
  amp: '&',
  lt: '<',
  gt: '>',
  quot: '"',
  apos: "'",
  nbsp: NBSP,
  shy: SOFT_HYPHEN,
  auml: 'ä',
  ouml: 'ö',
  uuml: 'ü',
  Auml: 'Ä',
  Ouml: 'Ö',
  Uuml: 'Ü',
  szlig: 'ß',
  euro: '€',
  bull: '•',
  middot: '·',
  ndash: '–',
  mdash: '—',
  hellip: '…',
  laquo: '«',
  raquo: '»',
  lsquo: '‘',
  rsquo: '’',
  // Deutsche Anführungszeichen: `bdquo` ist das öffnende unten, `ldquo`/`rdquo`
  // sind die oben stehenden. Im Bestand kommen alle drei vor.
  bdquo: '„',
  sbquo: '‚',
  ldquo: '“',
  rdquo: '”',
  deg: '°',
  times: '×',
  minus: '−',
  plusmn: '±',
  copy: '©',
  reg: '®',
  trade: '™',
  frac12: '½',
  frac14: '¼',
  sup2: '²',
  sup3: '³',
  larr: '←',
  rarr: '→',
  eacute: 'é',
};

const ENTITY_PATTERN = /&(#[0-9]+|#[xX][0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g;

/**
 * Dekodiert HTML-Entities in einem Durchlauf. Ein einziger Durchlauf ist
 * bewusst gewählt: mehrfaches Ersetzen würde `&amp;uuml;` fälschlich zu `ü`
 * auflösen, statt zu `&uuml;`.
 */
export function decodeHtmlEntities(value: string): string {
  return value.replace(ENTITY_PATTERN, (match, entity: string) => {
    if (entity.charAt(0) === '#') {
      const isHex = entity.charAt(1) === 'x' || entity.charAt(1) === 'X';
      const codePoint = Number.parseInt(
        isHex ? entity.slice(2) : entity.slice(1),
        isHex ? 16 : 10,
      );
      if (!Number.isFinite(codePoint) || codePoint <= 0 || codePoint > 0x10ffff) return match;
      try {
        return String.fromCodePoint(codePoint);
      } catch {
        return match;
      }
    }

    const named = NAMED_ENTITIES[entity];
    return named ?? match;
  });
}

/**
 * Reduziert HTML auf reinen Text. Tags werden durch ein Leerzeichen ersetzt,
 * damit `<p>a</p><p>b</p>` nicht zu `ab` verschmilzt.
 *
 * Das geschützte Leerzeichen braucht keine Extrabehandlung: `\s` deckt in
 * JavaScript auch U+00A0 ab.
 */
export function htmlToPlainText(html: string): string {
  return decodeHtmlEntities(html.replace(/<[^>]*>/g, ' '))
    .split(SOFT_HYPHEN)
    .join('')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Prüft, ob ein HTML-Fragment sichtbaren Text enthält (nicht nur `<p>&nbsp;</p>`). */
export function hasVisibleText(html: string | null | undefined): boolean {
  if (!html) return false;
  return htmlToPlainText(html).length > 0;
}

/**
 * Kürzt an der letzten Wortgrenze innerhalb von `maxLength` und hängt ein
 * Auslassungszeichen an — für Meta-Descriptions, wo zvoove-Texte lang werden.
 */
export function truncateAtWord(value: string, maxLength: number): string {
  const trimmed = value.trim();
  if (trimmed.length <= maxLength) return trimmed;

  const hardCut = trimmed.slice(0, maxLength);
  const lastSpace = hardCut.lastIndexOf(' ');
  const cut = lastSpace > maxLength * 0.6 ? hardCut.slice(0, lastSpace) : hardCut;

  return `${cut.replace(/[\s,;:.–—-]+$/, '')}…`;
}

/**
 * Bereinigt ein zvoove-HTML-Fragment für die Ausgabe per `set:html`.
 *
 * - Allowlist: p, ul, ol, li, strong, b, br — alles andere (span, div, font,
 *   h1–h6, a, img, script …) fliegt raus, der Text bleibt erhalten.
 * - Alle Attribute werden gestrippt (3104 `style`-Attribute im Bestand,
 *   teils einfach gequotet mit doppelten Anführungszeichen darin —
 *   sanitize-html parst das robust, ein naiver Regex-Parser bricht daran).
 * - Entities dekodiert der Parser (`&uuml;` → ü); nur `&<>` bleiben escaped.
 * - Geschützte Leerzeichen werden zu normalen, dekorative Symbole entfernt.
 * - Absätze/Listenpunkte ohne sichtbaren Text werden verworfen (31 Absätze
 *   im Bestand bestehen nur aus `<p>&nbsp;</p>`).
 */
export function sanitizeJobHtml(html: string): string {
  return sanitizeHtml(html, {
    allowedTags: ['p', 'ul', 'ol', 'li', 'strong', 'b', 'br'],
    allowedAttributes: {},
    textFilter: (text) =>
      text
        .replace(DECORATIVE_SYMBOLS, ' ')
        .split(NBSP)
        .join(' ')
        .split(SOFT_HYPHEN)
        .join(''),
    exclusiveFilter: (frame) =>
      (frame.tag === 'p' || frame.tag === 'li') && frame.text.trim().length === 0,
  }).trim();
}
