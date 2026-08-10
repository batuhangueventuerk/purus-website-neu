# purus AG — Designsystem „Einsatzplan"

Verbindliche Design-Grundlage für die neue Website. Gilt für alle Seiten und
Komponenten. Quelle der Tokens: `src/styles/global.css` (dort sind alle Werte
als CSS-Custom-Properties hinterlegt und kommentiert).

---

## 1. Design-These

purus organisiert seit 1987 Menschen und Arbeit im Rhein-Main-Gebiet:
Schichten am Frankfurter Flughafen, Reinigungsobjekte, Personaleinsätze,
Telefonie. Das Versprechen der Marke ist kein Produkt, sondern Verlässlichkeit
im Ablauf — ein fester Ansprechpartner, dokumentierte Prozesse (ISO 9001/14001),
kurze Wege.

Das visuelle System übernimmt deshalb die Logik eines gut geführten
**Einsatzplans**:

1. **Eine durchgehende Leitlinie**, an der alles hängt — Bereiche, Jahre,
   Stellen, Standorte. Sie ist das Signature-Element (siehe Abschnitt 6) und
   macht die Kernbotschaft sichtbar: bei purus läuft alles über eine Linie,
   einen Ansprechpartner, einen nachvollziehbaren Ablauf.
2. **Beschriftung wie im Protokoll**: Meta-Angaben (Jahreszahlen, Orte,
   Arbeitszeiten, Kennzahlen-Label) in einer Mono-Schrift — die visuelle
   Entsprechung der dokumentierten Prozesse nach Norm.
3. **Signage-Typografie**: Headlines in einer robusten, leicht verbreiterten
   Grotesk, wie Beschilderung in Werkshalle und Terminal — tragfähig, ohne
   Schmuck.
4. **Weiß als Arbeitsgrund**: reines Weiß statt Papier-Creme. Die Website
   wirkt wie eine saubere, aufgeräumte Fläche — das Produkt eines
   Gebäudedienstleisters ist buchstäblich die gepflegte Umgebung.

Ton der Gestaltung: nüchtern, handfest, freundlich. Keine Tech-Landingpage,
kein Hochglanz-Konzern — ein Familienbetrieb, der seine Arbeit im Griff hat.

---

## 2. Farbpalette

Alle Werte kontrastgeprüft (WCAG 2.1, gerechnet, nicht geschätzt).
AA-Grenzen: 4,5:1 Fließtext, 3:1 ab 24 px / 19 px bold und für UI-Grenzlinien.

| Token | Hex | Rolle | Kontrast (gerechnet) |
|---|---|---|---|
| `--gruen` (Markengrün, fixiert) | `#93BA4C` | **Nur Fläche, Button, Icon, Marker. Niemals Textfarbe.** | 2,24:1 auf Weiß → als Text verboten. 6,70:1 auf Nacht (Icon ok). |
| `--laub` (Textgrün) | `#3E5A14` | Grüner Text, Links, Fokus-Ring auf hellem Grund | 7,84:1 auf Weiß, 6,94:1 auf Hof, 4,72:1 auf Hellgrün |
| `--tinte` | `#1D211C` | Haupttext, Headlines, Text auf Markengrün-Buttons | 16,32:1 auf Weiß, 14,44:1 auf Hof, 7,28:1 auf Markengrün |
| `--schiefer` | `#4A5248` | Sekundärtext, Bildunterschriften | 8,10:1 auf Weiß, 7,17:1 auf Hof |
| `--hof` | `#EFF2EC` | Helle Wechselfläche (Bänder, Job-Listen-Hintergrund) | Fläche; Text darauf: Tinte/Schiefer/Laub (alle AA+) |
| `--nacht` | `#232823` | Dunkle Fläche: Footer, CTA-Schluss. Sparsam einsetzen. | Fläche |
| `--nacht-text` | `#F2F4F0` | Text auf Nacht | 13,56:1 auf Nacht |
| `--nacht-text-soft` | `#C7CDC3` | Sekundärtext auf Nacht | 9,25:1 auf Nacht |
| `--hellgruen` | `#B9D286` | Links/Textgrün NUR auf Nacht; helle Marker-Variante | 9,02:1 auf Nacht. Auf Weiß verboten (wie Markengrün). |
| `--linie` | `#69726A` | Formular-Rahmen, tragende Trennlinien | 4,98:1 auf Weiß, 4,41:1 auf Hof (> 3:1 UI-Grenze) |
| `--linie-leicht` | `#DAE0D6` | rein dekorative Trenner (keine Bedeutung tragend) | 1,34:1 — bewusst unter 3:1, darf nichts Tragendes markieren |

