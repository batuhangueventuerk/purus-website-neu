/**
 * Die drei Standort-Landingpages: Wiesbaden, Kelsterbach und das
 * Einsatzgebiet Rhein-Main.
 *
 * Copy stammt verbatim aus content/content-library.md (verbindlich).
 * `isRegion: true` markiert das Einsatzgebiet Rhein-Main — es hat keine
 * eigene Adresse und bekommt deshalb KEIN LocalBusiness-Schema (nur die
 * BreadcrumbList der Breadcrumbs-Komponente). Die NAP-Daten der echten
 * Standorte liegen in src/data/site.ts (STANDORTE) und werden auf den
 * Seiten von dort gezogen — eine Quelle, kein doppeltes Pflegen.
 *
 * Slugs sind der verbindliche Kontrakt mit src/lib/match.ts
 * (matchJobsToStandort).
 */

import type { StandortSlug } from '../lib/match';

export interface StandortTextblock {
  titel: string;
  absaetze: string[];
  link?: { label: string; pfad: string };
}

export interface StandortSeite {
  slug: StandortSlug;
  /** Kurzname, z. B. "Wiesbaden". */
  name: string;
  pfad: string;
  /** true = Einsatzgebiet ohne eigene Adresse (kein LocalBusiness-Schema). */
  isRegion: boolean;
  /**
   * Title nach Muster "Suchkeyword Stadt" (z. B. "Zeitarbeit Rhein-Main") —
   * "| purus AG" hängt buildTitle() an. Die H1 bleibt redaktionell.
   */
  title: string;
  description: string;
  h1: string;
  /** Mono-Faktenzeile im Hero — nur verifizierte Angaben. */
  fakten: string;
  /** Neutrale Einleitung — zugleich Hero-Lead. */
  einleitung: string;
  /** Für den Hub /standorte/. */
  hub: { label: string; text: string; cta: string };
  /** Kontakt-/Adressabschnitt (neutral formuliert). */
  erreichbarkeit: { titel: string; text: string };
  /** Block Bewerber (Du) — die Stellenliste wird dynamisch ergänzt. */
  bewerber: StandortTextblock & { jobsLeerHinweis: string; jobsNachsatz?: string; ctaLabel: string };
  /** Block Unternehmen (Sie). */
  unternehmen: StandortTextblock & { ctaLabel: string };
  /** Nur rhein-main: die Region in echten Einsatzorten (Stand des Snapshots). */
  einsatzorte?: { titel: string; intro: string; orte: { ort: string; text: string }[] };
  /** Bereiche vor Ort — Slugs aus src/data/services.ts. */
  bereiche: { titel: string; intro: string; slugs: string[] };
  /** Zusatzabschnitt (Geschichte / Zusammenspiel / Anbindung). */
  extra: StandortTextblock;
  /** CTA-Schluss (Nacht-Band) — neutral, keine gemischte Anrede. */
  ctaSchluss: {
    titel: string;
    text: string;
    primaer: { label: string; href: string };
    sekundaer?: { label: string; href: string };
  };
}

