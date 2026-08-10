/**
 * zvoove-Recruit-Anbindung (ATS der purus AG) — Build-Zeit-Datenquelle für
 * alle Stellenseiten. Öffentliche, unauthentifizierte Leseschnittstelle;
 * die Mandanten-UUID ist kein Secret (steht in jeder öffentlichen Detail-URL).
 *
 * Kontrakt (verbindlich, andere Agenten bauen dagegen):
 *   getJobs(): Promise<Job[]> — memoisiert, genau 1 Listen-Fetch pro Build.
 *
 * Ablauf pro Build:
 * 1. Liste holen (GetStellen, mit Retry/Backoff).
 * 2. Details holen (GetStelleById, Concurrency-Limit 5, Retry/Backoff je Stelle).
 * 3. Snapshot nach src/data/jobs-snapshot.json schreiben — inklusive
 *    First-Seen-Ledger je StelleUuid: zvoove stempelt `DatumAb` bei jedem
 *    Publish neu, deshalb merken wir uns selbst, wann eine Stelle zum ersten
 *    Mal gesehen wurde. Das ergibt ein stabiles `datePosted` fürs
 *    JobPosting-Schema.
 *
 * Fehlerverhalten (bewusst asymmetrisch):
 * - Listen-Fetch scheitert endgültig → console.warn (laut) und Build aus dem
 *   letzten Snapshot. Die Seite bleibt baubar, nur eben mit dem alten Stand.
 * - Detail-Fetch scheitert endgültig → Error (Build-Abbruch). Ein stiller
 *   Fehlschlag würde Stellenanzeigen ohne Anzeigentext veröffentlichen.
 *
 * Datenfallen der API (alle an echten Daten geprüft, Referenz:
 * my-brain/04 Ressourcen/zvoove Recruit API/zvoove Recruit API.md):
 * - `Vertragsarten` mischt Anstellungsart und Arbeitszeit in einem Feld und
 *   enthält den Sammeleintrag "Schicht / Nacht / Wochenende" (= alle drei,
 *   von der Redaktion bestätigt). Hier getrennt in employmentTags/scheduleTags.
 * - `Gehalt` nur übernehmen, wenn `IncludeGehaltsspektrum === true`.
 * - `GehaltWaehrung` ist der String "Euro", kein ISO-Code — nie an
 *   `Intl.NumberFormat({ style: 'currency' })` geben (RangeError).
 * - `MetaDescription` ist bei 22 von 36 Stellen zu kurz ("In Wiesbaden.") —
 *   Fallback-Kaskade über das Stellenziel.
 * - `Abteilung` ist leerer String statt null und ATS-internes Vokabular —
 *   wird bewusst nicht übernommen.
 * - `Include*`-Flags und Inhalt widersprechen sich in beide Richtungen —
 *   Abschnitt nur rendern, wenn Flag nicht ausdrücklich false UND sichtbar
 *   Text vorhanden ist.
 */

import fs from 'node:fs';
import path from 'node:path';

import {
  hasVisibleText,
  htmlToPlainText,
  normalizeJobTitle,
  sanitizeJobHtml,
  stripDecorativeSymbols,
  truncateAtWord,
} from './html';

const ZVOOVE_BASE_URL = 'https://purus.europersonal.com';
const ZVOOVE_MANDANT_UUID = '3569d3fc-7366-4e60-bf74-a6bc7fda6e2a';

/** Snapshot liegt im Repo, damit ein Build auch ohne erreichbares zvoove läuft. */
const SNAPSHOT_PFAD = path.join(process.cwd(), 'src/data/jobs-snapshot.json');

export interface JobGehalt {
  von?: number;
  bis?: number;
  einheit: 'HOUR' | 'MONTH' | 'YEAR';
}

