import { m, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

import { profile } from '@/entities/profile';

import { Magnetic } from '@/widgets/magnetic';

import { Button } from '@/shared/ui';

export function HeroIntro() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  // Camera pulls back: the name shrinks, softens and fades as the next chapter arrives.
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.82]);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
  const filter = useTransform(scrollYProgress, [0, 1], ['blur(0px)', 'blur(14px)']);

  return (
    <section
      ref={ref}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 pt-28 pb-20"
    >
      <m.div
        style={{ scale, opacity, filter }}
        className="flex flex-col items-center gap-9 text-center"
      >
        <h1
          id="hero-title"
          className="intro-title text-[clamp(3rem,7.5vw,6.75rem)] type-display [--delay:0.7s]"
        >
          <span className="block text-silver pb-[0.06em] sm:inline">{profile.givenName}</span>{' '}
          <span className="block text-silver pb-[0.06em] sm:inline">{profile.familyName}</span>
        </h1>
        <p className="intro-fade max-w-[34ch] text-[clamp(1.1875rem,2.2vw,1.75rem)] leading-snug font-medium tracking-[-0.02em] text-balance text-foreground/75 [--delay:1.5s]">
          {profile.pitch}
        </p>
        <div className="intro-fade flex flex-wrap items-center justify-center gap-3 [--delay:1.8s]">
          <Magnetic>
            <Button asChild size="lg">
              <a href="#contact">Get in touch</a>
            </Button>
          </Magnetic>
          <Magnetic>
            <Button asChild size="lg" variant="glass">
              <a href="#work">See the work</a>
            </Button>
          </Magnetic>
        </div>
      </m.div>

      <p className="intro-fade absolute bottom-8 text-[13px] text-subtle-foreground [--delay:2.2s]">
        Based in Riga, Latvia. Working remotely.
      </p>
    </section>
  );
}
