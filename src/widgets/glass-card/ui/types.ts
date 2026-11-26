import type { ReactNode } from 'react';

export type GlassCardProps = {
  children: ReactNode;
  className?: string;
  /** Show the animated spectral edge on hover. */
  spectral?: boolean;
};
