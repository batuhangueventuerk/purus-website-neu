/**
 * Die fünf Branchen-Landingpages.
 * Copy stammt verbatim aus content/content-library.md (verbindlich) — Texte
 * dort pflegen und hier übernehmen, nicht umformulieren.
 *
 * Die statischen Stellen-Aufzählungen der Library („Diese Stellen gibt es
 * gerade wirklich") werden auf den Seiten NICHT statisch gerendert, sondern
 * dynamisch über getJobs() + matchJobsToBranche() — die Library nennt die
 * Texte ausdrücklich den redaktionellen Rahmen dafür.
 *
 * Slugs sind der verbindliche Kontrakt mit src/lib/match.ts.
 */

import type { BrancheSlug } from '../lib/match';

export interface BranchenAbschnitt {
  titel: string;
  text: string;
  /** Optionaler weiterführender Link am Ende des Abschnitts. */
  link?: { label: string; pfad: string };
}

export interface Branche {
  slug: BrancheSlug;
  /** Anzeigename, z. B. „Produktion und Industrie". */
  name: string;
  pfad: string;
  /** Title nach Muster "Keyword Stadt" — "| purus AG" hängt buildTitle() an. */
  title: string;
  description: string;
  h1: string;
  /** Mono-Faktenzeile im Hero — nur verifizierte Angaben. */
  fakten: string;
  /** Neutrale Einleitung (keine direkte Anrede) — zugleich Hero-Lead. */
  einleitung: string;
  /** Kurzbeschreibung für den Hub /branchen/. */
  hubKurz: string;
  hubCta: string;
  /** Block 1 — Bewerber, durchgehend Du. */
  bewerber: {
    titel: string;
    jobsTitel: string;
    jobsIntro: string;
    /** Ehrlicher Hinweis, falls aktuell keine Stelle matcht (Du-Ansprache). */
    jobsLeerHinweis: string;
    /** Optionaler Absatz direkt unter der Stellenliste. */
    jobsNachsatz?: string;
    abschnitte: BranchenAbschnitt[];
    ctaLabel: string;
  };
  /** Block 2 — Unternehmen, durchgehend Sie. */
  unternehmen: {
    titel: string;
    abschnitte: BranchenAbschnitt[];
    ctaLabel: string;
  };
  /** Zuständige Geschäftsbereiche (Slugs aus src/data/services.ts). */
  bereichSlugs: string[];
  /** CTA-Schluss (Nacht-Band) — neutral formuliert, keine gemischte Anrede. */
  ctaSchluss: { titel: string; text: string };
}

/**
 * Der Bewerbungsablauf in vier Schritten — verifizierte Prozessbeschreibung
 * von der /bewerber/-Seite (Content-Library), Du-Ansprache. Wird im
 * Bewerber-Block jeder Branchenseite gerendert: eine echte Sequenz.
 */
export const BEWERBUNGS_SCHRITTE: ReadonlyArray<{ titel: string; text: string }> = [
  {
    titel: 'Stelle finden oder initiativ melden.',
    text: 'Such dir in der Jobbörse eine Stelle aus. Ist nichts Passendes dabei, melde dich trotzdem — per Telefon oder über das Kontaktformular. Wir wissen oft schon vor der Veröffentlichung, was als Nächstes gebraucht wird.',
  },
  {
    titel: 'Bewerbung abschicken.',
    text: 'Für den Anfang reicht dein Lebenslauf. Zeugnisse und Nachweise kannst du nachreichen, wenn wir sie brauchen.',
  },
  {
    titel: 'Persönliches Gespräch.',
    text: 'Wir melden uns bei dir und laden dich zu einem Gespräch ein — in Wiesbaden, in Kelsterbach oder telefonisch. Dabei klären wir, was du kannst, was du willst und welche Einsätze dazu passen.',
  },
  {
    titel: 'Vertrag und erster Arbeitstag.',
    text: 'Passt es für beide Seiten, bekommst du deinen Arbeitsvertrag bei purus. Vor dem ersten Tag weißt du, wo du arbeitest, in welcher Schicht und wer dein Ansprechpartner ist.',
  },
];