export const STANDORT_SEITEN: StandortSeite[] = [
  {
    slug: 'wiesbaden',
    name: 'Wiesbaden',
    pfad: '/standorte/wiesbaden/',
    isRegion: false,
    title: 'Zeitarbeit & Personaldienstleister Wiesbaden',
    description:
      'Zeitarbeit und Personaldienstleistungen in Wiesbaden: Die purus AG sitzt seit 1987 in der Stadt, seit 2007 in Schierstein. Jobs, Dienstleistungen, Kontakt.',
    h1: 'purus AG in Wiesbaden: die Zentrale',
    fakten: 'Hagenauer Straße 1 · 65203 Wiesbaden · seit 1987',
    einleitung:
      'Wiesbaden ist nicht einfach ein Standort der purus AG — es ist die Stadt, in der alles angefangen hat. 1987 gründete Haci Güventürk hier als 21-jähriger Student einen Ein-Mann-Reinigungsbetrieb. 1992 wurde daraus die purus Gebäudereinigung GmbH, 2010 die purus AG. Seit 2007 sitzt das Unternehmen im Stadtteil Schierstein, in der Hagenauer Straße 1. Von hier aus werden alle vier Geschäftsbereiche gesteuert: Personal, Facility, Airport und Call Center Services.',
    hub: {
      label: 'Wiesbaden — Zentrale',
      text: 'purus AG, Hagenauer Straße 1, 65203 Wiesbaden. Hier sitzt das Unternehmen seit den Anfängen 1987, seit 2007 in Schierstein.',
      cta: 'Standort Wiesbaden ansehen',
    },
    erreichbarkeit: {
      titel: 'So erreichst du uns — so erreichen Sie uns',
      text: 'Für ein persönliches Gespräch — ob Bewerbung oder Auftragsanfrage — vereinbare am besten vorab einen Termin unter 0611 98635-0, damit die richtige Ansprechperson Zeit für dich beziehungsweise für Sie hat.',
    },
    bewerber: {
      titel: 'Jobs in Wiesbaden',
      absaetze: [
        'Wiesbaden ist der Ort mit den meisten offenen Stellen bei purus. Die Bandbreite reicht von gewerblichen Einsätzen in Produktion und Lager über die Reinigung bis zu kaufmännischen Positionen in der Zentrale — vieles davon kannst du ohne Ausbildung antreten, und eines ist selbst eine Ausbildung: Gebäudereiniger ist ein anerkannter Handwerksberuf, den purus in Wiesbaden ausbildet.',
        'Das hier sind die aktuellen Stellen aus der Jobbörse:',
      ],
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen in Wiesbaden. Das ändert sich laufend — melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      jobsNachsatz:
        'Auffällig daran: Ein guter Teil dieser Stellen sind interne Positionen — du arbeitest dann nicht bei einem Einsatzbetrieb, sondern für purus selbst, vom Vertrieb bis zur Ausbildung im Gebäudereiniger-Handwerk. Dein Vorstellungsgespräch findet in der Regel hier in der Hagenauer Straße statt. Du lernst also von Anfang an die Menschen kennen, mit denen du später zu tun hast.',
      ctaLabel: 'Alle offenen Stellen ansehen',
    },
    unternehmen: {
      titel: 'Dienstleistungen für Wiesbadener Unternehmen',
      absaetze: [
        'Für Unternehmen in Wiesbaden und Umgebung ist die Zentrale der direkteste Weg zu allen vier Geschäftsbereichen. Kurze Distanzen zahlen sich hier praktisch aus: Objektbegehungen in der Stadt sind schnell terminiert, Disposition und Objektleitung sitzen vor Ort, und wenn es ein persönliches Gespräch braucht, sind Sie in wenigen Minuten bei uns — oder wir bei Ihnen.',
        'Die Nähe hat auch eine zweite Dimension: purus ist seit fast vier Jahrzehnten Teil der Wiesbadener Wirtschaft. Das Unternehmen ist hier gegründet worden, beschäftigt hier Mitarbeitende und bildet hier aus. Wenn Sie einen Dienstleister suchen, der die Stadt kennt und bleibt, sind Sie an der richtigen Adresse.',
        'Der Einstieg ist bewusst unkompliziert: Am Anfang steht ein Gespräch unter 0611 98635-0 oder eine Nachricht über das Kontaktformular — die Einschätzung kommt aus dem Haus, denn entschieden wird in Wiesbaden, nicht in einer entfernten Konzernzentrale. Dass die Zusagen halten, ist dabei kein Versprechen, sondern dokumentiert: Das Qualitäts- und Umweltmanagement der purus AG ist seit 2007 vom TÜV Süd nach ISO 9001 und ISO 14001 zertifiziert.',
      ],
      ctaLabel: 'Anfrage an die Zentrale senden',
    },
    bereiche: {
      titel: 'Vier Bereiche, gesteuert aus der Hagenauer Straße',
      intro:
        'Alle vier Geschäftsbereiche der purus AG werden aus der Wiesbadener Zentrale geführt:',
      slugs: ['personal-services', 'facility-services', 'airport-services', 'call-center-services'],
    },
    extra: {
      titel: 'Fast vier Jahrzehnte Wiesbaden',
      absaetze: [
        'Die Stationen des Unternehmens sind zugleich Stationen in dieser Stadt: die Gründung 1987, die GmbH ab 1992 — mit über 100 Mitarbeitenden schon nach einem Jahr —, der Umzug nach Schierstein und die TÜV-Zertifizierung nach ISO 9001 und ISO 14001 im Jahr 2007, die Umfirmierung zur AG 2010. Wer mehr über den Weg von einem Mob und einem Lächeln zur purus AG lesen will, findet die ganze Geschichte auf der Über-uns-Seite.',
      ],
      link: { label: 'Die purus-Geschichte lesen', pfad: '/ueber-uns/' },
    },
    ctaSchluss: {
      titel: 'Der direkte Draht in die Zentrale',
      text: 'Ein Anruf genügt — für Bewerbungen wie für Anfragen: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
      primaer: { label: 'Kontakt aufnehmen', href: '/kontakt/' },
      sekundaer: { label: 'Offene Stellen ansehen', href: '/bewerber/' },
    },
  },
  {
    slug: 'kelsterbach',
    name: 'Kelsterbach',
    pfad: '/standorte/kelsterbach/',
    isRegion: false,
    title: 'Zeitarbeit Kelsterbach am Frankfurter Flughafen',
    description:
      'Zeitarbeit am Frankfurter Flughafen: purus in Kelsterbach organisiert Personal für Frachtabfertigung, Reinigung und Gastronomie-Zuarbeit. Jobs und Kontakt.',
    h1: 'purus AG in Kelsterbach: nah am Frankfurter Flughafen',
    fakten: 'Am Weiher 2 · 65451 Kelsterbach · seit 2006 am Flughafen',
    einleitung:
      'Kelsterbach liegt direkt an der Nordwestgrenze des Frankfurter Flughafens — und genau deshalb ist purus hier. Seit das Unternehmen 2006 die Airport Services aufgebaut hat, braucht es einen Ort, von dem aus Einsätze am Flughafen ohne lange Wege organisiert werden können. Der Standort Am Weiher 2 ist dieser Ort: die operative Basis für alles, was bei purus mit dem Flughafen zu tun hat.',
    hub: {
      label: 'Kelsterbach — am Frankfurter Flughafen',
      text: 'purus AG, Am Weiher 2, 65451 Kelsterbach. Der Standort für alles rund um die Airport Services, wenige Minuten vom Flughafen.',
      cta: 'Standort Kelsterbach ansehen',
    },
    erreichbarkeit: {
      titel: 'Adresse und Kontakt',
      text: 'Anfragen und Terminvereinbarungen laufen über die Zentrale in Wiesbaden: Telefon 0611 98635-0, E-Mail info@purus.de, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
    },
    bewerber: {
      titel: 'Jobs am Frankfurter Flughafen',
      absaetze: [
        'Wenn du am Flughafen arbeiten willst, ist Kelsterbach dein purus-Standort. Typische Einsätze führen aufs Vorfeld, in die Flugzeug- und Terminalreinigung oder in die Gastronomie-Zuarbeit — als Minijob, in Teilzeit oder in Vollzeit, oft im Schichtbetrieb. Sag uns, welches Modell in dein Leben passt.',
        'Das hier sind die aktuellen Stellen aus der Jobbörse — alle Einsatzorte am oder direkt am Frankfurter Flughafen:',
      ],
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen am Flughafen. Das Frachtgeschäft bewegt sich schnell — melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      jobsNachsatz:
        'Der Flughafen ist ein Arbeitsplatz mit eigenen Regeln: Sicherheitsbereiche, Ausweise, feste Abläufe. Das klingt nach Aufwand, hat aber eine gute Seite — die Jobs sind planbar, die Aufgaben klar umrissen, und du arbeitest an einem Ort, an dem rund um die Uhr etwas passiert. Welche Voraussetzungen du für deinen konkreten Einsatz brauchst, besprechen wir vor dem Start; wir sagen dir genau, welche Unterlagen nötig sind.',
      ctaLabel: 'Alle offenen Stellen ansehen',
    },
    unternehmen: {
      titel: 'Ihr Partner für Personal am Flughafen',
      absaetze: [
        'Für Betriebe am und um den Frankfurter Flughafen ist die Nähe des Standorts Kelsterbach ein handfester Vorteil: Wenn im Schichtplan kurzfristig eine Lücke entsteht, entscheidet nicht nur die Schnelligkeit der Disposition, sondern auch die geographische Distanz. purus stellt seit 2006 Personal für Frachtabfertigung und Bodenverkehrsdienste — und kennt die Anforderungen, die dieser Standort an Mitarbeitende stellt, aus fast zwei Jahrzehnten eigener Praxis.',
        'Auch jenseits der klassischen Abfertigung arbeitet purus am Flughafen: in der Flugzeug- und Terminalreinigung sowie in der Gastronomie-Zuarbeit. Wenn Ihr Bedarf zwischen den Bereichen liegt, müssen Sie ihn nicht selbst sortieren — schildern Sie ihn einfach, wir ordnen ihn intern dem richtigen Team zu.',
        'Für kurzfristige Lücken zählt am Flughafen beides: eine Disposition, die schnell reagiert, und Wege, die kurz sind. Hier ist beides der Normalfall — der Standort liegt wenige Minuten vom Flughafen, und Ihr Anliegen landet bei einem festen Ansprechpartner statt in einer Warteschleife. Erreichbar sind wir Montag bis Freitag von 08:30 bis 17:30 Uhr unter 0611 98635-0.',
      ],
      ctaLabel: 'Personalbedarf am Flughafen schildern',
    },
    bereiche: {
      titel: 'Diese Bereiche arbeiten vom Standort Kelsterbach aus',
      intro:
        'Kelsterbach ist die operative Basis fürs Flughafenumfeld — getragen von zwei Geschäftsbereichen:',
      slugs: ['airport-services', 'facility-services'],
    },
    extra: {
      titel: 'Zwei Standorte, eine Organisation',
      absaetze: [
        'Kelsterbach ist bewusst schlank aufgestellt: Die operative Nähe zum Flughafen liegt hier, Verwaltung, Vertragswesen und die übrigen Geschäftsbereiche sitzen in der Wiesbadener Zentrale. Für dich als Bewerber und für Sie als Kunde ändert das nichts am Weg: Erster Kontakt ist immer die 0611 98635-0 — intern landet das Anliegen dann automatisch am richtigen Standort.',
      ],
      link: { label: 'Zentrale Wiesbaden ansehen', pfad: '/standorte/wiesbaden/' },
    },
    ctaSchluss: {
      titel: 'Personal oder Job am Flughafen',
      text: 'Beides läuft über die Zentrale: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
      primaer: { label: 'Offene Stellen ansehen', href: '/bewerber/' },
      sekundaer: { label: 'Personalbedarf schildern', href: '/kontakt/' },
    },
  },
  {
    slug: 'rhein-main',
    name: 'Rhein-Main',
    pfad: '/standorte/rhein-main/',
    isRegion: true,
    title: 'Zeitarbeit Rhein-Main',
    description:
      'Zeitarbeit im Rhein-Main-Gebiet: purus besetzt Stellen von Taunusstein über Bad Schwalbach und Hochheim bis Frankfurt — gesteuert aus Wiesbaden und Kelsterbach.',
    h1: 'Das Rhein-Main-Gebiet: Einsatzgebiet der purus AG',
    fakten: 'Taunusstein bis Frankfurt · gesteuert aus Wiesbaden & Kelsterbach',
    einleitung:
      'purus hat zwei Adressen — gearbeitet wird aber in einer ganzen Region. Die offenen Stellen in der Jobbörse zeichnen die Landkarte ziemlich genau: Sie reichen von Taunusstein und Bad Schwalbach im Untertaunus über Niedernhausen und Eppstein bis nach Hochheim am Main, Frankfurt und in den Raum Mainz. Eine eigene Niederlassung gibt es an diesen Orten nicht — und das ist Absicht: Statt vieler Büros unterhält purus zwei Standorte und kurze Wege.',
    hub: {
      label: 'Rhein-Main — das Einsatzgebiet',
      text: 'Von Taunusstein bis Hochheim, von Bad Schwalbach bis Frankfurt: wo purus tatsächlich arbeitet.',
      cta: 'Einsatzgebiet Rhein-Main ansehen',
    },
    erreichbarkeit: {
      titel: 'Gesteuert aus Wiesbaden und Kelsterbach',
      text: 'Alle Einsätze in der Region werden aus der Zentrale in Wiesbaden und — für das Flughafenumfeld — aus Kelsterbach gesteuert. Ein Anruf genügt in beiden Fällen: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
    },
    bewerber: {
      titel: 'Arbeiten, wo du wohnst',
      absaetze: [
        'Der vielleicht größte Vorteil einer regional aufgestellten Firma: Du musst nicht nach Wiesbaden pendeln, um für purus zu arbeiten. Wenn du in Taunusstein, Bad Schwalbach oder Niedernhausen wohnst, liegt dein Einsatzort oft ein paar Minuten von deiner Haustür entfernt — gerade im Untertaunus, wo lange Pendelwege sonst zum Alltag gehören.',
        'Zwei Dinge solltest du wissen. Erstens: Viele Einsätze in der Region laufen im Schichtbetrieb, teils nachts und am Wochenende — prüf ehrlich, ob das zu deinem Leben passt, und sag es uns im Gespräch. Zweitens: Die Einsatzorte ändern sich mit der Auftragslage. Wenn dein Wohnort heute nicht dabei ist, heißt das nicht, dass es dort nie Einsätze gibt. Melde dich initiativ, dann berücksichtigen wir dich, sobald in deiner Nähe etwas aufgeht.',
        'Das hier sind die aktuellen Stellen in der Region — außerhalb von Wiesbaden und dem Flughafenumfeld, die eigene Standortseiten haben:',
      ],
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen in der Region außerhalb von Wiesbaden und dem Flughafenumfeld. Melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      ctaLabel: 'Alle Stellen nach Ort durchsuchen',
    },
    unternehmen: {
      titel: 'Ein Partner für die ganze Region',
      absaetze: [
        'Wenn Ihr Betrieb in Hochheim, Eppstein oder im Untertaunus sitzt, kennen Sie das Problem: Viele Dienstleister konzentrieren sich auf die Kernstädte, und je weiter draußen das Werk liegt, desto dünner wird das Angebot. purus arbeitet nachweislich genau dort — die Einsatzorte oben stammen aus laufenden Rekrutierungen für Betriebe in diesen Orten.',
        'Dabei hilft ein struktureller Vorteil: Wir rekrutieren Mitarbeitende bevorzugt in der Nähe des Einsatzortes. Wer keinen weiten Arbeitsweg hat, kommt zuverlässiger, bleibt länger und springt bei kurzfristigen Schichtlücken eher ein. Für Sie bedeutet das stabilere Besetzungen — auch abseits der großen Städte.',
        'Und wenn Ihr Standort in der Region liegt, die Aufgabe aber über Personal hinausgeht: Facility-, Airport- und Call-Center-Leistungen erbringt purus im selben Einzugsgebiet.',
      ],
      ctaLabel: 'Bedarf in Ihrer Region schildern',
    },
    einsatzorte: {
      titel: 'Wo purus aktuell arbeitet',
      intro:
        'Ein Blick in die Jobbörse zeigt die tatsächlichen Einsatzorte — keine Marketing-Landkarte, sondern reale Stellen:',
      orte: [
        {
          ort: 'Taunusstein',
          text: 'Maschinenführer, Produktionshelfer und Produktionsmitarbeiter im Schichtbetrieb',
        },
        {
          ort: 'Bad Schwalbach',
          text: 'Helfer in der Lebensmittelherstellung, Maschinenbediener, Staplerfahrer und Laborant',
        },
        {
          ort: 'Niedernhausen',
          text: 'Lagerhelfer mit Staplerschein, Maschinenbediener und Laborant',
        },
        { ort: 'Eppstein', text: 'Maschinenbediener mit Option auf Übernahme' },
        {
          ort: 'Hochheim am Main',
          text: 'Maschinenbediener sowie Bäcker, Konditor oder Metzger für die industrielle Herstellung',
        },
        {
          ort: 'Frankfurt am Main und Frankfurt Flughafen',
          text: 'Technik-, Reinigungs- und Vorfeld-Jobs',
        },
        {
          ort: 'Raum Mainz / Budenheim',
          text: 'Produktionsmitarbeiter und Produktionsfachkraft Chemie',
        },
        {
          ort: 'Limburg',
          text: 'Fahrzeuglackierer — die Region endet für uns nicht an der Kreisgrenze',
        },
      ],
    },
    bereiche: {
      titel: 'Alle vier Bereiche im selben Einzugsgebiet',
      intro:
        'Personal, Reinigung, Flughafen oder Erreichbarkeit — purus erbringt alle vier Leistungen in derselben Region:',
      slugs: ['personal-services', 'facility-services', 'airport-services', 'call-center-services'],
    },
    extra: {
      titel: 'Zwei Adressen für eine Region',
      absaetze: [
        'Die Zentrale liegt in der Hagenauer Straße 1 in Wiesbaden, der zweite Standort Am Weiher 2 in Kelsterbach, wenige Minuten vom Frankfurter Flughafen. Von dort aus betreut purus Einsätze und Objekte in der ganzen Region — von Taunusstein über Hochheim bis Frankfurt.',
      ],
      link: { label: 'Standorte und Anfahrt ansehen', pfad: '/standorte/' },
    },
    ctaSchluss: {
      titel: 'Ein Anruf für die ganze Region',
      text: 'Egal ob Taunusstein, Hochheim oder Frankfurt: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
      primaer: { label: 'Alle offenen Stellen ansehen', href: '/bewerber/' },
      sekundaer: { label: 'Bedarf schildern', href: '/kontakt/' },
    },
  },
];
