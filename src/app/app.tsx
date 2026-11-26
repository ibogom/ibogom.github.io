import { useSyncExternalStore } from 'react';

import { HomePage } from '@/pages/home';

import { CinematicBackdrop } from '@/widgets/cinematic-backdrop';
import { ScrollProgress } from '@/widgets/scroll-progress';

import { prefersLowData } from '@/shared/lib/browser';
import { useMediaQuery } from '@/shared/lib/use-media-query';

import { AppProviders } from './providers';

function subscribeNever() {
  return () => undefined;
}

/** Decide which heavy effects this visitor gets. Server snapshot is "off" so hydration matches. */
function useEffectsBudget() {
  const isClient = useSyncExternalStore(
    subscribeNever,
    () => true,
    () => false,
  );
  const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)', true);
  return {
    shader: isClient && !reduceMotion && !prefersLowData(),
  };
}

export function App() {
  const effects = useEffectsBudget();
  return (
    <AppProviders>
      <CinematicBackdrop enabled={effects.shader} />
      <ScrollProgress />
      <HomePage />
      {/* Opening shot: the screen starts black and the light comes up. */}
      <div
        aria-hidden="true"
        className="intro-curtain pointer-events-none fixed inset-0 z-[70] bg-black"
      />
    </AppProviders>
  );
}
