import { AnimatePresence, m } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useMemo, useState } from 'react';

import { projects } from '@/entities/project';
import type { Project, ProjectDomain } from '@/entities/project';

import { GlassCard } from '@/widgets/glass-card';
import { SectionHeading } from '@/widgets/section-heading';

import { cn } from '@/shared/lib/cn';
import { Badge, Glass } from '@/shared/ui';

type Filter = 'All' | ProjectDomain;

const FILTERS: Filter[] = ['All', 'AI', 'DeFi', 'iGaming', 'Insurance', 'CRM', 'Esports'];

function ProjectCard({ project, wide }: { project: Project; wide: boolean }) {
  return (
    <GlassCard spectral={wide}>
      <article
        aria-labelledby={`project-${project.id}`}
        className={cn(
          'flex h-full flex-col gap-8 p-7 md:p-10',
          wide && 'lg:grid lg:grid-cols-[1.2fr_1fr] lg:gap-16 lg:p-14',
        )}
      >
        <div className="flex flex-col gap-4">
          <p className="text-[13px] text-subtle-foreground">
            {project.client}, {project.period}
          </p>
          <h3
            id={`project-${project.id}`}
            className={cn(
              'type-headline text-balance',
              wide ? 'text-[clamp(2rem,4vw,3.5rem)]' : 'text-[clamp(1.625rem,2.6vw,2.125rem)]',
            )}
          >
            {project.title}
          </h3>
          <p className="max-w-[52ch] text-[17px] leading-relaxed text-muted-foreground">
            {project.tagline}
          </p>
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-1 text-[15px] text-link hover:underline"
            >
              Visit {new URL(project.url).hostname} <ArrowUpRight className="size-4" />
            </a>
          ) : null}
          {project.metric ? (
            <p className="mt-auto flex items-baseline gap-3 pt-4">
              <span className="text-spectrum text-[clamp(2.5rem,4vw,3.5rem)] type-headline">
                {project.metric.value}
              </span>
              <span className="text-[13px] text-subtle-foreground">{project.metric.label}</span>
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-6">
          <ul className="flex flex-col gap-3 text-[15px] leading-relaxed text-foreground/85">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="mt-[0.6em] size-1 shrink-0 rounded-full bg-foreground/50"
                />
                {highlight}
              </li>
            ))}
          </ul>
          <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Stack">
            {project.stack.map((tech) => (
              <li key={tech}>
                <Badge>{tech}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </GlassCard>
  );
}

export function ProjectsShowcase() {
  const [filter, setFilter] = useState<Filter>('All');
  const visible = useMemo(
    () =>
      projects.filter(
        (project) => project.featured && (filter === 'All' || project.domain === filter),
      ),
    [filter],
  );
  const others = projects.filter((project) => !project.featured);

  return (
    <section
      aria-labelledby="work"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <SectionHeading
        id="work"
        title="Products I built, led or turned around."
        description="From AI agents and institutional DeFi to casinos with millions of visits a month. Each one is described by what it gave the business."
      />

      <Glass shape="pill" className="mb-10 inline-flex p-1">
        <div role="toolbar" aria-label="Filter projects by domain" className="flex flex-wrap">
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
              className={cn(
                'relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-300',
                filter === item ? 'text-background' : 'text-muted-foreground hover:text-foreground',
              )}
            >
              {filter === item ? (
                <m.span
                  layoutId="project-filter-thumb"
                  className="absolute inset-0 -z-10 rounded-full bg-foreground"
                  transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                />
              ) : null}
              {item}
            </button>
          ))}
        </div>
      </Glass>

      <ul className="grid gap-5 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((project, index) => {
            const wide = filter === 'All' && index === 0;
            return (
              <m.li
                key={project.id}
                layout
                className={cn(wide && 'md:col-span-2')}
                initial={{ opacity: 0, y: 40, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              >
                <ProjectCard project={project} wide={wide} />
              </m.li>
            );
          })}
        </AnimatePresence>
      </ul>

      {others.length > 0 && filter === 'All' ? (
        <div className="mt-14 grid gap-6 border-t border-border pt-10 md:grid-cols-2">
          <h3 className="text-[15px] font-semibold text-muted-foreground md:col-span-2">
            Earlier work
          </h3>
          {others.map((project) => (
            <p key={project.id} className="text-[15px] leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">{project.title}.</span>{' '}
              {project.tagline} <span className="text-subtle-foreground">({project.period})</span>
            </p>
          ))}
        </div>
      ) : null}
    </section>
  );
}
