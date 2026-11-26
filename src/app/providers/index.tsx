import { MotionProvider } from './motion-provider';

import type { ReactNode } from 'react';

export function AppProviders({ children }: { children: ReactNode }) {
  return <MotionProvider>{children}</MotionProvider>;
}