Verwendungsregeln (hart):

- Markengrün ist der einzige laute Farbwert der Seite. Er kommt vor als:
  Primär-Button-Fläche, Leitkante, Stationspunkte, Icon-Akzent. Nie als
  Fließtext, nie als dünne Linie unter 3 px auf Weiß.
- Es gibt **keinen zweiten Farbton** (kein Orange, kein Blau, kein Terracotta).
  Die Palette ist Grün + Neutraltöne. Das ist eine bewusste Entscheidung:
  Disziplin statt Akzent-Feuerwerk, und maximaler Abstand zu V2 und zu den
  KI-Standard-Triaden.
- Dunkle Flächen (`--nacht`) höchstens zweimal pro Seite: Footer und
  CTA-Schluss. Keine dunklen Hero-Vollflächen (V2-Abgrenzung).
- Fehler-/Statusfarbe für Formulare: `--fehler #A32C21` (gerechnet: 7,14:1
  auf Weiß, 6,32:1 auf Hof) — nur für Validierung, nie dekorativ.

---

## 3. Typografie

Drei Rollen, drei echte, frei lizenzierte Schriften (alle als npm-Pakete
installiert, OFL):

| Rolle | Schrift | Paket | Begründung |
|---|---|---|---|
| Display | **Archivo Variable** (wdth-Achse 62–125) | `@fontsource-variable/archivo` | Robuste Grotesk mit Beschilderungs-Charakter. Headlines laufen **leicht verbreitert** (`wdth 115`, Gewicht 640–700) — Signage in Werkshalle und Terminal, unverwechselbar gegenüber Manrope/Inter-Defaults. |
| Body | **Source Sans 3 Variable** | `@fontsource-variable/source-sans-3` | Humanistische Sans mit sehr guter Lesbarkeit für deutsche Fließtexte, warm ohne verspielt zu sein. Gewichte 400/600. |
| Utility/Daten | **IBM Plex Mono** (400/500) | `@fontsource/ibm-plex-mono` | Protokoll-Rolle: Jahreszahlen, Job-Meta (Ort · Arbeitszeit), Kennzahlen-Label, Telefonnummern. Die visuelle Entsprechung der ISO-Dokumentation. |

**Import-Statements für BaseLayout** (genau diese drei plus Mono-Gewichte —
`wdth.css` bei Archivo ist Pflicht, sonst fehlt die Breiten-Achse):

```js
import '@fontsource-variable/archivo/wdth.css';
import '@fontsource-variable/source-sans-3';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
```

Regeln:

- Mono NIE für Fließtext, nie als gesperrte Versal-Eyebrow-Deko über jeder
  Section. Sie erscheint nur, wo wirklich Daten stehen.
- Eyebrows/Zwischenlabel (wo nötig): Archivo, klein, `wdth 110`,
  Versalien mit moderater Sperrung — sparsam, nicht über jeder Section.
- Fließtext-Grundgröße 16 px mobil → 17–18 px desktop (clamp), Zeilenhöhe 1,6.
- Headlines eng geführt (Zeilenhöhe 1,05–1,15), `text-wrap: balance`.

Typo-Skala (clamp-basiert, mobile first — exakte Werte in global.css):

| Token | mobil → desktop | Verwendung |
|---|---|---|
| `--text-xs` | 13 px | Fußnoten, Rechtliches |
| `--text-s` | 14 → 15 px | Meta, Mono-Daten |
| `--text-m` | 16 → 17,5 px | Fließtext |
| `--text-l` | 18 → 20 px | Lead-Absätze |
| `--text-xl` | 22 → 28 px | H3 |
| `--text-2xl` | 28 → 38 px | H2 |
| `--text-3xl` | 34 → 52 px | H1 Unterseiten |
| `--text-display` | 38 → 64 px | H1 Startseite |

