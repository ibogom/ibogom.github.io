import { m } from 'framer-motion';

import { profile } from '@/entities/profile';

import { SectionHeading } from '@/widgets/section-heading';

export function Capabilities() {
  return (
    <section
      aria-labelledby="capabilities"
      className="mx-auto w-full max-w-6xl scroll-mt-24 px-6 py-24 md:py-32"
    >
      <SectionHeading
        id="capabilities"
        title="What I bring to a team."
        description="Six things companies hired me for, and what happened when they did."
      />
      <ul className="grid gap-x-16 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
        {profile.capabilities.map((capability, index) => (
          <m.li
            key={capability.id}
            className="flex flex-col gap-3 border-t border-border pt-7"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ delay: (index % 3) * 0.08, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="text-[21px] font-semibold tracking-[-0.02em]">{capability.title}</h3>
            <p className="text-[17px] leading-relaxed text-muted-foreground">
              {capability.summary}
            </p>
            <p className="text-[15px] leading-relaxed text-foreground/85">{capability.proof}</p>
          </m.li>
        ))}
      </ul>
    </section>
  );
}
