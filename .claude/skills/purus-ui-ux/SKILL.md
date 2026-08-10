---
name: purus-ui-ux
description: Verbindliche UI/UX-Regeln für die neue purus-AG-Website — Markenanker, Farbregeln, dokumentierte Design-Sackgassen, Zielgruppen-Ansprache, Barrierefreiheit und ein Anti-KI-Muster-Katalog. Vor jeder Design- oder Frontend-Arbeit an diesem Projekt laden und befolgen.
---

# purus UI/UX — verbindliche Regeln

Diese Regeln stammen aus dem Marken-Vault der purus AG und aus dokumentierten
Design-Entscheidungen früherer Iterationen. Sie sind nicht verhandelbar, außer
Batuhan hebt sie ausdrücklich auf.

## 1. Markenanker (fixiert)

- **Markengrün `#93BA4C`** ist der einzige fixierte Farbanker. Es bleibt.
- **Logo:** Schriftzug „purus" mit Kompass-Symbol oben rechts. Wird verwendet,
  aber NICHT zum Design-Konzept aufgeblasen (siehe Sackgassen).
- Alles andere — Typografie, Neutraltöne, Akzente, Formensprache, Layout —
  ist für dieses Projekt neu zu entwerfen und soll sich bewusst vom
  bestehenden Relaunch-Design (V2) unterscheiden.

## 2. Farbregeln (kontrastgeprüft, hart)

- Markengrün `#93BA4C` erreicht auf hellem Grund nur ~2,1:1 Kontrast:
  **Grün ist Flächen-, Button- und Icon-Farbe — niemals Textfarbe.**
- Für grünen Text/Links eine eigene dunkle Grünstufe definieren (Ziel ≥ 4,5:1
  auf dem gewählten Hintergrund, WCAG AA).
- Jede Textfarbe-Hintergrund-Kombination muss AA erfüllen (4,5:1 Fließtext,
  3:1 ab 24px/19px bold). Im Zweifel rechnen, nicht schätzen.
- Akzentfarben mit schwachem Kontrast gelten wie Grün: nur Fläche/Icon.

## 3. Dokumentierte Sackgassen — NICHT wiederholen

Diese Richtungen wurden von Batuhan ausdrücklich verworfen:

- **Kompass-Konzept-Redesign** (Logo-Symbol als tragende Design-Metapher) → Nein.
- **Stripe/Linear-„clean"-Look** (generisches SaaS-Minimal) → Nein.
- **Boxige Karten-Raster**: „die vielen quadratischen Boxen wirken unfertig".
  Gleichförmige Karten-Grids für Inhalte vermeiden. Bewährte Alternative aus
  dem Projekt: Inhalte an einer Leitlinie führen (Listen mit Markern an einer
  Linie, Zeitstrahl mit Punkten) statt N gleicher Boxen.
- **Navy/Blau-„B2B Corporate"-Palette** → verworfen, Grün ist der Anker.
- Terracotta-Akzent + Karten-Schatten als Politur-Versuch → „davor war besser".

## 4. Abgrenzung zu V2 (Pflicht für dieses Projekt)

Die neue Website soll NICHT wie das bestehende Relaunch-Design aussehen. V2 nutzt:
Creme/Off-White-Papierton (`#fbfaf6`/`#f1f5ed`), Manrope (Sans) + Newsreader
(Serif-Display mit Italic-Stilmittel), Terracotta-Akzent `#e67339`, dunkelgrüne
Hero-Vollfläche, 2px-Radien, Scroll-Snap. **Keines dieser Elemente kopieren.**
Insbesondere: andere Schriften als Manrope/Newsreader wählen, keinen
Creme+Serif+Terracotta-Dreiklang (das ist zugleich KI-Look Nr. 1, s. Abschnitt 6).

## 5. Zielgruppen und Ton

- Zwei Zielgruppen, klar getrennte Ansprache:
  **Bewerberbereich duzt. Unternehmensbereich siezt.** Auf gemischten Seiten
  (Start, Branchen, Standorte) getrennte Blöcke, nie gemischte Anrede im selben Absatz.