export interface Job {
  /** zvoove-LinkSlug — bei allen Stellen eindeutig, dient als Routen-Parameter. */
  slug: string;
  /** Bereinigter Titel (Entities dekodiert, Deko-Symbole entfernt). */
  titel: string;
  /** Einsatzort laut Anzeige, z. B. "Wiesbaden" — kann leer sein. */
  ort: string;
  /** Sanitisiertes HTML (p/ul/ol/li/strong/b/br) inkl. fester Abschnitts-H2. */
  beschreibungHtml: string;
  metaDescription: string;
  /** Anstellungsart als Anzeigelabel: "Vollzeit" | "Teilzeit" | "Minijob". */
  employmentTags: string[];
  /** Arbeitszeitmodell als Anzeigelabel: "Schicht" | "Nachtarbeit" | "Wochenende". */
  scheduleTags: string[];
  /** Nur gesetzt, wenn die Redaktion das Gehalt freigegeben hat. */
  gehalt?: JobGehalt;
  /** First-Seen-Datum (YYYY-MM-DD) aus dem Ledger — stabil über Rebuilds. */
  datePosted: string;
  uuid: string;
  /**
   * Zusatzfeld über den Kontrakt hinaus (rein additiv): Bewerbungsstrecke im
   * zvoove-Portal (StelleBewerbungUrl). Leerer String, falls nicht geliefert.
   */
  bewerbungUrl: string;
}

/* ----------------------------------------------------------------------------
 * Rohdaten-Typen (nur die Felder, die tatsächlich verwendet werden)
 * ------------------------------------------------------------------------- */

interface ZvooveVertragsart {
  Bezeichnung: string | null;
}

interface ZvooveStelleListItem {
  StelleUuid: string;
  LinkSlug: string;
  Bezeichnung: string;
  BezeichnungAusschreibung: string;
  EinsatzortOrt: string | null;
  Vertragsarten: ZvooveVertragsart[] | null;
}

interface ZvooveStellenResponse {
  Items: ZvooveStelleListItem[];
}

interface ZvooveStelleDetail {
  StelleBewerbungUrl: string | null;
  Stellenziel: string | null;
  Aufgaben: string | null;
  FachlicheAnforderungen: string | null;
  PersoenlicheAnforderungen: string | null;
  Arbeitgeberleistung: string | null;
  Perspektiven: string | null;
  Arbeitgebervorstellung: string | null;
  Unternehmensbedeutung: string | null;
  IncludeStellenziel: boolean | null;
  IncludeAufgaben: boolean | null;
  IncludeFachlicheAnforderungen: boolean | null;
  IncludePersoenlicheAnforderungen: boolean | null;
  IncludeArbeitgeberleistung: boolean | null;
  IncludePerspektiven: boolean | null;
  IncludeArbeitgebervorstellung: boolean | null;
  IncludeUnternehmensbedeutung: boolean | null;
  IncludeGehaltsspektrum: boolean | null;
  Gehalt: number | null;
  GehaltBis: number | null;
  GehaltZeitraum: string | null;
  MetaDescription: string | null;
}

interface SnapshotStelle {
  liste: ZvooveStelleListItem;
  detail: ZvooveStelleDetail;
}

interface Snapshot {
  erstelltAm: string;
  /** StelleUuid → YYYY-MM-DD des ersten Auftauchens (Ledger wächst nur). */
  firstSeen: Record<string, string>;
  stellen: SnapshotStelle[];
}

/* ----------------------------------------------------------------------------
 * Mapping
 * ------------------------------------------------------------------------- */

/**
 * Feste Reihenfolge und Beschriftung der Abschnitte im beschreibungHtml.
 * zvooves eigene `*Header`-Strings sind uneinheitlich ("Ihre Aufgaben:" 13x,
 * "Aufgaben" 8x) und einmal im falschen Feld — feste Beschriftungen ergeben
 * konsistente Seiten. Das ist Beschriftung, kein erfundener Inhalt.
 */
