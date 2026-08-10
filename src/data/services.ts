/**
 * Die vier Geschäftsbereiche der purus AG.
 * Copy stammt aus content/content-library.md (verbindlich) — Texte hier nicht
 * umformulieren, sondern dort pflegen und übernehmen.
 */

export interface Leistungsgruppe {
  titel: string;
  punkte: string[];
}

export interface Bereich {
  slug: string;
  name: string;
  pfad: string;
  /** Startjahr des Bereichs (verifizierte Chronik). */
  seit: string;
  /** Kurzbeschreibung für die Startseite (Bereichs-Liste). */
  kurz: string;
  /** Teaser für den Unternehmens-Hub (/unternehmen/). */
  teaser: string;
  /** Für Service-Schema: prägnante Leistungsbezeichnung. */
  serviceType: string;
  leistungen: Leistungsgruppe[];
}

export const BEREICHE: Bereich[] = [
  {
    slug: 'personal-services',
    name: 'Personal Services',
    pfad: '/unternehmen/personal-services/',
    seit: '2006',
    kurz:
      'Arbeitnehmerüberlassung und Personalvermittlung für gewerblich-technische, kaufmännische sowie Hilfs- und Anlerntätigkeiten. Wir klären erst das Anforderungsprofil, dann beginnt die Suche.',
    teaser:
      'Arbeitnehmerüberlassung und Personalvermittlung — von der kurzfristigen Verstärkung in der Produktion bis zur dauerhaften Besetzung kaufmännischer Stellen. Mit AÜG-Erlaubnis der Regionaldirektion Hessen.',
    serviceType: 'Arbeitnehmerüberlassung und Personalvermittlung',
    leistungen: [
      {
        titel: 'Modelle',
        punkte: [
          'Arbeitnehmerüberlassung (mit Erlaubnis der Regionaldirektion Hessen der Bundesagentur für Arbeit)',
          'Personalvermittlung zur Direkteinstellung',
          'Kurz- und langfristige Personallösungen',
        ],
      },
      {
        titel: 'Tätigkeitsfelder',
        punkte: [
          'Gewerblich-technische Mitarbeitende (z. B. Maschinenführer, Staplerfahrer, Produktionsfachkräfte)',
          'Kaufmännische Mitarbeitende (Verwaltung, Sachbearbeitung, Backoffice)',
          'Hilfs- und Anlerntätigkeiten für Einsteiger und Quereinsteiger',
        ],
      },
      {
        titel: 'Rekrutierung und Beratung',
        punkte: [
          'Regionale und bundesweite Rekrutierung',
          'Beratung zu gesetzlichen Änderungen rund um die Arbeitnehmerüberlassung',
        ],
      },
    ],
  },
  {
    slug: 'facility-services',
    name: 'Facility Services',
    pfad: '/unternehmen/facility-services/',
    seit: '1987',
    kurz:
      'Unterhalts-, Industrie-, Glas- und Grundreinigung, dazu Grünflächenpflege, Winterdienst, Baureinigung und Hausmeisterservice. Dokumentiert nach ISO 9001 und ISO 14001.',
    teaser:
      'Gebäudereinigung in allen Facetten, dazu Außenanlagen, Winterdienst und Hausmeisterservice. Der Bereich, mit dem purus 1987 angefangen hat — und der bis heute den Qualitätsmaßstab des Hauses setzt.',
    serviceType: 'Gebäudereinigung und Facility Services',
    leistungen: [
      {
        titel: 'Gebäudereinigung',
        punkte: [
          'Unterhaltsreinigung',
          'Industriereinigung',
          'Alten- und Pflegeheimreinigung',
          'Glas- und Grundreinigung',
        ],
      },
      {
        titel: 'Außenbereich',
        punkte: ['Grünflächenpflege', 'Winterdienst'],
      },
      {
        titel: 'Weitere Services',
        punkte: ['Baureinigung', 'Hausmeisterservice'],
      },
    ],
  },
  {
    slug: 'airport-services',
    name: 'Airport Services',
    pfad: '/unternehmen/airport-services/',
    seit: '2006',
    kurz:
      'Seit 2006 am Frankfurter Flughafen: Personal für Frachtabfertigung und Bodenverkehrsdienste, auch wenn es kurzfristig sein muss.',
    teaser:
      'Qualifiziertes Personal für Frachtabfertigung und Bodenverkehrsdienste am Frankfurter Flughafen, seit 2006. Unser Standort Kelsterbach liegt wenige Minuten vom Vorfeld entfernt.',
    serviceType: 'Personaldienstleistungen am Frankfurter Flughafen',
    leistungen: [
      {
        titel: 'Abfertigung',
        punkte: [
          'Personal für die Frachtabfertigung',
          'Personal für Bodenverkehrsdienste',
        ],
      },
      {
        titel: 'Personalbereitstellung',
        punkte: [
          'Kurzfristige Bereitstellung qualifizierter Kräfte',
          'Personal für internationale Logistikstandorte',
        ],
      },
      {
        titel: 'Flexibilität',
        punkte: [
          'Unterstützung bei Auftragsspitzen und Personalengpässen',
          'Abstimmung direkt mit Ihrem operativen Team vor Ort',
        ],
      },
    ],
  },
  {
    slug: 'call-center-services',
    name: 'Call Center Services',
    pfad: '/unternehmen/call-center-services/',
    seit: '2009',
    kurz:
      'Inbound, Outbound, Beschwerdemanagement und Backoffice — mit Mitarbeitenden, die auf Ihre Prozesse eingearbeitet werden, bevor sie das erste Gespräch führen.',
    teaser:
      'Erreichbarkeit für Ihre Kunden: Inbound, Outbound, Beschwerdemanagement und Backoffice, seit 2009. Die Teams werden auf Ihre Produkte und Ihren Ton eingearbeitet.',
    serviceType: 'Call Center Services',
    leistungen: [
      {
        titel: 'Kanäle',
        punkte: ['Inbound-Lösungen', 'Outbound-Lösungen', 'Telefonservices'],
      },
      {
        titel: 'Prozesse',
        punkte: ['Beschwerdemanagement', 'Backoffice-Unterstützung'],
      },
    ],
  },
];
