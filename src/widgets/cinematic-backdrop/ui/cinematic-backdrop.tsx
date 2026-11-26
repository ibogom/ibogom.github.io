import { lazy, Suspense, useEffect, useState } from 'react';

import { onIdle } from '@/shared/lib/browser';

import type { CinematicBackdropProps } from './types';

const ShaderCanvas = lazy(() => import('./shader-canvas'));

/**
 * Fixed, full-viewport background. Paints a static CSS gradient immediately (zero JS cost for
 * first paint), then lazily swaps in the WebGL shader once the browser is idle.
 */
export function CinematicBackdrop({ intensity = 1, enabled }: CinematicBackdropProps) {
  const [mountShader, setMountShader] = useState(false);

  useEffect(() => {
    if (!enabled) return undefined;
    return onIdle(() => setMountShader(true), 2000);
  }, [enabled]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,transparent_26%,rgb(201_89_221/0.08)_33%,rgb(8_148_255/0.05)_40%,transparent_55%),var(--color-background)]" />
      {mountShader ? (
        <Suspense fallback={null}>
          <div className="absolute inset-0 animate-[fade-in_1.6s_ease-out_both]">
            <ShaderCanvas intensity={intensity} />
          </div>
        </Suspense>
      ) : null}
    </div>
  );
}