export const BRANCHEN: Branche[] = [
  {
    slug: 'produktion-industrie',
    name: 'Produktion und Industrie',
    pfad: '/branchen/produktion-industrie/',
    title: 'Produktion und Industrie Rhein-Main',
    description:
      'Produktionsjobs in Taunusstein, Wiesbaden und Rhein-Main — und Produktionspersonal für Unternehmen: Maschinenführer, Helfer, Fachkräfte. Von purus.',
    h1: 'Produktion und Industrie: Jobs und Personal im Rhein-Main-Gebiet',
    fakten: 'Chemie · Pharma · Lebensmittel — Taunusstein bis Hochheim',
    einleitung:
      'Produktion ist der Kern des gewerblichen Geschäfts von purus. Zwischen Taunusstein, Wiesbaden, Niedernhausen, Bad Schwalbach und Hochheim laufen Fertigungen für Chemie, Pharma und Lebensmittel — und fast immer im Schichtbetrieb. Auf dieser Seite steht, was das für Jobsuchende bedeutet und was für Unternehmen, die Produktionspersonal brauchen.',
    hubKurz:
      'Maschinenführung, Produktionshilfe, Chemie und Lebensmittelherstellung — der größte Teil unserer gewerblichen Einsätze.',
    hubCta: 'Produktion und Industrie ansehen',
    bewerber: {
      titel: 'Dein Job in der Produktion',
      jobsTitel: 'Diese Stellen gibt es gerade wirklich',
      jobsIntro:
        'Das sind keine Beispiel-Berufe, sondern offene Stellen aus unserer Jobbörse:',
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen in diesem Bereich. Das ändert sich mit der Auftragslage — melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      abschnitte: [
        {
          titel: 'Was du mitbringen solltest',
          text: 'Für Helfertätigkeiten brauchst du keine Ausbildung — Zuverlässigkeit und die Bereitschaft zur Schichtarbeit reichen für den Einstieg. Für Stellen als Maschinenführer, Chemikant oder Laborant zählen deine Erfahrung und deine Nachweise. Ob dein Profil passt, klären wir am schnellsten im Gespräch: 0611 98635-0.',
        },
        {
          titel: 'Schichtarbeit — sag uns, was für dich geht',
          text: 'Die meisten Produktionsjobs laufen in Schichten, viele mit Nacht- und Wochenendanteilen. Sag uns im Gespräch offen, welche Modelle für dich möglich sind. Es bringt niemandem etwas, wenn wir dich in eine Schicht planen, die nicht in dein Leben passt.',
        },
        {
          titel: 'Vom Einsatz zur Festanstellung',
          text: 'Mehrere der aktuellen Produktionsstellen sind ausdrücklich mit der Option ausgeschrieben, vom Kundenbetrieb übernommen zu werden — zum Beispiel als Maschinenbediener in Bad Schwalbach, Eppstein oder Hochheim. Der Einsatz über purus ist dann dein Weg hinein: Der Betrieb lernt dich kennen, du lernst den Betrieb kennen, und wenn es passt, wirst du übernommen. Die Produktionsfachkraft Chemie in Wiesbaden und im Raum Mainz wird sogar direkt eingestellt, ganz ohne Zeitarbeit.',
        },
      ],
      ctaLabel: 'Produktionsjobs in der Jobbörse ansehen',
    },
    unternehmen: {
      titel: 'Produktionspersonal von purus',
      abschnitte: [
        {
          titel: 'Wen wir Ihnen stellen können',
          text: 'Unsere gewerblichen Mitarbeitenden arbeiten heute in Fertigungen für Chemie, Pharma und Lebensmittel sowie in der klassischen Industrieproduktion — als Maschinenführer und Maschinenbediener, Produktionshelfer, Produktionsfachkräfte und Laboranten. Die oben genannten offenen Stellen zeigen, in welchen Profilen wir laufend rekrutieren.',
        },
        {
          titel: 'Schichtbetrieb ist unser Alltag',
          text: 'Ein großer Teil unserer Produktionseinsätze läuft in Nacht-, Wechsel- und Wochenendschichten. Wir wissen daher, worauf es ankommt: Mitarbeitende, deren Lebensumstände zum Schichtmodell passen, und eine Disposition, die Ausfälle schnell auffängt. Das klären wir vor dem Einsatz, nicht danach.',
        },
        {
          titel: 'Überlassung, Übernahme oder Direktvermittlung',
          text: 'Sie entscheiden, wie die Zusammenarbeit aussieht: Arbeitnehmerüberlassung für flexible Kapazität, Überlassung mit Übernahmeoption, wenn Sie Mitarbeitende erst im Betrieb erleben möchten, oder Personalvermittlung zur Direkteinstellung. Alle drei Modelle laufen bei uns aktuell in echten Kundenprojekten. Grundlage ist die Erlaubnis zur Arbeitnehmerüberlassung der Regionaldirektion Hessen der Bundesagentur für Arbeit.',
        },
        {
          titel: 'So starten Sie',
          text: 'Sie schildern uns Aufgabe, Schichtmodell und Zeitraum. Wir sagen Ihnen ehrlich, wie schnell wir passende Leute stellen können — und begleiten den Einsatz danach mit einem festen Ansprechpartner.',
        },
      ],
      ctaLabel: 'Produktionspersonal anfragen',
    },
    bereichSlugs: ['personal-services'],
    ctaSchluss: {
      titel: 'Der nächste Schritt in der Produktion',
      text: 'Stelle finden oder Personal anfragen — beides beginnt mit einem Anruf: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
    },
  },
  {
    slug: 'lager-logistik',
    name: 'Lager und Logistik',
    pfad: '/branchen/lager-logistik/',
    title: 'Lager und Logistik Rhein-Main',
    description:
      'Lagerjobs mit und ohne Staplerschein in Wiesbaden, Niedernhausen und Bad Schwalbach — und Lagerpersonal für Unternehmen im Rhein-Main-Gebiet. Von purus.',
    h1: 'Lager und Logistik: Jobs und Personal im Rhein-Main-Gebiet',
    fakten: 'Stapler · Kommissionierung · Versand — Wiesbaden bis Frankfurt Flughafen',
    einleitung:
      'Das Rhein-Main-Gebiet lebt von Warenströmen — vom mittelständischen Lager in Niedernhausen bis zum Frachtgeschäft rund um den Frankfurter Flughafen. purus besetzt in diesem Umfeld laufend Stellen und stellt Unternehmen Personal, wenn im Lager Hände fehlen.',
    hubKurz:
      'Staplerfahrer, Lagerhelfer, Kommissionierung und Versand — vom Mittelständler bis zum Flughafenumfeld.',
    hubCta: 'Lager und Logistik ansehen',
    bewerber: {
      titel: 'Dein Job im Lager',
      jobsTitel: 'Diese Stellen gibt es gerade wirklich',
      jobsIntro: 'Aus unserer Jobbörse:',
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen in diesem Bereich. Lager-Einsätze entstehen oft kurzfristig — melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      abschnitte: [
        {
          titel: 'Mit Staplerschein bist du gefragt',
          text: 'Fast alle aktuellen Lagerstellen setzen einen Staplerschein voraus — er ist in dieser Branche dein wichtigstes Papier. Wenn du ihn hast, findest du bei uns in der Regel schnell einen Einsatz. Wenn nicht, sprich uns trotzdem an: Es gibt immer wieder Helfertätigkeiten, für die kein Schein nötig ist, etwa als Packer oder in der Verladung.',
        },
        {
          titel: 'Vollzeit, Teilzeit oder Minijob',
          text: 'Lager und Logistik sind flexibler, als viele denken. Die Stelle als Vorfeldfahrer am Frankfurter Flughafen zum Beispiel gibt es als Minijob, in Teilzeit und in Vollzeit — je nachdem, was in dein Leben passt. Sag uns, wie viel du arbeiten willst, und wir schauen, was sich machen lässt.',
        },
        {
          titel: 'So kommst du rein',
          text: 'Ruf an unter 0611 98635-0 oder bewirb dich direkt auf eine Stelle in der Jobbörse. Lebenslauf reicht, den Rest klären wir im Gespräch — auch die Frage, welche Schichtmodelle für dich funktionieren.',
        },
      ],
      ctaLabel: 'Lagerjobs in der Jobbörse ansehen',
    },
    unternehmen: {
      titel: 'Lagerpersonal von purus',
      abschnitte: [
        {
          titel: 'Wen wir Ihnen stellen können',
          text: 'Staplerfahrer mit gültigem Staplerschein, Lagerhelfer, Packer und Kräfte für Kommissionierung, Versand und Materialfluss. Die oben aufgeführten offenen Stellen zeigen, welche Profile wir aktuell aktiv rekrutieren — in Wiesbaden, Niedernhausen, Bad Schwalbach und am Frankfurter Flughafen.',
        },
        {
          titel: 'Wenn der Materialfluss nicht warten kann',
          text: 'Ein fehlender Staplerfahrer ist kein Personalthema, sondern ein Produktionsrisiko: Rampen stauen sich, Linien stehen. Deshalb ist unsere Disposition auf kurze Reaktionswege ausgelegt, und Ihr fester Ansprechpartner kennt Ihren Betrieb — Sie erklären Ihre Lage nicht bei jedem Anruf neu.',
        },
        {
          titel: 'Qualifikation, die belegt ist',
          text: 'Staplerschein, Führerschein, Erfahrung mit bestimmten Flurförderzeugen: Wir prüfen die Nachweise, bevor wir Mitarbeitende vorschlagen. Sie bekommen keine Profile, bei denen Sie selbst noch einmal nachfassen müssen.',
        },
        {
          titel: 'Flexibel in beide Richtungen',
          text: 'Saisonale Spitzen, Inventuren, kurzfristige Ausfälle — über Arbeitnehmerüberlassung skalieren Sie Ihr Lagerteam nach oben und wieder zurück, ohne Stellen aufzubauen. Und wenn aus einem Einsatz mehr wird, steht einer Übernahme nichts im Weg.',
        },
      ],
      ctaLabel: 'Lagerpersonal anfragen',
    },
    bereichSlugs: ['personal-services', 'airport-services'],
    ctaSchluss: {
      titel: 'Der nächste Schritt im Lager',
      text: 'Stelle finden oder Lagerpersonal anfragen — beides beginnt mit einem Anruf: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
    },
  },
  {
    slug: 'handwerk-technik',
    name: 'Handwerk und Technik',
    pfad: '/branchen/handwerk-technik/',
    title: 'Handwerk und Technik Frankfurt',
    description:
      'Jobs für Mechaniker, Elektroniker, Lackierer und Techniker in Frankfurt und Rhein-Main — viele als Direkteinstellung. Und technisches Personal für Betriebe.',
    h1: 'Handwerk und Technik: Jobs und Personal in Frankfurt und Rhein-Main',
    fakten: 'Mechanik · Elektronik · Gebäudetechnik — häufig Direkteinstellung',
    einleitung:
      'Technische Fachkräfte sind im Rhein-Main-Gebiet knapp — und werden deshalb anders behandelt als andere Profile. Ein großer Teil der technischen Stellen bei purus läuft als Direkteinstellung beim Betrieb, nicht als Zeitarbeit. Gleichzeitig gibt es Einstiege für Menschen ganz ohne Ausbildung, die in die Gebäudetechnik hineinwachsen wollen.',
    hubKurz:
      'Mechanik, Elektronik, Lackierung, Gebäudetechnik — häufig als Direkteinstellung ohne Zeitarbeit.',
    hubCta: 'Handwerk und Technik ansehen',
    bewerber: {
      titel: 'Dein Job in Handwerk und Technik',
      jobsTitel: 'Diese Stellen gibt es gerade wirklich',
      jobsIntro: 'Aus unserer Jobbörse:',
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen in diesem Bereich. Technische Mandate kommen laufend neu herein — melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      abschnitte: [
        {
          titel: 'Direkteinstellung statt Zeitarbeit',
          text: 'Drei der aktuellen Technikstellen in Frankfurt tragen den Zusatz „keine Zeitarbeit" — und der ist ernst gemeint: Du bekommst deinen Arbeitsvertrag direkt beim Betrieb, purus vermittelt nur. Für dich heißt das: kein Einsatzwechsel, keine Überlassung, sondern von Tag eins ein normales Arbeitsverhältnis bei deinem neuen Arbeitgeber. Die Vermittlung kostet dich nichts.',
        },
        {
          titel: 'Ohne Ausbildung in die Technik',
          text: 'Nicht jeder Weg in die Technik führt über eine Lehre. Die Helferstellen in der Gebäudetechnik und im Hausmeisterbereich in Frankfurt stehen dir ausdrücklich auch ohne Ausbildung offen. Du arbeitest an der Seite erfahrener Kollegen und lernst das Handwerk im Alltag — ein realistischer Einstieg, wenn du handwerklich denkst, aber keinen Gesellenbrief hast.',
        },
        {
          titel: 'Deine Erfahrung zählt mehr als dein Papierstapel',
          text: 'Bei Fachkräftestellen wie Lackierer oder Mechatroniker interessiert uns zuerst, was du gemacht hast — Anlagen, Fahrzeuge, Gewerke. Schick uns deinen Lebenslauf, alles Weitere klären wir im Gespräch: 0611 98635-0.',
        },
      ],
      ctaLabel: 'Technikjobs in der Jobbörse ansehen',
    },
    unternehmen: {
      titel: 'Technisches Personal von purus',
      abschnitte: [
        {
          titel: 'Rekrutierung dort, wo der Markt eng ist',
          text: 'Mechaniker, Elektroniker und Servicetechniker bewerben sich nicht auf jede Anzeige — sie werden gefunden. Wir rekrutieren für technische Profile regional und bundesweit und besetzen entsprechende Stellen aktuell für Betriebe in Frankfurt und Limburg. Dass mehrere dieser Mandate als Direktvermittlung laufen, ist kein Zufall: Bei knappen Fachkräften ist die Festanstellung oft das bessere Angebot im Wettbewerb um Kandidaten.',
        },
        {
          titel: 'Vermittlung oder Überlassung — je nach Aufgabe',
          text: 'Für dauerhafte Schlüsselpositionen empfehlen wir die Personalvermittlung: Sie stellen direkt ein, wir übernehmen Suche und Vorauswahl. Für projektbezogene oder unterstützende Tätigkeiten — etwa Helfer in der Gebäudetechnik oder im Hausmeisterdienst — stellt Ihnen purus Mitarbeitende im Rahmen der Arbeitnehmerüberlassung.',
        },
        {
          titel: 'Helfer, die Ihre Fachkräfte entlasten',
          text: 'Nicht jede Aufgabe braucht einen Gesellenbrief. Zuarbeiten, Wartungsbegleitung und einfache Instandhaltung können angelernte Kräfte übernehmen — damit Ihre Fachleute das tun, wofür Sie sie bezahlen. Genau solche Profile rekrutieren wir laufend.',
        },
        {
          titel: 'Hausmeister und Immobilienbetreuung inklusive',
          text: 'An der Schnittstelle zwischen Technik und Gebäude bietet purus beides: Personal für Ihre eigene Hausverwaltung oder den kompletten Hausmeisterservice als Leistung aus unserem Facility-Bereich — aus einer Hand, mit einem Ansprechpartner.',
          link: { label: 'Zu den Facility Services', pfad: '/unternehmen/facility-services/' },
        },
      ],
      ctaLabel: 'Technisches Personal anfragen',
    },
    bereichSlugs: ['personal-services', 'facility-services'],
    ctaSchluss: {
      titel: 'Der nächste Schritt in der Technik',
      text: 'Stelle finden oder technisches Personal anfragen — beides beginnt mit einem Anruf: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
    },
  },
  {
    slug: 'reinigung-gebaeudeservice',
    name: 'Reinigung und Gebäudeservice',
    pfad: '/branchen/reinigung-gebaeudeservice/',
    title: 'Reinigung und Gebäudeservice Wiesbaden',
    description:
      'Reinigungsjobs in Wiesbaden und am Frankfurter Flughafen, Ausbildung zum Gebäudereiniger — und professionelle Gebäudereinigung für Unternehmen seit 1987.',
    h1: 'Reinigung und Gebäudeservice: Jobs und Leistungen von purus',
    fakten: 'Stammgeschäft seit 1987 · ISO 9001 & ISO 14001 · Ausbildungsbetrieb',
    einleitung:
      'Mit Reinigung hat purus 1987 angefangen, und Reinigung ist bis heute das Rückgrat des Unternehmens. Das prägt beide Seiten dieser Branche: Wer hier arbeitet, arbeitet im ältesten und erfahrensten Bereich des Hauses. Und wer Reinigung beauftragt, bekommt fast vier Jahrzehnte Handwerkspraxis — seit 2007 zertifiziert nach ISO 9001 und ISO 14001.',
    hubKurz:
      'Das Stammgeschäft seit 1987: vom Terminal am Frankfurter Flughafen bis zur Ausbildung im Gebäudereiniger-Handwerk.',
    hubCta: 'Reinigung und Gebäudeservice ansehen',
    bewerber: {
      titel: 'Dein Job in der Reinigung',
      jobsTitel: 'Diese Stellen gibt es gerade wirklich',
      jobsIntro: 'Aus unserer Jobbörse:',
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen in diesem Bereich. Im Stammgeschäft von purus geht laufend etwas auf — melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      abschnitte: [
        {
          titel: 'Arbeiten, wo andere abfliegen',
          text: 'Zwei der aktuellen Reinigungsstellen führen dich direkt an den Frankfurter Flughafen: in die Flugzeugreinigung und ins Terminal. Das ist kein gewöhnlicher Arbeitsplatz — du arbeitest in einem Umfeld mit klaren Regeln und Sicherheitsanforderungen, und genau das macht den Job für viele interessant. Teilzeit ist bei der Flugzeugreinigung ausdrücklich möglich.',
        },
        {
          titel: 'Reinigung ist ein Ausbildungsberuf — bei uns kannst du ihn lernen',
          text: 'Gebäudereiniger ist ein anerkannter Handwerksberuf mit dreijähriger Ausbildung, und purus bildet in Wiesbaden aus. Wenn du eine solide, praktische Ausbildung suchst, bei einem Betrieb, der das Handwerk seit 1987 betreibt, sprich uns an.',
        },
        {
          titel: 'Vom Reinigungsjob zur Objektleitung',
          text: 'Dass wir gerade einen Objektleiter suchen, zeigt, wohin der Weg in dieser Branche führen kann: Wer Erfahrung sammelt und Verantwortung übernehmen will, kann bei purus Teams führen und Objekte betreuen. Reinigung ist ein Beruf mit Aufstieg — kein Übergangsjob.',
        },
      ],
      ctaLabel: 'Reinigungsjobs in der Jobbörse ansehen',
    },
    unternehmen: {
      titel: 'Gebäudereinigung und Services für Ihr Objekt',
      abschnitte: [
        {
          titel: 'Das komplette Reinigungsspektrum',
          text: 'Unterhaltsreinigung, Industriereinigung, Glas- und Grundreinigung, Baureinigung sowie die Reinigung von Alten- und Pflegeheimen — ergänzt um Grünflächenpflege, Winterdienst und Hausmeisterservice. Details und Ablauf finden Sie auf der Seite der Facility Services.',
          link: { label: 'Zu den Facility Services', pfad: '/unternehmen/facility-services/' },
        },
        {
          titel: 'Ein Betrieb, der sein Handwerk ausbildet',
          text: 'purus bildet selbst Gebäudereiniger aus und beschäftigt Objektleiter, die aus der Praxis kommen. Für Sie heißt das: Die Menschen, die Ihr Objekt betreuen, beherrschen ihr Handwerk — und die Qualität hängt nicht an einer einzelnen Person, sondern an einem eingespielten System aus Einweisung, Kontrolle und Dokumentation.',
        },
        {
          titel: 'Auch in sensiblen Umgebungen',
          text: 'Vom Pflegeheim bis zum Flughafenterminal: Unsere Teams arbeiten in Umfeldern, in denen Fehler nicht einfach weggewischt werden können. Die Zertifizierung nach ISO 9001 und ISO 14001 gibt Ihnen dafür einen nachprüfbaren Rahmen — inklusive dokumentierter Objektkontrollen.',
        },
        {
          titel: 'Personal für Ihre eigene Reinigungsorganisation',
          text: 'Sie haben ein eigenes Reinigungsteam und brauchen Verstärkung statt eines Dienstleisters? Auch das geht: Über die Personal Services stellt Ihnen purus Reinigungskräfte im Rahmen der Arbeitnehmerüberlassung.',
          link: { label: 'Zu den Personal Services', pfad: '/unternehmen/personal-services/' },
        },
      ],
      ctaLabel: 'Reinigungsangebot anfordern',
    },
    bereichSlugs: ['facility-services', 'personal-services'],
    ctaSchluss: {
      titel: 'Der nächste Schritt in der Reinigung',
      text: 'Stelle finden oder Reinigungsangebot anfordern — beides beginnt mit einem Anruf: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
    },
  },
  {
    slug: 'buero-verwaltung',
    name: 'Büro und Verwaltung',
    pfad: '/branchen/buero-verwaltung/',
    title: 'Büro und Verwaltung Wiesbaden',
    description:
      'Kaufmännische Jobs in Wiesbaden: Assistenz, Vertrieb, Kundenservice — und kaufmännisches Personal sowie Backoffice-Unterstützung für Unternehmen.',
    h1: 'Büro und Verwaltung: Jobs und Personal in Wiesbaden',
    fakten: 'Assistenz · Vertrieb · Backoffice — Wiesbaden & Rhein-Main',
    einleitung:
      'Der kaufmännische Bereich ist bei purus kleiner als das gewerbliche Geschäft — dafür ist er nah dran: Viele Bürostellen entstehen direkt in der Wiesbadener Zentrale, andere bei Kundenbetrieben in der Region. Dazu kommt der Geschäftsbereich Call Center Services, in dem Kundenservice und Backoffice zum Tagesgeschäft gehören.',
    hubKurz:
      'Kaufmännische Stellen, Assistenz, Vertrieb und Kundenservice — intern bei purus und bei Kundenbetrieben.',
    hubCta: 'Büro und Verwaltung ansehen',
    bewerber: {
      titel: 'Dein Job im Büro',
      jobsTitel: 'Diese Stellen gibt es gerade wirklich',
      jobsIntro: 'Aus unserer Jobbörse:',
      jobsLeerHinweis:
        'Aktuell gibt es keine offenen Stellen in diesem Bereich. Der kaufmännische Stellenmarkt bewegt sich schnell — melde dich initiativ unter 0611 98635-0 oder sieh dir alle offenen Stellen an.',
      jobsNachsatz:
        'Der kaufmännische Stellenmarkt bewegt sich schneller als andere Bereiche — ein Blick in die Jobbörse lohnt sich auch dann, wenn hier gerade wenig steht.',
      abschnitte: [
        {
          titel: 'Arbeiten in der Zentrale eines Familienunternehmens',
          text: 'Beide aktuellen Bürostellen sind interne Positionen in der Hagenauer Straße 1 in Wiesbaden. Du arbeitest also nicht in einem Einsatzbetrieb, sondern im Herzen der purus AG selbst — in einem Unternehmen mit kurzen Wegen, in dem die Geschäftsleitung ansprechbar ist und Entscheidungen nicht durch fünf Abteilungen wandern.',
        },
        {
          titel: 'Kein passender Job dabei? Meld dich trotzdem',
          text: 'Kaufmännische Einsätze bei Kundenbetrieben — Sachbearbeitung, Verwaltung, Backoffice — entstehen oft kurzfristig und stehen nicht immer lange online. Wenn du aus dem Büro kommst, schick uns deinen Lebenslauf initiativ an info@purus.de oder ruf an: 0611 98635-0. Dann haben wir dich auf dem Zettel, sobald etwas reinkommt.',
        },
      ],
      ctaLabel: 'Bürojobs in der Jobbörse ansehen',
    },
    unternehmen: {
      titel: 'Kaufmännisches Personal und Backoffice-Unterstützung',
      abschnitte: [
        {
          titel: 'Kaufmännische Mitarbeitende über Personal Services',
          text: 'Verwaltung, Sachbearbeitung und Backoffice gehören zu den Tätigkeitsfeldern unserer Arbeitnehmerüberlassung und Personalvermittlung. Ob Elternzeitvertretung, Projektspitze oder dauerhafte Besetzung — wir suchen gezielt nach Menschen, die fachlich und menschlich in Ihr Team passen.',
          link: { label: 'Zu den Personal Services', pfad: '/unternehmen/personal-services/' },
        },
        {
          titel: 'Backoffice und Telefonie über Call Center Services',
          text: 'Wenn nicht eine Person fehlt, sondern eine Funktion — Erreichbarkeit, Bestellannahme, Beschwerdemanagement, Datenpflege —, übernimmt unser Geschäftsbereich Call Center Services die Aufgabe als Dienstleistung: mit eingearbeiteten Teams statt einzelner Leiharbeitskräfte.',
          link: { label: 'Zu den Call Center Services', pfad: '/unternehmen/call-center-services/' },
        },
        {
          titel: 'Was zu Ihnen passt, klären wir im Gespräch',
          text: 'Ob Überlassung, Vermittlung oder Dienstleistung die richtige Form ist, hängt von Aufgabe, Dauer und Ihrer internen Struktur ab. Schildern Sie uns die Situation — wir empfehlen Ihnen das Modell, das für Sie am meisten Sinn ergibt, auch wenn es das kleinere Geschäft für uns bedeutet.',
        },
      ],
      ctaLabel: 'Kaufmännischen Bedarf schildern',
    },
    bereichSlugs: ['personal-services', 'call-center-services'],
    ctaSchluss: {
      titel: 'Der nächste Schritt im Büro',
      text: 'Stelle finden oder kaufmännischen Bedarf schildern — beides beginnt mit einem Anruf: 0611 98635-0, Montag bis Freitag von 08:30 bis 17:30 Uhr.',
    },
  },
];
