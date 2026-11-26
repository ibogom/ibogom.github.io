import { cn } from '../lib/cn';

import type { ComponentProps } from 'react';

export function Separator({ className, ...props }: ComponentProps<'hr'>) {
  return (
    <hr
      data-slot="separator"
      className={cn('h-px w-full shrink-0 border-0 bg-border', className)}
      {...props}
    />
  );
}
