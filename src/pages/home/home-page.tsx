import { Capabilities } from '@/features/capabilities';
import { CareerTimeline } from '@/features/career-timeline';
import { ContactCta } from '@/features/contact-cta';
import { HeroIntro } from '@/features/hero-intro';
import { ProfileStatement } from '@/features/profile-statement';
import { ProjectsShowcase } from '@/features/projects-showcase';
import { SiteNavigation } from '@/features/site-navigation';
import { SkillsMatrix } from '@/features/skills-matrix';

import { profile } from '@/entities/profile';

import { Separator } from '@/shared/ui';

const YEAR = new Date().getFullYear();

export function HomePage() {
  return (
    <>
      <a
        href="#work"
        className="sr-only z-[70] rounded-full bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
      >
        Skip to content
      </a>
      <SiteNavigation />
      <main>
        <HeroIntro />
        <ProfileStatement />
        <ProjectsShowcase />
        <Capabilities />
        <SkillsMatrix />
        <CareerTimeline />
        <ContactCta />
      </main>
      <footer className="mx-auto w-full max-w-6xl px-6 pb-16">
        <Separator className="mb-6" />
        <div className="flex flex-col justify-between gap-2 text-[13px] text-subtle-foreground sm:flex-row">
          <p>
            © {YEAR} {profile.name}.
          </p>
          <p>
            Built with React, Framer Motion, WebGL and GlassiFy.{' '}
            <a
              className="underline-offset-4 hover:text-foreground hover:underline"
              href="/llms.txt"
            >
              Plain-text CV for LLMs
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}
