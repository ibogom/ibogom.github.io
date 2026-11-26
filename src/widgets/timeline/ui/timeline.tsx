import { m, useScroll, useSpring } from 'framer-motion';
import { useRef } from 'react';

import type { TimelineProps } from './types';

/** Vertical timeline; a spectral beam fills it as you scroll. */
export function Timeline({ items }: TimelineProps) {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 25 });

  return (
    <ol ref={ref} className="relative flex flex-col">
      <span
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-[5px] w-px bg-border md:left-[13.5rem]"
      />
      <m.span
        aria-hidden="true"
        className="absolute top-3 bottom-3 left-[5px] w-px origin-top bg-[linear-gradient(var(--spectrum-blue),var(--spectrum-violet),var(--spectrum-pink),var(--spectrum-orange))] md:left-[13.5rem]"
        style={{ scaleY }}
      />
      {items.map((item) => (
        <li
          key={item.id}
          className="relative grid gap-1 border-b border-border/60 py-8 pl-8 last:border-0 md:grid-cols-[13.5rem_1fr] md:gap-0 md:pl-0"
        >
          <span
            aria-hidden="true"
            className="absolute top-[2.35rem] left-0 size-[11px] rounded-full bg-foreground shadow-[0_0_0_4px_var(--color-background)] md:left-[calc(13.5rem-5px)]"
          />
          <p className="text-[15px] text-subtle-foreground tabular-nums md:pt-0.5 md:pr-10">
            {item.period}
          </p>
          <div className="flex flex-col gap-2 md:pl-12">
            <h3 className="text-[clamp(1.25rem,2vw,1.5rem)] font-semibold tracking-[-0.02em]">
              {item.title}
            </h3>
            <p className="text-[15px] text-muted-foreground">{item.subtitle}</p>
            <p className="mt-1 max-w-2xl text-[17px] leading-relaxed text-foreground/85">
              {item.body}
            </p>
            {item.meta ? <p className="text-[13px] text-subtle-foreground">{item.meta}</p> : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