---

## 4. Layout-Sprache

**Grundraster:** 12 Spalten ab 900 px, davor einspaltig; Container max. 1160 px,
Randabstand 20 px (mobil) → 40 px. Kein Scroll-Snap.

**Redaktioneller Rhythmus statt Section-Stapel.** Es gibt drei
Section-Anatomien, die sich pro Seite abwechseln müssen (nie zweimal dieselbe
direkt hintereinander, außer inhaltlich zwingend):

1. **Randspalten-Section** (`.section-rand`): Desktop zweispaltig asymmetrisch
   (4/12 + 7/12 mit Leerspalte). Links die Randspalte mit Leitkante,
   Section-Titel und ggf. Mono-Meta — auf Desktop sticky, wie die Randnotiz
   in einem Protokoll. Rechts der Inhalt. Mobil: Randspalte oben, Inhalt darunter.
2. **Vollband** (`.section-band`): volle Breite in Hof oder Nacht, Inhalt im
   Container. Für Kennzahlen, CTA-Schluss, Zielgruppen-Weiche.
3. **Leitlinien-Section** (`.section-liste`): Inhalt hängt direkt an der
   Leitkante — Bereichs-Liste, Chronik, FAQ. Bewusst KEINE Karten-Grids:
   Inhalte werden an einer Linie geführt (dokumentierte Projekt-Entscheidung),
   nicht in N gleichen Boxen gestapelt.

**Vertikaler Rhythmus:** Section-Abstände variieren bewusst —
`--raum-section` (Standard, clamp 56→104 px), `--raum-section-dicht`
(clamp 36→64 px) und `--raum-section-weit` (clamp 72→144 px). Aufeinander
folgende Sections wechseln Dichte und Hintergrund (Weiß/Hof), sodass kein
gleichförmiger Stapel entsteht.

**Formen:** Controls 8 px Radius, größere Flächen (Formularfelder, Panels,
Medien) 12 px. Keine 2px-Architektur-Optik (V2), kein 0-Radius-Broadsheet.
Schatten fast keine: Erhebung entsteht durch Fläche (Hof auf Weiß) und die
Leitkante, nicht durch Drop-Shadows.

---

## 5. ASCII-Wireframe Startseite (Rhythmus-Beispiel)

```
┌──────────────────────────────────────────────────┐
│ Header: Logo | Nav …            [Jobs ansehen]   │  weiß, sticky
├──────────────────────────────────────────────────┤
│ HERO (weiß)                                      │
│ ┃ seit 1987 · familiengeführt   H1 ............  │  ┃ = Leitkante
│ ┃ Wiesbaden & Kelsterbach       Lead ........... │
│ ┃                               [Jobs] [Anfrage] │
├──────────────────────────────────────────────────┤
│ WEICHE (Hof-Vollband, asymmetrisch 7/5)          │
│ ┃ Du suchst Arbeit …      │ Sie suchen Personal… │
├──────────────────────────────────────────────────┤
│ BEREICHE (weiß, Leitlinien-Liste)                │
│ Randspalte: „Vier Bereiche"  ●─ Personal Services│
│                              ●─ Facility Services│
│                              ●─ Airport Services │
│                              ●─ Call Center Serv.│
├──────────────────────────────────────────────────┤
│ KENNZAHLEN (Hof-Band, eine Zeile, keine Boxen)   │
│ 35+ Jahre   200+ im Einsatz   2 Standorte   70+  │
├──────────────────────────────────────────────────┤
│ CHRONIK (weiß, Randspalte + Leitkante mit Jahren)│
├──────────────────────────────────────────────────┤
│ CTA-SCHLUSS (Nacht-Band)   H2 + 1 CTA + Telefon  │
├──────────────────────────────────────────────────┤
│ Footer (Nacht)                                   │
└──────────────────────────────────────────────────┘
```

---

## 6. Signature-Element: die Leitkante