const ABSCHNITTE: ReadonlyArray<{
  ueberschrift: string;
  inhalt: keyof ZvooveStelleDetail;
  freigabe: keyof ZvooveStelleDetail;
}> = [
  { ueberschrift: 'Aufgaben', inhalt: 'Aufgaben', freigabe: 'IncludeAufgaben' },
  {
    ueberschrift: 'Qualifikation',
    inhalt: 'FachlicheAnforderungen',
    freigabe: 'IncludeFachlicheAnforderungen',
  },
  {
    ueberschrift: 'Persönliche Stärken',
    inhalt: 'PersoenlicheAnforderungen',
    freigabe: 'IncludePersoenlicheAnforderungen',
  },
  {
    ueberschrift: 'Was purus bietet',
    inhalt: 'Arbeitgeberleistung',
    freigabe: 'IncludeArbeitgeberleistung',
  },
  { ueberschrift: 'Perspektiven', inhalt: 'Perspektiven', freigabe: 'IncludePerspektiven' },
  {
    ueberschrift: 'Über purus',
    inhalt: 'Arbeitgebervorstellung',
    freigabe: 'IncludeArbeitgebervorstellung',
  },
  {
    ueberschrift: 'Der Einsatzbetrieb',
    inhalt: 'Unternehmensbedeutung',
    freigabe: 'IncludeUnternehmensbedeutung',
  },
];

/** Anzeigereihenfolge der Tags — feste Ordnung, damit sich jede Karte gleich liest. */
const EMPLOYMENT_REIHENFOLGE = ['Vollzeit', 'Teilzeit', 'Minijob'] as const;
const SCHEDULE_REIHENFOLGE = ['Schicht', 'Nachtarbeit', 'Wochenende'] as const;

/**
 * Trennt das zvoove-Mischfeld `Vertragsarten` in Anstellungsart und
 * Arbeitszeit. Substring-Matching, damit "Teilzeit - flexibel" als Teilzeit
 * zählt und der Sammeleintrag "Schicht / Nacht / Wochenende" alle drei
 * Arbeitszeit-Tags setzt (er bedeutet laut Redaktion genau das).
 */
function mapVertragsarten(vertragsarten: ZvooveVertragsart[] | null): {
  employmentTags: string[];
  scheduleTags: string[];
} {
  const labels = (vertragsarten ?? [])
    .map((v) => (v.Bezeichnung ?? '').trim().toLowerCase())
    .filter((label) => label.length > 0);

  const hat = (begriff: string) => labels.some((label) => label.includes(begriff));

  const employment = new Set<string>();
  if (hat('vollzeit')) employment.add('Vollzeit');
  if (hat('teilzeit')) employment.add('Teilzeit');
  if (hat('minijob')) employment.add('Minijob');

  const schedule = new Set<string>();
  if (hat('schicht')) schedule.add('Schicht');
  if (hat('nacht')) schedule.add('Nachtarbeit');
  if (hat('wochenende')) schedule.add('Wochenende');

  return {
    employmentTags: EMPLOYMENT_REIHENFOLGE.filter((tag) => employment.has(tag)),
    scheduleTags: SCHEDULE_REIHENFOLGE.filter((tag) => schedule.has(tag)),
  };
}

/** Gehalt nur, wenn die Redaktion es freigegeben hat und der Zeitraum bekannt ist. */
function mapGehalt(detail: ZvooveStelleDetail): JobGehalt | undefined {
  if (detail.IncludeGehaltsspektrum !== true) return undefined;
  if (typeof detail.Gehalt !== 'number' || !Number.isFinite(detail.Gehalt)) return undefined;

  const zeitraum = detail.GehaltZeitraum;
  if (zeitraum !== 'HOUR' && zeitraum !== 'MONTH' && zeitraum !== 'YEAR') return undefined;

  const gehalt: JobGehalt = { von: detail.Gehalt, einheit: zeitraum };
  if (typeof detail.GehaltBis === 'number' && detail.GehaltBis > detail.Gehalt) {
    gehalt.bis = detail.GehaltBis;
  }
  return gehalt;
}

/** Baut das sanitisierte Beschreibungs-HTML: Einleitung + feste Abschnitte. */
function baueBeschreibung(detail: ZvooveStelleDetail): string {
  const teile: string[] = [];

  if (detail.IncludeStellenziel !== false && hasVisibleText(detail.Stellenziel)) {
    teile.push(sanitizeJobHtml(detail.Stellenziel ?? ''));
  }

  for (const abschnitt of ABSCHNITTE) {
    // Beide Prüfungen sind nötig: es gibt `Include*: true` bei leerem Feld
    // und Inhalt bei Flag false. Freigabe respektieren, wenn ausdrücklich false.
    if (detail[abschnitt.freigabe] === false) continue;

    const roh = detail[abschnitt.inhalt];
    if (typeof roh !== 'string' || !hasVisibleText(roh)) continue;

    const sauber = sanitizeJobHtml(roh);
    if (sauber.length === 0) continue;

    teile.push(`<h2>${abschnitt.ueberschrift}</h2>`, sauber);
  }

  return teile.join('\n');
}

