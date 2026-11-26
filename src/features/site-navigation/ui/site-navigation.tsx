import { profile } from '@/entities/profile';

import { SiteHeader } from '@/widgets/site-header';

import { Button, GithubIcon, LinkedinIcon } from '@/shared/ui';

const NAV_ITEMS = [
  { href: '#work', label: 'Work' },
  { href: '#capabilities', label: 'What I do' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
];

export function SiteNavigation() {
  const github = profile.contacts.find((contact) => contact.kind === 'github');
  const linkedin = profile.contacts.find((contact) => contact.kind === 'linkedin');

  return (
    <SiteHeader
      brand={
        <a href="#top" aria-label={`${profile.name}, back to top`}>
          {profile.name}
        </a>
      }
      items={NAV_ITEMS}
      actions={
        <>
          {github ? (
            <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex">
              <a href={github.href} target="_blank" rel="noreferrer" aria-label="GitHub profile">
                <GithubIcon className="size-[18px]" />
              </a>
            </Button>
          ) : null}
          {linkedin ? (
            <Button asChild variant="ghost" size="icon" className="hidden sm:inline-flex">
              <a
                href={linkedin.href}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
              >
                <LinkedinIcon className="size-[18px]" />
              </a>
            </Button>
          ) : null}
          <Button asChild size="sm">
            <a href="#contact">Contact</a>
          </Button>
        </>
      }
    />
  );
}
