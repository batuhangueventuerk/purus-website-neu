/**
 * Häufige Fragen für /faq/ — Copy verbatim aus content/content-library.md.
 *
 * Drei Gruppen mit klarer Zielgruppen-Kennung: Bewerber-Gruppen duzen,
 * die Unternehmens-Gruppe siezt — nie gemischt innerhalb einer Antwort.
 * `antwortHtml` ist eigener, vertrauenswürdiger Inhalt (nur <p> und <a>),
 * wird auf der Seite per set:html gerendert.
 *
 * KEIN FAQPage-Schema aus diesen Daten erzeugen (SEO-Vorgabe, siehe
 * src/pages/faq.astro).
 */

export type FaqZielgruppe = 'du' | 'sie';

export interface FaqEintrag {
  frage: string;
  antwortHtml: string;
}

export interface FaqGruppe {
  id: string;
  titel: string;
  zielgruppe: FaqZielgruppe;
  eintraege: FaqEintrag[];
}

export const FAQ_GRUPPEN: FaqGruppe[] = [
  {
    id: 'bewerbung',
    titel: 'Rund um deine Bewerbung',
    zielgruppe: 'du',
    eintraege: [
      {
        frage: 'Wie bewerbe ich mich bei purus?',
        antwortHtml:
          '<p>Such dir eine Stelle in der <a href="/bewerber/">Jobbörse</a> aus und bewirb dich direkt dort — oder ruf an unter <a href="tel:+49611986350">0611 98635-0</a>. Wenn dir Online-Formulare nicht liegen, kannst du deine Unterlagen auch per E-Mail an <a href="mailto:info@purus.de">info@purus.de</a> schicken.</p>',
      },
      {
        frage: 'Welche Unterlagen brauche ich?',
        antwortHtml:
          '<p>Für den ersten Schritt reicht dein Lebenslauf. Ein Anschreiben musst du nicht verfassen. Zeugnisse, Nachweise oder Scheine (zum Beispiel den Staplerschein) bringst du einfach zum Gespräch mit oder reichst sie nach.</p>',
      },
      {
        frage: 'Kann ich mich bewerben, wenn keine passende Stelle online ist?',
        antwortHtml:
          '<p>Ja. Viele Einsätze entstehen kurzfristig und stehen nicht lange oder gar nicht online. Melde dich initiativ — dann haben wir dein Profil parat, sobald etwas passt.</p>',
      },
      {
        frage: 'Wann und wie erreiche ich euch?',
        antwortHtml:
          '<p>Montag bis Freitag von 08:30 bis 17:30 Uhr unter <a href="tel:+49611986350">0611 98635-0</a>. Außerhalb dieser Zeiten schreib eine E-Mail an <a href="mailto:info@purus.de">info@purus.de</a>, wir melden uns am nächsten Werktag.</p>',
      },
    ],
  },
  {
    id: 'zeitarbeit',
    titel: 'Zeitarbeit — ehrlich erklärt',
    zielgruppe: 'du',
    eintraege: [
      {
        frage: 'Was bedeutet Arbeitnehmerüberlassung für mich?',
        antwortHtml:
          '<p>Du hast einen ganz normalen Arbeitsvertrag — mit der purus AG als deinem Arbeitgeber. Deine Arbeit leistest du in einem Einsatzbetrieb, zum Beispiel in einer Produktion oder einem Lager. Lohn, Urlaub und Sozialversicherung laufen über purus. Die dafür nötige Erlaubnis hat purus seit 2006 von der Bundesagentur für Arbeit (Regionaldirektion Hessen).</p>',
      },
      {
        frage: 'Was passiert, wenn mein Einsatz endet?',
        antwortHtml:
          '<p>Dein Arbeitsverhältnis endet damit nicht — es besteht mit purus, nicht mit dem Einsatzbetrieb. Wir besprechen mit dir den nächsten Einsatz.</p>',
      },
      {
        frage: 'Kann ich vom Einsatzbetrieb übernommen werden?',
        antwortHtml:
          '<p>Ja, und das ist kein leeres Versprechen: Mehrere unserer aktuellen Stellen sind ausdrücklich mit Übernahmeoption ausgeschrieben, etwa als Maschinenbediener in Bad Schwalbach, Eppstein oder Hochheim. Wenn du dich im Einsatz bewährst und der Betrieb dich einstellen will, stehen wir dem nicht im Weg.</p>',
      },
      {
        frage: 'Gibt es bei purus auch Jobs ohne Zeitarbeit?',
        antwortHtml:
          '<p>Ja. Ein Teil unserer Stellen läuft als Direktvermittlung: Du wirst sofort beim Betrieb angestellt, purus vermittelt nur. Aktuell gilt das zum Beispiel für Industriemechaniker, Elektroniker und Servicetechniker in Frankfurt. Daneben gibt es interne Stellen direkt bei purus — von der Teamassistenz bis zur Ausbildung zum Gebäudereiniger.</p>',
      },
      {
        frage: 'Kostet mich die Vermittlung etwas?',
        antwortHtml:
          '<p>Nein. Weder die Bewerbung noch die Vermittlung kosten dich Geld.</p>',
      },
    ],
  },
  {
    id: 'unternehmen',
    titel: 'Für Unternehmen',
    zielgruppe: 'sie',
    eintraege: [
      {
        frage: 'Für welche Tätigkeiten stellt purus Personal?',
        antwortHtml:
          '<p>Für gewerblich-technische Tätigkeiten (Produktion, Lager, Technik), für kaufmännische Aufgaben (Verwaltung, Sachbearbeitung, Backoffice) sowie für Hilfs- und Anlerntätigkeiten. Dazu kommen die Dienstleistungsbereiche Gebäudereinigung, Airport Services und Call Center Services.</p>',
      },
      {
        frage: 'Wie schnell können Sie liefern?',
        antwortHtml:
          '<p>Ehrliche Antwort: Das hängt vom Profil ab. Einen Produktionshelfer können wir in der Regel deutlich schneller stellen als einen Chemikanten. Deshalb nennen wir Ihnen nach dem ersten Gespräch eine realistische Einschätzung statt einer pauschalen Zusage — und halten uns dann daran.</p>',
      },
      {
        frage: 'Besitzt purus eine Erlaubnis zur Arbeitnehmerüberlassung?',
        antwortHtml:
          '<p>Ja, erteilt von der Bundesagentur für Arbeit, Regionaldirektion Hessen. Der Geschäftsbereich Personal Services arbeitet auf dieser Grundlage seit 2006.</p>',
      },
      {
        frage: 'Was bringt uns die ISO-Zertifizierung von purus?',
        antwortHtml:
          '<p>Dokumentierte Abläufe, nachvollziehbare Qualitätskontrollen und einen Reklamationsprozess, der Fehler auswertet statt sie zu wiederholen — extern geprüft durch den TÜV Süd (ISO 9001 und ISO 14001, seit 2007). Für Ihre Lieferantenbewertung stellen wir Nachweise auf Anfrage bereit — Details auf der Seite <a href="/zertifikate/">Zertifikate</a>.</p>',
      },
      {
        frage: 'Können wir mehrere Leistungen kombinieren?',
        antwortHtml:
          '<p>Ja, das ist einer der praktischen Vorteile der vier Geschäftsbereiche: Wer etwa Gebäudereinigung beauftragt hat und zusätzlich Produktionspersonal braucht, arbeitet mit demselben Unternehmen und denselben Strukturen — ohne einen zweiten Dienstleister zu steuern.</p>',
      },
      {
        frage: 'Wer ist unser Ansprechpartner?',
        antwortHtml:
          '<p>Der Einstieg läuft über die Zentrale: <a href="tel:+49611986350">0611 98635-0</a> oder <a href="mailto:info@purus.de">info@purus.de</a>. Mit Beginn der Zusammenarbeit bekommen Sie einen festen Ansprechpartner, der Ihr Objekt oder Ihren Einsatz persönlich kennt.</p>',
      },
    ],
  },
];
