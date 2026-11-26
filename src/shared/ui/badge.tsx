import { cva } from 'class-variance-authority';

import { cn } from '../lib/cn';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

export const badgeVariants = cva(
  'inline-flex w-fit shrink-0 items-center justify-center rounded-full px-3 py-1 text-[13px] font-medium tracking-[-0.005em] whitespace-nowrap',
  {
    variants: {
      variant: {
        default: 'bg-white/[0.08] text-foreground',
        outline: 'text-muted-foreground shadow-[inset_0_0_0_1px_var(--color-border)]',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);

export type BadgeProps = ComponentProps<'span'> & VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span data-slot="badge" className={cn(badgeVariants({ variant }), className)} {...props} />
  );
}
