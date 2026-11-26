import { profile } from '@/entities/profile';
import { skillGroups } from '@/entities/skill';

import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from '@/shared/config/site';

/** schema.org graph: ProfilePage → Person, plus WebSite. */
export function buildJsonLd(): string {
  const sameAs = profile.contacts.filter((c) => c.kind !== 'email').map((c) => c.href);
  const email = profile.contacts.find((c) => c.kind === 'email')?.href;
  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}#person`,
    name: profile.name,
    givenName: profile.givenName,
    familyName: profile.familyName,
    jobTitle: profile.headline,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    image: `${SITE_URL}og-image.png`,
    email,
    sameAs,
    address: { '@type': 'PostalAddress', addressLocality: 'Riga', addressCountry: 'LV' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: profile.education.school },
    knowsLanguage: profile.languages.map((l) => l.name),
    knowsAbout: skillGroups.flatMap((g) => g.skills),
  };
  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}#profile`,
        url: SITE_URL,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        dateModified: new Date().toISOString().slice(0, 10),
        mainEntity: { '@id': `${SITE_URL}#person` },
      },
      person,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}#website`,
        url: SITE_URL,
        name: SITE_NAME,
        inLanguage: 'en',
      },
    ],
  };
  // Escape "<" so the JSON can never close the surrounding <script> tag.
  return JSON.stringify(graph).replace(/</g, '\\u003c');
}
