import { m } from 'framer-motion';
import { ArrowUpRight, Mail } from 'lucide-react';

import { profile } from '@/entities/profile';
import type { ContactLink } from '@/entities/profile';

import { Magnetic } from '@/widgets/magnetic';

import { Button, Glass, GithubIcon, LinkedinIcon } from '@/shared/ui';

import type { ComponentType, SVGProps } from 'react';

const ICONS: Record<ContactLink['kind'], ComponentType<SVGProps<SVGSVGElement>>> = {
  email: Mail,
  linkedin: LinkedinIcon,
  github: GithubIcon,
};

export function ContactCta() {
  const email = profile.contacts.find((contact) => contact.kind === 'email');

  return (
    <section
      aria-labelledby="contact"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 pt-24 pb-16 md:pt-32"
    >
      <m.div
        initial={{ opacity: 0, y: 40, scale: 0.98 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Glass
          refract
          className="spectral-edge flex flex-col items-center gap-10 px-6 py-20 text-center md:py-28"
          data-active="true"
        >
          <h2 id="contact" className="text-spectrum text-[clamp(3.25rem,9vw,8rem)] type-display">
            Let’s talk.
          </h2>
          <p className="max-w-[40ch] text-[clamp(1.0625rem,1.6vw,1.3125rem)] leading-snug text-balance text-muted-foreground">
            A product to build, a platform to modernise or a team to lead? Email is the fastest way
            to reach me.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {email ? (
              <Magnetic>
                <Button asChild size="lg">
                  <a href={email.href}>
                    <Mail /> Email me
                  </a>
                </Button>
              </Magnetic>
            ) : null}
            {profile.contacts
              .filter((contact) => contact.kind !== 'email')
              .map((contact) => {
                const Icon = ICONS[contact.kind];
                return (
                  <Magnetic key={contact.kind}>
                    <Button asChild size="lg" variant="glass">
                      <a href={contact.href} target="_blank" rel="noreferrer">
                        <Icon className="size-4" /> {contact.label} <ArrowUpRight />
                      </a>
                    </Button>
                  </Magnetic>
                );
              })}
          </div>
          {email ? <p className="text-[13px] text-subtle-foreground">{email.label}</p> : null}
        </Glass>
      </m.div>
    </section>
  );
}
