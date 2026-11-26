import { m, useMotionTemplate, useMotionValue } from 'framer-motion';

import { cn } from '@/shared/lib/cn';
import { Glass } from '@/shared/ui';

import type { GlassCardProps } from './types';
import type { PointerEvent } from 'react';

/** Glass tile with a specular highlight that follows the pointer, like light on a curved pane. */
export function GlassCard({ children, className, spectral = false }: GlassCardProps) {
  const px = useMotionValue(30);
  const py = useMotionValue(0);
  const highlight = useMotionTemplate`radial-gradient(520px circle at ${px}% ${py}%, rgb(255 255 255 / 0.09), transparent 45%)`;

  function onPointerMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    px.set(((event.clientX - rect.left) / rect.width) * 100);
    py.set(((event.clientY - rect.top) / rect.height) * 100);
  }

  return (
    <Glass
      shape="card"
      onPointerMove={onPointerMove}
      className={cn('group h-full overflow-hidden', spectral && 'spectral-edge', className)}
    >
      <m.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{ background: highlight }}
      />
      {children}
    </Glass>
  );
}
