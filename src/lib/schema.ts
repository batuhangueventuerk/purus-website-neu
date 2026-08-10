/**
 * Reine Funktionen für JSON-LD-Blöcke (Schema.org).
 * KEIN FAQPage-Schema verwenden (SEO-Vorgabe).
 */

import { SITE, STANDORTE, SOCIALS, type Standort } from '../data/site';
import type { Bereich } from '../data/services';
import type { Job } from './zvoove';
import { absUrl, canonical } from './seo';

export const ORG_ID = `${SITE.domain}/#organization`;

/** Eine Logo-Quelle für Organization und JobPosting — nicht doppelt pflegen. */
const LOGO_PFAD = '/brand/logos/purus-green.svg';

function postalAddress(standort: Standort) {
  return {
    '@type': 'PostalAddress',
    streetAddress: standort.strasse,
    postalCode: standort.plz,
    addressLocality: standort.ort,
    addressCountry: 'DE',
  };
}

function openingHours() {
  return {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [...SITE.oeffnungszeiten.schema.dayOfWeek],
    opens: SITE.oeffnungszeiten.schema.opens,
    closes: SITE.oeffnungszeiten.schema.closes,
  };
}

/** Organisation (EmploymentAgency) — wird vom BaseLayout auf jeder Seite gerendert. */
export function buildOrganization(): object {
  const zentrale = STANDORTE.find((s) => s.id === 'wiesbaden') ?? STANDORTE[0];
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'EmploymentAgency',
    '@id': ORG_ID,
    name: SITE.name,
    legalName: SITE.name,
    url: `${SITE.domain}/`,
    logo: absUrl(LOGO_PFAD),
    slogan: SITE.claim,
    foundingDate: SITE.gruendungsjahr,
    founder: { '@type': 'Person', name: SITE.gruender },
    address: postalAddress(zentrale),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: zentrale.geo.lat,
      longitude: zentrale.geo.lng,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      telephone: SITE.telefon.e164,
      email: SITE.email,
      availableLanguage: 'German',
      hoursAvailable: openingHours(),
    },
    vatID: SITE.register.ustId,
  };
  // TODO: sameAs nur ausgeben, wenn verifizierte Profil-URLs vorliegen —
  // SOCIALS in site.ts ist bewusst leer, bis die URLs geprüft sind. Hier
  // NICHTS mit ungeprüften Profil-Links füllen.
  if (SOCIALS.length > 0) {
    org.sameAs = SOCIALS.map((s) => s.url);
  }
  return org;
}

/** LocalBusiness je Standort — für die Standortseiten. */
export function buildLocalBusiness(standort: Standort): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${SITE.domain}/#standort-${standort.id}`,
    name: `${SITE.name} — ${standort.name}`,
    parentOrganization: { '@id': ORG_ID },
    url: canonical(standort.pfad),
    telephone: SITE.telefon.e164,
    email: SITE.email,
    address: postalAddress(standort),
    geo: {
      '@type': 'GeoCoordinates',
      latitude: standort.geo.lat,
      longitude: standort.geo.lng,
    },
    openingHoursSpecification: openingHours(),
  };
}

/** BreadcrumbList — Pfade werden über canonical() absolut mit trailing slash. */
export function buildBreadcrumbs(items: { name: string; path: string }[]): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: canonical(item.path),
    })),
  };
}

/** Service je Geschäftsbereich — für die Bereichsseiten. */
export function buildService(bereich: Bereich): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${canonical(bereich.pfad)}#service`,
    name: bereich.name,
    serviceType: bereich.serviceType,
    description: bereich.teaser,
    url: canonical(bereich.pfad),
    provider: { '@id': ORG_ID },
    areaServed: 'Rhein-Main-Gebiet',
  };
}

/**
 * Schema.org-Werte für employmentType. Minijob ist rechtlich eine geringfügige
 * Teilzeitbeschäftigung → PART_TIME. Die Arbeitszeit-Tags (Schicht/Nacht/
 * Wochenende) sind kein employmentType und bleiben bewusst außen vor.
 */
