/**
 * Zuordnung von zvoove-Stellen zu Branchen- und Standortseiten.
 *
 * Grundlage ist der Stellentitel (Branche) bzw. der Einsatzort (Standort) —
 * mehr strukturierte Daten gibt die API nicht her: das Feld `Abteilung` ist
 * ATS-internes Vokabular ("gewerblich", "Helfer"), nicht die purus-Bereiche.
 *
 * Regeln:
 * - Eine Stelle darf auf mehreren Branchenseiten erscheinen (z. B.
 *   "Produktionsmitarbeiter mit Staplerschein" unter Produktion UND Lager).
 * - Kein Branchen-Match → die Stelle erscheint nur unter /bewerber/.
 * - Standorte sind disjunkt: wiesbaden vor kelsterbach vor rhein-main
 *   (rhein-main fängt alle übrigen Orte auf).
 *
 * Die Muster sind gegen die echten 36 Stellen vom 10.08.2026 geprüft
 * (src/data/jobs-snapshot.json).
 */

import type { Job } from './zvoove';

export type BrancheSlug =
  | 'produktion-industrie'
  | 'lager-logistik'
  | 'handwerk-technik'
  | 'reinigung-gebaeudeservice'
  | 'buero-verwaltung';

export type StandortSlug = 'wiesbaden' | 'kelsterbach' | 'rhein-main';

/** Anzeigename je Branche — für Tags auf Job-Karten und Verlinkungen. */
export const BRANCHEN_LABELS: Record<BrancheSlug, string> = {
  'produktion-industrie': 'Produktion & Industrie',
  'lager-logistik': 'Lager & Logistik',
  'handwerk-technik': 'Handwerk & Technik',
  'reinigung-gebaeudeservice': 'Reinigung & Gebäudeservice',
  'buero-verwaltung': 'Büro & Verwaltung',
};

export const STANDORT_LABELS: Record<StandortSlug, string> = {
  wiesbaden: 'Wiesbaden',
  kelsterbach: 'Kelsterbach & Frankfurt Flughafen',
  'rhein-main': 'Rhein-Main-Gebiet',
};

/**
 * Titel-Muster je Branche. Bewusst Wortstämme statt voller Berufsbezeichnungen,
 * damit Varianten ("Gabelstaplerfahrer", "Staplerschein") mitgefangen werden.
 *
 * Vorsicht bei "Gebäude": "Gebäudetechnik" gehört zu Handwerk & Technik,
 * deshalb matcht Reinigung auf "reinig…"/Hausmeister/Objektleiter, nicht auf
 * das bloße Wort "Gebäude".
 *
 * Küche/Spül/Gastro fängt die Gastronomie-Zuarbeit am Flughafen ab
 * (Küchenhilfe/Spülkraft) — sie gehört bei purus zur Reinigungs- und
 * Servicewelt. Ohne diesen Fallback bliebe die Stelle die einzige ohne
 * Branchen-Link (geprüft gegen den Snapshot vom 10.08.2026).
 */
const BRANCHEN_MUSTER: Record<BrancheSlug, RegExp> = {
  'produktion-industrie':
    /produktion|maschinen|chemi|pharma|lebensmittel|laborant|bäcker|konditor|metzger|industrielle/i,
  'lager-logistik': /lager|stapler|logistik|kommissionier|packer|versand|vorfeld/i,
  'handwerk-technik':
    /mechaniker|mechatroniker|elektroniker|elektriker|lackierer|techniker|schlosser|gebäudetechnik/i,
  'reinigung-gebaeudeservice':
    /reinigung|reiniger|hausmeister|objektleiter|immobilienbetreuung|küche|spül|gastro/i,
  'buero-verwaltung':
    /assistenz|vertrieb|kaufmännisch|sachbearbeit|büro|verwaltung|backoffice|kundenservice/i,
};

/**
 * Reihenfolge für die EINE Hauptbranche einer Stelle (Detailseiten-Link,
 * Karten-Tag). Büro zuerst, damit "Teamassistenz … (Gebäudereinigung)" und
 * "Vertriebsmitarbeiter … Gebäudereinigung" als Büro/Vertrieb gelten;
 * Handwerk vor Produktion, damit Techniker-Titel nicht im Produktions-Muster
 * hängen bleiben.
 */
const HAUPTBRANCHE_REIHENFOLGE: BrancheSlug[] = [
  'buero-verwaltung',
  'handwerk-technik',
  'produktion-industrie',
  'lager-logistik',
  'reinigung-gebaeudeservice',
];

/** Alle Stellen, die auf die Branchenseite `brancheSlug` gehören. */
export function matchJobsToBranche(jobs: Job[], brancheSlug: string): Job[] {
  const muster = BRANCHEN_MUSTER[brancheSlug as BrancheSlug];
  if (!muster) return [];
  return jobs.filter((job) => muster.test(job.titel));
}

function standortVonOrt(ort: string): StandortSlug {
  const normalisiert = ort.toLowerCase();
  if (normalisiert.includes('wiesbaden')) return 'wiesbaden';
  // Kelsterbach-Seite deckt das Flughafenumfeld ab: "Frankfurt Flughafen",
  // "Frankfurt am Main / Flughafen". Das bloße "Frankfurt am Main" fällt
  // in den Rhein-Main-Sammler.
  if (normalisiert.includes('kelsterbach') || normalisiert.includes('flughafen')) {
    return 'kelsterbach';
  }
  return 'rhein-main';
}

/** Alle Stellen, die auf die Standortseite `standortSlug` gehören. */
export function matchJobsToStandort(jobs: Job[], standortSlug: string): Job[] {
  if (standortSlug !== 'wiesbaden' && standortSlug !== 'kelsterbach' && standortSlug !== 'rhein-main') {
    return [];
  }
  return jobs.filter((job) => standortVonOrt(job.ort) === standortSlug);
}

/** Hauptbranche einer Stelle — null, wenn kein Muster greift. */
export function brancheForJob(job: Job): BrancheSlug | null {
  for (const slug of HAUPTBRANCHE_REIHENFOLGE) {
    if (BRANCHEN_MUSTER[slug].test(job.titel)) return slug;
  }
  return null;
}

/** Standort-Zuordnung einer Stelle (rhein-main fängt alles Übrige auf). */
export function standortForJob(job: Job): StandortSlug {
  return standortVonOrt(job.ort);
}

/**
 * Ähnliche Stellen: gleiche Hauptbranche zählt doppelt, gleicher Ort einfach.
 * Stabile Reihenfolge (Original-Sortierung der Jobbörse als Tiebreaker),
 * die Stelle selbst ist ausgeschlossen.
 */
export function similarJobs(jobs: Job[], job: Job, max = 3): Job[] {
  const branche = brancheForJob(job);
  const standort = standortForJob(job);

  return jobs
    .filter((kandidat) => kandidat.uuid !== job.uuid)
    .map((kandidat, index) => {
      let punkte = 0;
      if (branche !== null && brancheForJob(kandidat) === branche) punkte += 2;
      if (standortForJob(kandidat) === standort) punkte += 1;
      if (kandidat.ort.length > 0 && kandidat.ort === job.ort) punkte += 1;
      return { kandidat, punkte, index };
    })
    .sort((a, b) => b.punkte - a.punkte || a.index - b.index)
    .slice(0, max)
    .map((eintrag) => eintrag.kandidat);
}
