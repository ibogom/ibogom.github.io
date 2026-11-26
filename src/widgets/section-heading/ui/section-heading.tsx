import { m } from 'framer-motion';

import { cn } from '@/shared/lib/cn';

import type { SectionHeadingProps } from './types';

export function SectionHeading({ id, title, description, align = 'left' }: SectionHeadingProps) {
  return (
    <m.header
      className={cn(
        'mb-14 flex flex-col gap-5 md:mb-20',
        align === 'center' && 'items-center text-center',
      )}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
    >
      <h2 id={id} className="max-w-4xl text-[clamp(2.5rem,6vw,5rem)] type-headline text-balance">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-[clamp(1.0625rem,1.6vw,1.3125rem)] leading-snug text-pretty text-muted-foreground">
          {description}
        </p>
      ) : null}
    </m.header>
  );
}
