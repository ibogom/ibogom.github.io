import { experience } from '@/entities/experience';
import type { Experience } from '@/entities/experience';

import { SectionHeading } from '@/widgets/section-heading';
import { Timeline } from '@/widgets/timeline';
import type { TimelineItem } from '@/widgets/timeline';

function toTimelineItem(job: Experience): TimelineItem {
  return {
    id: job.id,
    title: job.role,
    subtitle: `${job.organisation}, ${job.location}`,
    period: job.periodLabel ?? `${job.start} – ${job.end}`,
    meta: job.teamSize
      ? `Team of ${job.teamSize}. ${job.stack.join(', ')}.`
      : `${job.stack.join(', ')}.`,
    body: job.impact,
    tags: job.stack,
  };
}

export function CareerTimeline() {
  return (
    <section
      aria-labelledby="experience"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <SectionHeading
        id="experience"
        title="Every role came with more ownership."
        description="Eight teams since 2014, from frontend developer to full stack team lead, and a company of my own."
      />
      <Timeline items={experience.map(toTimelineItem)} />
    </section>
  );
}
