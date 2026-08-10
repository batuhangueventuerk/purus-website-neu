<?php
/**
 * Kontaktformular-Handler der purus-Website (Astro, statischer Build).
 *
 * WICHTIG: Diese Datei laeuft NUR auf PHP-Hosting (DomainFactory). Der
 * Astro-Dev-Server ("astro dev") fuehrt kein PHP aus — dort ist das Formular
 * nur als Layout testbar, der echte Versand funktioniert erst auf dem
 * Webspace. Beim Build wird die Datei unveraendert nach dist/api/kontakt.php
 * kopiert.
 *
 * Ablauf:
 * - Nimmt den POST des Formulars auf /kontakt/ entgegen (funktioniert auch
 *   ohne JavaScript als normaler Formular-POST).
 * - Honeypot-Feld "website" muss leer bleiben (Spam-Schutz).
 * - Server-Validierung: Name, E-Mail, Thema, Nachricht, Datenschutz-Zustimmung.
 * - Versand per PHP mail() an info@purus.de (lokaler Mailversand auf
 *   DomainFactory, kein SMTP-Login noetig).
 * - Antwort in zwei Varianten:
 *   a) JSON, wenn der Client JSON erwartet (fetch mit "Accept: application/json").
 *   b) Sonst 303-Redirect zurueck auf /kontakt/ mit Fragment
 *      (#nachricht-gesendet / #formular-fehler / #sendefehler) — die Seite
 *      zeigt die passende Meldung per CSS (:target), ganz ohne JS.
 */

const RECIPIENT   = 'info@purus.de';
const SENDER      = 'formular@purus.de';
const KONTAKT_URL = '/kontakt/';

// Muss zur Themen-Auswahl in src/pages/kontakt.astro passen.
const THEMEN = [
    'Bewerbung und Karriere',
    'Personal Services',
    'Facility Services',
    'Airport Services',
    'Call Center Services',
];

// JSON nur, wenn der Client es ausdruecklich anfordert (fetch setzt den Header).
$wantsJson = isset($_SERVER['HTTP_ACCEPT'])
    && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;

/**
 * Einheitliche Antwort: JSON fuer fetch-Clients, sonst Redirect mit Fragment
 * fuer den No-JS-POST.
 */
function antwort(bool $wantsJson, bool $ok, int $status, string $fragment, array $extra = []): void
{
    if ($wantsJson) {
        header('Content-Type: application/json; charset=utf-8');
        http_response_code($status);
        echo json_encode(array_merge(['ok' => $ok], $extra));
    } else {
        header('Location: ' . KONTAKT_URL . $fragment, true, 303);
    }
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    antwort($wantsJson, false, 405, '', ['error' => 'method_not_allowed']);
}

// Honeypot: das Feld "website" ist im Formular unsichtbar und muss leer
// bleiben. Fuellt ein Bot es aus, tun wir nach aussen so, als sei alles ok,
// verschicken aber nichts.
if (!empty($_POST['website'])) {
    antwort($wantsJson, true, 200, '#nachricht-gesendet');
}

// Zeilenumbrueche aus Kopf-Feldern entfernen (Header-Injection verhindern).
function clean_line($value): string
{
    return trim(str_replace(["\r", "\n", "%0a", "%0d"], ' ', (string) $value));
}

$name    = clean_line($_POST['name'] ?? '');
$company = clean_line($_POST['company'] ?? '');
$email   = clean_line($_POST['email'] ?? '');
$phone   = clean_line($_POST['phone'] ?? '');
$topic   = clean_line($_POST['topic'] ?? '');
$message = trim((string) ($_POST['message'] ?? ''));
$privacy = $_POST['privacy'] ?? '';

// Unbekannte Themen nicht in den Betreff durchreichen.
if (!in_array($topic, THEMEN, true)) {
    $topic = '';
}

$errors = [];
if ($name === '') {
    $errors[] = 'name';
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'email';
}
if ($topic === '') {
    $errors[] = 'topic';
}
if ($message === '') {
    $errors[] = 'message';
}
if ($privacy !== 'on' && $privacy !== '1' && $privacy !== 'true') {
    $errors[] = 'privacy';
}

if ($errors) {
    antwort($wantsJson, false, 422, '#formular-fehler', [
        'error'  => 'validation',
        'fields' => $errors,
    ]);
}

$subject = 'Kontaktanfrage Website' . ($topic !== '' ? ' - ' . $topic : '');

$lines = [
    'Neue Nachricht ueber das Kontaktformular auf www.purus.de',
    '',
    'Name:        ' . $name,
];
if ($company !== '') {
    $lines[] = 'Firma:       ' . $company;
}
$lines[] = 'E-Mail:      ' . $email;
if ($phone !== '') {
    $lines[] = 'Telefon:     ' . $phone;
}
if ($topic !== '') {
    $lines[] = 'Thema:       ' . $topic;
}
$lines[] = '';
$lines[] = 'Nachricht:';
$lines[] = $message;

$body = implode("\r\n", $lines);

$headers = implode("\r\n", [
    'From: purus Website <' . SENDER . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=utf-8',
    'X-Mailer: purus-website',
]);

// Betreff UTF-8-sicher kodieren (Umlaute o. Ae. im Thema).
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';

// -f setzt den Envelope-Absender (Return-Path) sauber auf unsere Domain.
$sent = mail(RECIPIENT, $encodedSubject, $body, $headers, '-f' . SENDER);

if ($sent) {
    antwort($wantsJson, true, 200, '#nachricht-gesendet');
}

antwort($wantsJson, false, 500, '#sendefehler', ['error' => 'send_failed']);
