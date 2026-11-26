import { LazyMotion, MotionConfig } from 'framer-motion';

import type { ReactNode } from 'react';

// The animation engine is code-split and fetched after first paint.
const loadFeatures = () => import('./motion-features').then((module) => module.default);

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