/**
 * Meta-Description-Kaskade: zvooves `MetaDescription` nur, wenn sie
 * inhaltlich trägt (≥ 70 Zeichen); sonst das Stellenziel als Klartext;
 * sonst ein nüchterner Satz aus Titel und Ort.
 */
function baueMetaDescription(detail: ZvooveStelleDetail, titel: string, ort: string): string {
  const geliefert = detail.MetaDescription?.trim() ?? '';
  if (geliefert.length >= 70) return truncateAtWord(stripDecorativeSymbols(geliefert), 160);

  const einleitung = htmlToPlainText(detail.Stellenziel ?? '');
  if (einleitung.length >= 70) return truncateAtWord(stripDecorativeSymbols(einleitung), 160);

  // Manche Orte kommen schon mit Präposition ("in Wiesbaden und Raum Mainz").
  const ortsteil = ort.length === 0 ? '' : ort.toLowerCase().startsWith('in ') ? ` ${ort}` : ` in ${ort}`;
  return `${titel}${ortsteil} bei purus – jetzt bewerben.`;
}

function mapStelle(
  liste: ZvooveStelleListItem,
  detail: ZvooveStelleDetail,
  datePosted: string,
): Job {
  const titel = normalizeJobTitle(liste.BezeichnungAusschreibung || liste.Bezeichnung);
  const ort = liste.EinsatzortOrt?.trim() ?? '';
  const { employmentTags, scheduleTags } = mapVertragsarten(liste.Vertragsarten);
  const gehalt = mapGehalt(detail);

  const job: Job = {
    slug: liste.LinkSlug,
    titel,
    ort,
    beschreibungHtml: baueBeschreibung(detail),
    metaDescription: baueMetaDescription(detail, titel, ort),
    employmentTags,
    scheduleTags,
    datePosted,
    uuid: liste.StelleUuid,
    bewerbungUrl: detail.StelleBewerbungUrl?.trim() ?? '',
  };
  if (gehalt) job.gehalt = gehalt;
  return job;
}

/* ----------------------------------------------------------------------------
 * Anzeige-Helfer
 * ------------------------------------------------------------------------- */

