/**
 * Zentrale Datenquelle der purus AG.
 * Enthält ausschließlich verifizierte Fakten — hier nichts schätzen oder ergänzen,
 * ohne dass die Angabe belegt ist (siehe content/content-library.md, Quellenverzeichnis).
 */

export interface Standort {
  id: 'wiesbaden' | 'kelsterbach';
  name: string;
  strasse: string;
  plz: string;
  ort: string;
  pfad: string;
  hinweis?: string;
  /** Geo-Koordinaten sind Näherungswerte (Adress-Ebene), vor Livegang prüfen. */
  geo: { lat: number; lng: number };
}

export const SITE = {
  name: 'purus AG',
  rechtsform: 'Aktiengesellschaft',
  domain: 'https://www.purus.de',
  titleStartseite: 'purus AG — Personaldienstleister in Wiesbaden seit 1987',
  claim: 'Wir zeigen, wie es richtig geht.',
  wertformel: 'Persönlich. Schnell. Verbindlich.',
  gruendungsjahr: '1987',
  gruender: 'Haci Güventürk',
  vorstandsvorsitzender: 'Haci Güventürk',
  email: 'info@purus.de',
  telefon: { anzeige: '0611 98635-0', e164: '+49611986350' },
  fax: { anzeige: '0611 98635-99', e164: '+496119863599' },
  oeffnungszeiten: {
    anzeige: 'Mo.–Fr. 08:30–17:30 Uhr',
    schema: {
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:30',
      closes: '17:30',
    },
  },
  register: {
    hrb: 'HRB 25118',
    gericht: 'Amtsgericht Wiesbaden',
    ustId: 'DE 157023563',
  },
  aueg: {
    text: 'Erlaubnis zur Arbeitnehmerüberlassung',
    behoerde: 'Regionaldirektion Hessen der Bundesagentur für Arbeit',
    behoerdeAdresse: 'Saonestraße 2–4, 60528 Frankfurt am Main',
    seit: '2006',
  },
  zertifizierung: {
    normen: ['ISO 9001', 'ISO 14001'],
    stelle: 'TÜV Süd',
    seit: '2007',
  },
  datenschutz: {
    name: 'Daniela Kirall',
    telefon: { anzeige: '0611 98635-81', e164: '+496119863581' },
    email: 'datenschutz@purus.de',
  },
} as const;

export const STANDORTE: Standort[] = [
  {
    id: 'wiesbaden',
    name: 'Zentrale Wiesbaden',
    strasse: 'Hagenauer Straße 1',
    plz: '65203',
    ort: 'Wiesbaden',
    pfad: '/standorte/wiesbaden/',
    // Näherung für Hagenauer Straße 1 — vor Livegang exakt bestimmen.
    geo: { lat: 50.0432, lng: 8.1913 },
  },
  {
    id: 'kelsterbach',
    name: 'Standort Kelsterbach',
    strasse: 'Am Weiher 2',
    plz: '65451',
    ort: 'Kelsterbach',
    pfad: '/standorte/kelsterbach/',
    hinweis: 'Nähe Frankfurter Flughafen',
    // Näherung für Am Weiher 2 — vor Livegang exakt bestimmen.
    geo: { lat: 50.062, lng: 8.5297 },
  },
];

/** Reihenfolge und Wortlaut laut Content-Library (Startseite, Kennzahlen-Leiste). */
export const KENNZAHLEN = [
  { wert: '35+', label: 'Jahre Erfahrung' },
  { wert: '200+', label: 'Mitarbeitende im Einsatz' },
  { wert: '70+', label: 'Unternehmen als Kunden' },
  { wert: '2', label: 'Standorte im Rhein-Main-Gebiet' },
] as const;

export interface SocialProfil {
  plattform: 'LinkedIn' | 'YouTube' | 'Instagram' | 'Xing' | 'Facebook' | 'X';
  url: string;
}

/**
 * TODO: Die sechs Plattformen (LinkedIn, YouTube, Instagram, Xing, Facebook, X)
 * sind verifiziert, die konkreten Profil-URLs jedoch noch nicht — auch im
 * Relaunch-Projekt sind keine hinterlegt. Sobald die URLs geprüft vorliegen,
 * hier eintragen: Footer (Icons) und Organization-Schema (sameAs) greifen
 * dann automatisch. Bis dahin bleibt die Liste leer und sameAs entfällt.
 */
export const SOCIALS: SocialProfil[] = [];