Ein 4 px breiter, senkrechter Strich in Markengrün, an dem Inhalte „hängen" —
mit **Stationspunkten** (10 px Kreis, Markengrün mit Grund-farbenem Ring) an
den Einträgen. Sie erzählt die Kernbotschaft: eine Linie, ein Ansprechpartner,
nachvollziehbarer Ablauf — und sie ist zugleich das abstrahierte Bild eines
Einsatzplans/Zeitstrahls.

Einsatzorte (abschließende Liste — nirgendwo sonst):

- Hero (links neben H1-Block, wächst beim Laden einmalig von oben, CSS-only)
- Randspalten-Titel jeder `.section-rand`
- Bereichs-Liste, Chronik, Standort-Block (mit Stationspunkten)
- Zielgruppen-Weiche (beide Panels teilen sich eine Kante)
- Job-Karte: Kante erscheint bei Hover/Fokus (Ruhezustand: 4 px transparent,
  damit nichts springt)

Regeln: nie als reine Deko in Fließtext, nie horizontal, nie mehr als eine
dominante Leitkante gleichzeitig im Viewport (Randspalten-Kanten sind klein
und zählen nicht). Auf Nacht-Flächen in `--hellgruen`.

---

## 7. Motion-Regeln

- Dauern: 140 ms (Hover/Farbe), 200 ms (Standard), 280 ms (Panels/Menü).
  Kurve: `cubic-bezier(0.2, 0, 0, 1)`.
- Hover/Fokus verändern Farbe, Unterstreichung oder Leitkante — kein
  Translate-/Scale-Feuerwerk, keine Dauer-Scroll-Animationen.
- **Ein** orchestrierter Moment pro Seite: die Hero-Leitkante wächst beim
  Laden einmalig von oben (400 ms, CSS-Animation, kein JS).
- Alles hinter `prefers-reduced-motion: reduce` gekapselt: Animationen aus,
  Endzustand identisch, Inhalte ohne JS und ohne Motion vollständig sichtbar.
- FAQ-`<details>` öffnet ohne Animation (nativ); nur das Icon dreht (200 ms).

---

## 8. Komponenten-Specs

Anrede-Regel überall: Bewerber-Kontexte duzen, Unternehmens-Kontexte siezen,
nie gemischt im selben Absatz. Button-/Link-Texte benennen konkret, was
passiert („Jobs in Wiesbaden ansehen", „Rückruf anfordern") — nie
„Mehr erfahren".

### 8.1 Header (`.site-header`)
- Anatomie: Skip-Link (erstes fokussierbares Element) → Logo (Marken-Asset aus
  `/brand/`, verlinkt auf `/`) → Hauptnavigation → Primär-Button „Jobs ansehen".
- Weißer Grund, 1 px `--linie-leicht` unten, sticky. Höhe 64 px mobil, 76 px ab 900 px.
- Nav-Links: Source Sans 600, Tinte; aktive Seite: `aria-current="page"` +
  3 px Markengrün-Unterstrich (Kanten-Logik, nicht Farbe allein — zusätzlich
  Gewicht 700).
- Mobil (< 900 px): Menü-Button (min. 44×44 px, `aria-expanded`) öffnet
  Volltbreiten-Panel unter dem Header (280 ms). Ohne JS: Panel offen sichtbar
  bzw. per `:target`/`<details>`-Fallback erreichbar — Navigation darf nie
  JS-abhängig unerreichbar sein.

### 8.2 Footer (`.site-footer`)
- Nacht-Fläche. Anatomie: oben Logo (helle Variante) + Wertformel „Persönlich.
  Schnell. Verbindlich." als Textzeile; darunter 4 Spalten (Desktop) /
  gestapelt (mobil): Bereiche, Für Bewerber/Für Unternehmen, Standorte
  (beide Adressen + Telefon in Mono), Rechtliches + Social (6 SVG-Icons,
  je 44 px Touchziel, `aria-label`).
- Unterste Zeile: HRB 25118, ISO 9001/14001 (TÜV Süd) als Textnennung.
- Links: `--nacht-text`, Hover `--hellgruen`. Keine Karten, Spalten nur durch
  Abstand getrennt.