const dezimalFormat = new Intl.NumberFormat('de-DE', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Formatiert das Gehalt für die Anzeige. Währungszeichen wird selbst
 * angehängt — `GehaltWaehrung` der API ist "Euro", kein ISO-Code, und würde
 * `Intl.NumberFormat({ style: 'currency' })` mit RangeError abbrechen lassen.
 */
export function formatGehalt(gehalt: JobGehalt): string {
  const von = gehalt.von !== undefined ? dezimalFormat.format(gehalt.von) : undefined;
  const bis = gehalt.bis !== undefined ? dezimalFormat.format(gehalt.bis) : undefined;

  const betrag =
    von !== undefined && bis !== undefined
      ? `${von} – ${bis} €`
      : von !== undefined
        ? `${von} €`
        : bis !== undefined
          ? `bis ${bis} €`
          : '';
  if (betrag.length === 0) return '';

  const zeitraum =
    gehalt.einheit === 'HOUR'
      ? ' pro Stunde'
      : gehalt.einheit === 'MONTH'
        ? ' pro Monat'
        : ' pro Jahr';

  return `${betrag}${zeitraum} brutto`;
}

/* ----------------------------------------------------------------------------
 * Fetch mit Retry/Backoff und Concurrency-Limit
 * ------------------------------------------------------------------------- */

function pause(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function mitRetry<T>(aktion: () => Promise<T>, versuche = 3): Promise<T> {
  let letzterFehler: unknown;
  for (let versuch = 0; versuch < versuche; versuch++) {
    try {
      return await aktion();
    } catch (fehler) {
      letzterFehler = fehler;
      if (versuch < versuche - 1) await pause(500 * 2 ** versuch);
    }
  }
  throw letzterFehler;
}

/** Führt `aktion` für alle Elemente aus, höchstens `limit` gleichzeitig. */
async function mitLimit<T, R>(
  limit: number,
  elemente: T[],
  aktion: (element: T) => Promise<R>,
): Promise<R[]> {
  const ergebnisse: R[] = new Array(elemente.length);
  let naechster = 0;

  async function arbeiter(): Promise<void> {
    while (naechster < elemente.length) {
      const index = naechster++;
      ergebnisse[index] = await aktion(elemente[index]);
    }
  }

  await Promise.all(
    Array.from({ length: Math.min(limit, elemente.length) }, () => arbeiter()),
  );
  return ergebnisse;
}

async function holeJson<T>(url: string): Promise<T> {
  const antwort = await fetch(url, { headers: { Accept: 'application/json' } });
  if (!antwort.ok) {
    throw new Error(`zvoove: HTTP ${antwort.status} für ${url}`);
  }
  return (await antwort.json()) as T;
}

async function holeListe(): Promise<ZvooveStelleListItem[]> {
  const daten = await holeJson<ZvooveStellenResponse>(
    `${ZVOOVE_BASE_URL}/api/public/v1/Stelle/GetStellen?mandantUuid=${ZVOOVE_MANDANT_UUID}`,
  );
  if (!Array.isArray(daten?.Items)) {
    throw new Error('zvoove: GetStellen lieferte keine Items-Liste.');
  }
  return daten.Items.filter((item) => Boolean(item?.StelleUuid && item?.LinkSlug));
}

function holeDetail(stelleUuid: string): Promise<ZvooveStelleDetail> {
  return holeJson<ZvooveStelleDetail>(
    `${ZVOOVE_BASE_URL}/api/public/v1/Stelle/GetStelleById?stelleUuid=${stelleUuid}`,
  );
}

/* ----------------------------------------------------------------------------
 * Snapshot lesen/schreiben
 * ------------------------------------------------------------------------- */

function liesSnapshot(): Snapshot | null {
  try {
    const roh = fs.readFileSync(SNAPSHOT_PFAD, 'utf8');
    const snapshot = JSON.parse(roh) as Snapshot;
    if (!Array.isArray(snapshot.stellen)) return null;
    return {
      erstelltAm: snapshot.erstelltAm ?? '',
      firstSeen: snapshot.firstSeen ?? {},
      stellen: snapshot.stellen,
    };
  } catch {
    return null;
  }
}

/** Reduziert die Rohdaten auf die Felder, die das Mapping wirklich braucht. */
function stutzeFuerSnapshot(
  liste: ZvooveStelleListItem,
  detail: ZvooveStelleDetail,
): SnapshotStelle {
  return {
    liste: {
      StelleUuid: liste.StelleUuid,
      LinkSlug: liste.LinkSlug,
      Bezeichnung: liste.Bezeichnung,
      BezeichnungAusschreibung: liste.BezeichnungAusschreibung,
      EinsatzortOrt: liste.EinsatzortOrt,
      Vertragsarten: (liste.Vertragsarten ?? []).map((v) => ({ Bezeichnung: v.Bezeichnung })),
    },
    detail: {
      StelleBewerbungUrl: detail.StelleBewerbungUrl,
      Stellenziel: detail.Stellenziel,
      Aufgaben: detail.Aufgaben,
      FachlicheAnforderungen: detail.FachlicheAnforderungen,
      PersoenlicheAnforderungen: detail.PersoenlicheAnforderungen,
      Arbeitgeberleistung: detail.Arbeitgeberleistung,
      Perspektiven: detail.Perspektiven,
      Arbeitgebervorstellung: detail.Arbeitgebervorstellung,
      Unternehmensbedeutung: detail.Unternehmensbedeutung,
      IncludeStellenziel: detail.IncludeStellenziel,
      IncludeAufgaben: detail.IncludeAufgaben,
      IncludeFachlicheAnforderungen: detail.IncludeFachlicheAnforderungen,
      IncludePersoenlicheAnforderungen: detail.IncludePersoenlicheAnforderungen,
      IncludeArbeitgeberleistung: detail.IncludeArbeitgeberleistung,
      IncludePerspektiven: detail.IncludePerspektiven,
      IncludeArbeitgebervorstellung: detail.IncludeArbeitgebervorstellung,
      IncludeUnternehmensbedeutung: detail.IncludeUnternehmensbedeutung,
      IncludeGehaltsspektrum: detail.IncludeGehaltsspektrum,
      Gehalt: detail.Gehalt,
      GehaltBis: detail.GehaltBis,
      GehaltZeitraum: detail.GehaltZeitraum,
      MetaDescription: detail.MetaDescription,
    },
  };
}

/**
 * Schreibt den Snapshot nur, wenn sich Inhalt oder Ledger geändert haben —
 * sonst würde jeder Dev-Lauf die Datei anfassen und Vite in eine
 * Reload-Schleife schicken (Datei liegt unter src/).
 */
function schreibeSnapshot(firstSeen: Record<string, string>, stellen: SnapshotStelle[]): void {
  const vorher = liesSnapshot();
  const neuerInhalt = JSON.stringify({ firstSeen, stellen });
  const alterInhalt = vorher ? JSON.stringify({ firstSeen: vorher.firstSeen, stellen: vorher.stellen }) : '';
  if (neuerInhalt === alterInhalt) return;

  const snapshot: Snapshot = {
    erstelltAm: new Date().toISOString(),
    firstSeen,
    stellen,
  };
  try {
    fs.writeFileSync(SNAPSHOT_PFAD, JSON.stringify(snapshot, null, 1), 'utf8');
  } catch (fehler) {
    // Snapshot ist ein Sicherheitsnetz, kein Muss — Build läuft weiter.
    console.warn('zvoove: Snapshot konnte nicht geschrieben werden.', fehler);
  }
}

/* ----------------------------------------------------------------------------
 * getJobs — memoisiert: 1 Listen-Fetch pro Build
 * ------------------------------------------------------------------------- */

let jobsPromise: Promise<Job[]> | null = null;

export async function getJobs(): Promise<Job[]> {
  jobsPromise ??= ladeJobs();
  return jobsPromise;
}

async function ladeJobs(): Promise<Job[]> {
  const heute = new Date().toISOString().slice(0, 10);
  const vorher = liesSnapshot();

  let liste: ZvooveStelleListItem[];
  try {
    liste = await mitRetry(() => holeListe());
  } catch (fehler) {
    console.warn(
      'zvoove: Listen-Abruf endgültig fehlgeschlagen — Website wird aus dem ' +
        `Snapshot (${vorher?.erstelltAm || 'unbekannter Stand'}) gebaut. ` +
        'Die Stellen sind damit möglicherweise nicht aktuell.',
      fehler,
    );
    if (!vorher || vorher.stellen.length === 0) {
      throw new Error(
        'zvoove: Weder API noch Snapshot (src/data/jobs-snapshot.json) verfügbar — Build abgebrochen.',
      );
    }
    return vorher.stellen.map((s) =>
      mapStelle(s.liste, s.detail, vorher.firstSeen[s.liste.StelleUuid] ?? heute),
    );
  }

  // Details mit Concurrency-Limit 5. Ein endgültig scheiternder Detail-Abruf
  // wirft und bricht den Build ab (mitRetry reicht den Fehler durch).
  const details = await mitLimit(5, liste, (item) =>
    mitRetry(() => holeDetail(item.StelleUuid)),
  );

  // First-Seen-Ledger fortschreiben: bestehende Einträge bleiben unangetastet,
  // auch für Stellen, die gerade offline sind (taucht eine wieder auf, behält
  // sie ihr ursprüngliches Datum).
  const firstSeen: Record<string, string> = { ...(vorher?.firstSeen ?? {}) };
  for (const item of liste) {
    firstSeen[item.StelleUuid] ??= heute;
  }

  const jobs = liste.map((item, index) =>
    mapStelle(item, details[index], firstSeen[item.StelleUuid]),
  );

  schreibeSnapshot(
    firstSeen,
    liste.map((item, index) => stutzeFuerSnapshot(item, details[index])),
  );

  return jobs;
}
