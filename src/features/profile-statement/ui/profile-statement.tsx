import { m } from 'framer-motion';

import { profile } from '@/entities/profile';

import { Counter } from '@/widgets/counter';
import { ScrollWords } from '@/widgets/scroll-words';

export function ProfileStatement() {
  return (
    <section aria-label="About" className="mx-auto w-full max-w-5xl px-6 pt-24 pb-32 md:pt-40">
      <ScrollWords
        text={profile.statement}
        className="text-[clamp(1.75rem,4.2vw,3.5rem)] type-headline leading-[1.12]"
      />
      <dl className="mt-24 grid grid-cols-2 gap-x-8 gap-y-12 md:grid-cols-4">
        {profile.stats.map((stat, index) => (
          <m.div
            key={stat.label}
            className="flex flex-col gap-2"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ delay: index * 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <dt className="order-2 max-w-[22ch] text-[15px] leading-snug text-muted-foreground">
              {stat.label}
            </dt>
            <dd className="order-1 text-[clamp(2.75rem,5vw,4.5rem)] type-headline tabular-nums">
              <Counter value={stat.value} suffix={stat.suffix} />
            </dd>
          </m.div>
        ))}
      </dl>
    </section>
  );
}