- Ton: menschlich, direkt, nüchtern. Keine Werbe-Superlative, keine
  Ausrufezeichen-Ketten, **keine Emojis** (auch nicht als Listen-Deko).
- Kernbotschaft der Marke: fester Ansprechpartner mit Namen statt anonymer
  Konzernstruktur; Familienunternehmen seit 1987; nachprüfbare Qualität
  (ISO 9001/14001).
- Kein Fake-Content: keine erfundenen Namen, Zahlen, Zitate, Referenzen.
  Fehlende Angaben → Fallback auf die Zentrale (0611 98635-0, info@purus.de).

## 6. Anti-KI-Muster-Katalog

Ziel: Die Website darf nicht als KI-generiert erkennbar sein. Verboten bzw.
zu vermeiden:

- **Die drei KI-Standard-Looks:** (1) warmes Creme (~#F4F1EA) + kontrastreiche
  Serif-Display + Terracotta-Akzent; (2) Fast-Schwarz + einzelner Acid-Grün-
  oder Vermilion-Akzent; (3) Broadsheet/Zeitungs-Look mit Haarlinien,
  0-Radius und dichten Spalten.
- Generische Hero-Formel: großes Wort + kleines Label + Statistik-Zeile +
  Gradient-Akzent.
- Lila/Violett-Gradients, Glassmorphism-Karten, Blob-Hintergründe.
- Drei identische Icon-Karten nebeneinander („Feature-Grid-Reflex").
- Emoji-Bullets, ✨/🚀-Deko, „Lorem-artige" Superlative („nahtlos",
  „revolutionär", „einzigartig", „maßgeschneidert" als Floskel).
- Nummerierte 01/02/03-Marker, außer der Inhalt IST wirklich eine Sequenz.
- Gleichförmige Section-Stapel (Hero → 3 Karten → CTA → 3 Karten → CTA):
  stattdessen unregelmäßiger, redaktioneller Layoutrhythmus — wechselnde
  Dichte, asymmetrische Raster, unterschiedliche Section-Anatomien.
- Inter/System-Font + shadcn-Ästhetik als Default.
- Austauschbare Microcopy („Mehr erfahren", „Jetzt loslegen"): Buttons und
  Links benennen konkret, was passiert („Jobs in Wiesbaden ansehen",
  „Rückruf anfordern").
- Scroll-Animationen als Dauerfeuer: Bewegung nur, wo sie dem Inhalt dient.

Positiv formuliert: Die Gestaltung soll aus der Welt der purus AG kommen —
Dienstleistung, Handwerk, Flughafen, Region Rhein-Main, Familienbetrieb seit
1987 — nicht aus der Welt generischer Tech-Landingpages.

## 7. Barrierefreiheit und Robustheit (Pflicht)

- Mobile first: Layout ab 360px entwerfen, dann nach oben erweitern.
- `prefers-reduced-motion` respektieren: jede Animation dahinter kapseln,
  Endzustand ohne JS sichtbar (SEO/No-JS).
- Skip-Link, sichtbarer Tastatur-Fokus, 44px-Touchziele, `aria-current`
  in der Navigation, genau eine H1 pro Seite, logische Heading-Hierarchie.
- Inhalte funktionieren ohne JavaScript; JS nur als Verbesserung
  (z. B. Jobfilter blendet aus, versteckt aber nichts vor Crawlern).
- Icons als SVG (z. B. Lucide-Stil), nie Emoji als Icon-Ersatz.
- Bilder: keine unlizenzierten Stock-Fotos einbauen. Platzhalter, eigene
  SVG-Illustrationen oder CSS-Grafiken verwenden und als „zu ersetzen" markieren.

## 8. Selbstkritik-Routine

Vor Abgabe jeder Design-/Frontend-Arbeit:
1. Screenshot mobil (390px) und Desktop (1440px) ansehen.
2. Fragen: „Würde dieses Layout für jedes beliebige Unternehmen genauso
   aussehen?" Wenn ja → überarbeiten.
3. Abgleich gegen Abschnitt 3 (Sackgassen), 4 (V2-Abgrenzung) und 6 (KI-Muster).
4. Ein Element entfernen, das nur Dekoration ist (Chanel-Regel).
