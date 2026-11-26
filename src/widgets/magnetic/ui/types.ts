import type { ReactNode } from 'react';

export type MagneticProps = {
  children: ReactNode;
  /** 0..1, how strongly the child follows the pointer. */
  strength?: number;
  className?: string;
};