const EMPLOYMENT_TYPE_MAP: Record<string, string> = {
  Vollzeit: 'FULL_TIME',
  Teilzeit: 'PART_TIME',
  Minijob: 'PART_TIME',
};

/** Stellenanzeigen laufen 30 Tage ab Build — danach erzwingt der nächste Build ein frisches Datum. */
const JOBPOSTING_GUELTIG_TAGE = 30;

/**
 * PLZ des Einsatzortes aus dem LinkSlug. zvoove baut die Slugs als
 * "titel-plz-ort"; die PLZ darin ist verbatim das Listenfeld `EinsatzortPlz`
 * der API, das der Job-Kontrakt in zvoove.ts (und damit der Snapshot) derzeit
 * nicht durchreicht. Genommen wird die LETZTE alleinstehende fünfstellige
 * Zahl, damit Zahlen im Titel ("Verdienst bis zu 1805") nicht greifen.
 * TODO: Sobald zvoove.ts `EinsatzortPlz` als eigenes Job-Feld mappt, dieses
 * Slug-Parsing durch das Feld ersetzen.
 */
function plzAusSlug(slug: string): string | null {
  const treffer = slug.match(/(?:^|-)\d{5}(?=-|$)/g);
  if (!treffer || treffer.length === 0) return null;
  const plz = treffer[treffer.length - 1].match(/\d{5}/);
  return plz ? plz[0] : null;
}

/** JobPosting — für jede Stellen-Detailseite (/bewerber/[slug]/). */
export function buildJobPosting(job: Job): object {
  const validThrough = new Date(Date.now() + JOBPOSTING_GUELTIG_TAGE * 24 * 60 * 60 * 1000)
    .toISOString()
    .slice(0, 10);

  const address: Record<string, unknown> = {
    '@type': 'PostalAddress',
    addressCountry: 'DE',
  };
  if (job.ort.length > 0) address.addressLocality = job.ort;
  const plz = plzAusSlug(job.slug);
  if (plz) address.postalCode = plz;

  const posting: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: job.titel,
    description: job.beschreibungHtml,
    datePosted: job.datePosted,
    validThrough,
    // Inline statt bloßer @id-Referenz: Google liest hiringOrganization aus
    // dem JobPosting-Block selbst — Name, Logo und sameAs müssen hier stehen,
    // damit sie in den Job-Ergebnissen ankommen. Das @id verknüpft zusätzlich
    // mit der Organisation aus dem BaseLayout.
    hiringOrganization: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE.name,
      sameAs: `${SITE.domain}/`,
      logo: absUrl(LOGO_PFAD),
    },
    jobLocation: { '@type': 'Place', address },
    directApply: false,
    url: canonical(`/bewerber/${job.slug}/`),
    identifier: { '@type': 'PropertyValue', name: SITE.name, value: job.uuid },
  };

  const employmentType = [
    ...new Set(
      job.employmentTags
        .map((tag) => EMPLOYMENT_TYPE_MAP[tag])
        .filter((wert): wert is string => Boolean(wert)),
    ),
  ];
  if (employmentType.length > 0) posting.employmentType = employmentType;

  // baseSalary nur, wenn die Redaktion das Gehalt freigegeben hat
  // (job.gehalt existiert nur dann — siehe zvoove.ts, mapGehalt).
  if (job.gehalt && (job.gehalt.von !== undefined || job.gehalt.bis !== undefined)) {
    const value: Record<string, unknown> = {
      '@type': 'QuantitativeValue',
      unitText: job.gehalt.einheit,
    };
    if (job.gehalt.von !== undefined && job.gehalt.bis !== undefined) {
      value.minValue = job.gehalt.von;
      value.maxValue = job.gehalt.bis;
    } else {
      value.value = job.gehalt.von ?? job.gehalt.bis;
    }
    posting.baseSalary = { '@type': 'MonetaryAmount', currency: 'EUR', value };
  }

  return posting;
}

/** WebSite — für die Startseite. */
export function buildWebSite(): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE.domain}/#website`,
    name: SITE.name,
    url: `${SITE.domain}/`,
    inLanguage: 'de',
    publisher: { '@id': ORG_ID },
  };
}