### 8.3 Hero (`.hero`)
- Kein „großes Wort + Statistik-Zeile + Gradient". Anatomie: Leitkante links,
  daran Mono-Zeile mit echten Fakten (`1987 gegründet · familiengeführt ·
  Wiesbaden & Kelsterbach`), dann H1 (Archivo Display, max. ~12 Wörter),
  Lead-Absatz (Positionierung: fester Ansprechpartner statt anonymer
  Konzernstruktur), zwei CTAs: Primär grün „Jobs ansehen" (du-Kontext),
  Sekundär Outline „Personal anfragen" (Sie-Kontext) — die Weiche beginnt
  schon hier.
- Weißer Grund. Desktop: Textblock in Spalten 1–8, rechts bewusst Weißraum
  (keine Deko-Illustration, kein Stock-Foto — Bildflächen erst wenn lizenzierte
  Fotos vorliegen, dann als markierte Platzhalter).
- Mobil: einspaltig, CTAs untereinander in voller Breite.

### 8.4 Zielgruppen-Weiche (`.weiche`)
- Hof-Vollband. Zwei Panels auf gemeinsamer Leitkante, asymmetrisch
  (Bewerber 7/12, Unternehmen 5/12 — Bewerber sind die größere Zielgruppe).
- Panel-Anatomie: Stationspunkt + Archivo-H2 klein („Du suchst Arbeit" /
  „Sie suchen Personal") + 2 Sätze in korrekter Anrede + konkreter Link
  („Alle 36 Stellen ansehen" — Zahl dynamisch aus zvoove / „Rückruf anfordern").
- Panels sind weiße Flächen (12 px Radius) auf Hof — die einzige Stelle der
  Seite mit zwei nebeneinanderliegenden Flächen; deshalb asymmetrisch, damit
  kein Karten-Grid-Eindruck entsteht. Ganze Panelfläche klickbar
  (Pseudo-Element-Link), Fokus-Ring auf dem Panel.
- Mobil: gestapelt, Bewerber zuerst.

### 8.5 Bereichs-Liste (`.bereiche`)
- Leitlinien-Section, KEINE vier Boxen. Vier Zeilen an der Leitkante mit
  Stationspunkt: Bereichsname (Archivo, `--text-xl`) + ein nüchterner
  Beschreibungssatz + Link „Zum Bereich Personal Services" etc.
- Desktop: Zeile = Grid (Name 5/12, Beschreibung 5/12, Pfeil-Icon rechts);
  Hover: Name wird `--laub`, Stationspunkt vergrößert sich auf 14 px.
- Mobil: Name, darunter Satz, darunter Link; Trennung nur durch Abstand.

### 8.6 Kennzahlen (`.kennzahlen`)
- Hof-Vollband, EINE Zeile Desktop (4 Werte nebeneinander, `space-between`),
  2×2-Grid mobil. Keine Boxen, keine Rahmen.
- Wert: Archivo `wdth 115`, 700, clamp 40→64 px, Tinte. Label darunter in
  Mono `--text-s`, Schiefer („Jahre Erfahrung", „Mitarbeitende im Einsatz",
  „Standorte", „Unternehmen als Kunden").
- Nur die vier verifizierten Werte: 35+, 200+, 2, 70+. Keine Zähler-Animation
  (Zahlen sind sofort da — Verbindlichkeit).

### 8.7 Zeitstrahl / Chronik (`.chronik`)
- Die Leitkante wird hier wörtlich: durchgehende 4 px-Linie links, Stationen
  1987 · 1992 · 2006 · 2007 · 2009 · 2010 (nur verifizierte Ereignisse).
- Eintrag: Jahr in Mono 500 (`--text-s`, Laub) + Titelzeile (Source Sans 600)
  + max. 2 Sätze. Stationspunkt exakt auf der Kante.
- Mobil wie Desktop einspaltig an der linken Kante (kein Alternieren —
  Konsistenz des Signature-Elements). Desktop: Einträge max. 60 ch breit,
  Kante in Spalte 3/12, Randspalte („Seit 1987") sticky links.

### 8.8 Job-Karte (`.job-karte`)
- Listenzeile, kein Grid: weiße Fläche (12 px Radius) auf Hof-Grund, gestapelt
  mit 12 px Abstand.
- Anatomie: `.job-karte > .job-karte__inhalt` (Titel Archivo 620 `--text-l`
  → Meta-Zeile in Mono `--text-s` Schiefer: `Ort · Arbeitszeit · Bereich`
  → Branchen-Tag als Hof-Fläche, 6 px Radius, Tinte-Text) +
  `.job-karte__pfeil` (Pfeil-Icon, nur Desktop).
- Ruhezustand: 4 px transparente linke Kante; Hover/`:focus-within`: Kante
  wird Markengrün, Titel wird Laub. Ganze Karte klickbar (Pseudo-Element auf
  dem Titel-Link), min. 44 px Höhe je Interaktionsziel.
- Keine erfundenen Angaben: nur Felder aus dem zvoove-Snapshot rendern;
  fehlt ein Feld, Zeile weglassen.

### 8.9 Job-Filter (`.job-filter`)
- Funktioniert ohne JS: `<form method="get">` mit `<select>`-Feldern
  (Ort, Branche, Arbeitszeit) + Submit „Stellen filtern". Mit JS: sofortiges
  Filtern, ausgeblendete Karten nur visuell versteckt (`hidden`-Attribut auf
  Listenebene, Inhalte bleiben im DOM/für Crawler in der Ausgangsliste).
- Felder: 44 px hoch, Label sichtbar über dem Feld (nie nur Placeholder),
  Rahmen `--linie`, Radius 8 px. Ergebniszähler als Live-Region
  (`aria-live="polite"`): „36 Stellen gefunden".
- Mobil: Felder gestapelt; Desktop: eine Zeile, Zähler rechts.

### 8.10 FAQ (`.faq`)
- Native `<details>`/`<summary>` an der Leitlinie, Trenner `--linie-leicht`.
- Summary: min. 44 px, Source Sans 600, Plus-Icon (SVG) rechts, dreht bei
  `[open]` zu ×(45°, 200 ms). Sichtbarer Fokus-Ring. Antwort max. 65 ch.
- KEIN FAQPage-Schema (SEO-Vorgabe). Anrede je nach Seitenbereich du/Sie.

### 8.11 Formular (`.formular`)
- Labels sichtbar über dem Feld, Pflichtfelder als „(Pflicht)" im Label —
  nicht nur `*`. Felder: weiße Fläche, 1 px `--linie`, 12 px Radius, 16 px
  Schriftgröße (verhindert iOS-Zoom), min. 48 px Höhe.
- Fokus: 2 px Laub-Outline mit 2 px Offset. Fehler: Rahmen + Meldung in
  `--fehler` direkt unter dem Feld, mit `aria-describedby` verknüpft; niemals
  nur Sammelmeldung oben.
- Hilfetext (Schiefer, `--text-s`) unter dem Label wo nötig. Absenden-Button
  benennt die Handlung („Nachricht senden", „Rückruf anfordern").
- Datenschutz-Hinweis als Text mit Link auf /datenschutz/, keine vorangekreuzten
  Checkboxen.

### 8.12 Standort-Block (`.standorte`)
- Zwei Stationen an der Leitkante (Leitlinien-Logik, keine zwei Karten):
  „Zentrale Wiesbaden" (Hagenauer Straße 1, 65203 Wiesbaden) und
  „Standort Kelsterbach" (Am Weiher 2, 65451 Kelsterbach, Nähe Frankfurter
  Flughafen).
- Eintrag: Ortsname (Archivo `--text-xl`) + Adresse + Telefon/Mail in Mono
  (klickbar: `tel:`, `mailto:`, 44 px Ziele) + Öffnungszeiten Mo.–Fr.
  08:30–17:30 Uhr.
- Karte/Anfahrt: kein externer Map-Embed im ersten Wurf; Link „Route in
  Google Maps öffnen". Bildfläche als markierter Platzhalter (auskommentiert).

### 8.13 CTA-Schluss (`.cta-schluss`)
- Nacht-Vollband. Anatomie: H2 (eine konkrete Frage/Zusage, zur Seite passend)
  + ein Satz + genau EIN Primär-Button (grün, Tinte-Text) + daneben die
  Telefonnummer als gleichwertige Alternative in Mono
  (`0611 98635-0`, `tel:`-Link, Hellgrün auf Nacht).
- Pro Seite genau ein CTA-Schluss; die Handlung unterscheidet sich je
  Zielgruppe (Bewerber: „Alle Stellen ansehen" / Unternehmen: „Rückruf
  anfordern"). Kein Gradient, keine Deko.

---

## 9. Barrierefreiheit & Robustheit (Umsetzungspflicht)

- Genau eine H1 pro Seite, logische Heading-Hierarchie, Skip-Link.
- Fokus: global `:focus-visible` 2 px Laub (hell) / Hellgrün (Nacht) mit
  2 px Offset — niemals `outline: none` ohne Ersatz.
- Touchziele min. 44×44 px, 8 px Abstand zwischen Zielen.
- `prefers-reduced-motion` kapselt jede Animation; Inhalte ohne JS vollständig.
- Icons: Lucide-artige SVGs inline, `aria-hidden="true"` + Textlabel, nie Emoji.
- Bilder: keine unlizenzierten Fotos. Nur Marken-Assets aus
  `purus-website-relaunch/public/brand/`; Fotoflächen als auskommentierte,
  „ZU ERSETZEN" markierte Platzhalter.

---

## 10. Selbstkritik (Routine nach purus-ui-ux §8)

**Verworfener Erstentwurf 1 — der Branchen-Default:** Die Design-Datenbank
(ui-ux-pro-max) empfiehlt für „staffing/facility, trustworthy" exakt den
generischen Personaldienstleister-Look: Corporate-Blau `#2563EB` +
Poppins/Open Sans + Hero→Features→CTA-Stapel. Das ist die Antwort, die jedes
beliebige Zeitarbeits-Template gibt — und Navy-Corporate ist zudem eine
dokumentierte Sackgasse. Verworfen; nur die A11y-Checkliste daraus übernommen.

**Verworfener Erstentwurf 2 — Flughafen-Anzeigetafel:** Split-Flap-Optik,
dunkle Signage-Flächen, Abflugtafel als Job-Liste. Wirkt zunächst spezifisch,
scheitert aber dreifach: Airport ist nur einer von vier Geschäftsbereichen,
die dunkle Fläche + Akzent rutscht in KI-Standard-Look Nr. 2, und die
Metapher wäre Deko statt Information (Chanel-Regel).

**Warum das finale System purus-spezifisch ist:** Die Leitkante bildet ab,
was purus tatsächlich verkauft — den nachvollziehbaren Ablauf mit einem
festen Ansprechpartner — und sie ist die Weiterentwicklung der im Projekt
dokumentierten, bewährten Entscheidung „Inhalte an einer Linie führen statt
Boxen-Grids". Die Mono-Protokoll-Ebene existiert nur, weil purus dokumentierte
Prozesse nach ISO-Norm als Kernargument führt. Die verbreiterte
Signage-Grotesk kommt aus Werkshalle und Terminal, nicht aus dem
SaaS-Baukasten. Reines Weiß statt Creme ist beim Gebäudedienstleister ein
inhaltliches Statement (Sauberkeit), nicht nur ein Farbwert. Und die
Ein-Farben-Disziplin (Grün + Neutral, kein Zweitakzent) unterscheidet das
System messbar von V2 (Creme/Serif/Terracotta) und allen drei
KI-Standard-Looks.

**Chanel-Regel angewendet:** Gestrichen wurde die ursprünglich geplante
Punktraster-Textur („Terminal-Boden") in Hof-Flächen — reine Dekoration ohne
Informationswert.

**Prüfpunkt Austauschbarkeit:** „Würde dieses Layout für jedes beliebige
Unternehmen genauso aussehen?" — Nein: Leitkante, Protokoll-Mono, Chronik als
wörtlicher Einsatzplan und die getrennte Du/Sie-Weiche sind direkt aus
purus-Inhalten abgeleitet. Screenshots 390/1440 px sind vom Integrations-Agenten
nach dem ersten Build gegen diese Liste zu prüfen (dieser Agent baut nicht).
