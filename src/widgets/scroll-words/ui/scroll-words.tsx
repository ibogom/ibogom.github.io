import { m, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

import type { ScrollWordsProps } from './types';
import type { MotionValue } from 'framer-motion';

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return (
    <m.span className="inline-block" style={{ opacity }}>
      {word}&nbsp;
    </m.span>
  );
}

/**
 * Apple-style statement: each word lights up as the paragraph scrolls through the viewport.
 * The full text is in the HTML for readers and crawlers; only opacity animates.
 */
export function ScrollWords({ text, className }: ScrollWordsProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'end 45%'] });
  const words = text.split(' ');
  return (
    <p ref={ref} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        return (
          <Word
            // Words can repeat; position is the stable identity.
            // oxlint-disable-next-line react/no-array-index-key
            key={index}
            word={word}
            progress={scrollYProgress}
            range={[start, start + 1 / words.length]}
          />
        );
      })}
    </p>
  );
}
