import { cva } from 'class-variance-authority';

import { cn } from '../lib/cn';
import { useLiquidGlass } from '../lib/glassify';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

export const glassVariants = cva('liquid-glass', {
  variants: {
    shape: {
      panel: 'rounded-[28px]',
      card: 'rounded-[22px]',
      pill: 'rounded-full',
    },
    tone: {
      clear: '',
      tinted: 'liquid-glass-tinted',
    },
  },
  defaultVariants: { shape: 'panel', tone: 'clear' },
});

export type GlassProps = ComponentProps<'div'> &
  VariantProps<typeof glassVariants> & {
    /** Use GlassiFy's refraction where supported. Keep it for a few hero surfaces: it is GPU-heavy. */
    refract?: boolean;
  };

/**
 * Liquid glass surface. Everywhere: blurred, saturated backdrop with a specular rim. In Chromium,
 * `refract` adds GlassiFy's SVG displacement so the content behind actually bends.
 */
export function Glass({ className, shape, tone, refract = false, ...props }: GlassProps) {
  const liquid = useLiquidGlass();
  return (
    <div
      data-slot="glass"
      className={cn(glassVariants({ shape, tone }), refract && liquid && 'glassify', className)}
      {...props}
    />
  );
}
