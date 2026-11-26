import { profile } from '@/entities/profile';
import { skillGroups } from '@/entities/skill';

import { GlassCard } from '@/widgets/glass-card';
import { SectionHeading } from '@/widgets/section-heading';

import { Badge } from '@/shared/ui';

export function SkillsMatrix() {
  return (
    <section
      aria-labelledby="skills"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <SectionHeading
        id="skills"
        title="A full stack, used in production."
        description="Strongest and most recent first in each group."
      />
      <GlassCard>
        <dl className="divide-y divide-border px-7 md:px-10">
          {skillGroups.map((group) => (
            <div key={group.id} className="grid gap-4 py-7 md:grid-cols-[14rem_1fr] md:gap-8">
              <dt className="text-[17px] font-semibold tracking-[-0.02em]">{group.title}</dt>
              <dd>
                <ul className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li key={skill}>
                      <Badge>{skill}</Badge>
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
          <div className="grid gap-4 py-7 md:grid-cols-[14rem_1fr] md:gap-8">
            <dt className="text-[17px] font-semibold tracking-[-0.02em]">Languages</dt>
            <dd className="text-[15px] text-muted-foreground">
              {profile.languages
                .map((language) => `${language.name} (${language.level.toLowerCase()})`)
                .join(', ')}
            </dd>
          </div>
          <div className="grid gap-4 py-7 md:grid-cols-[14rem_1fr] md:gap-8">
            <dt className="text-[17px] font-semibold tracking-[-0.02em]">Education</dt>
            <dd className="text-[15px] text-muted-foreground">
              {profile.education.degree} in {profile.education.field.toLowerCase()},{' '}
              {profile.education.school}, {profile.education.period}.
            </dd>
          </div>
        </dl>
      </GlassCard>
    </section>
  );
}
