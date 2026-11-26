import { m, useMotionValueEvent, useScroll } from 'framer-motion';
import { useState } from 'react';

import { Glass } from '@/shared/ui';

import type { SiteHeaderProps } from './types';

/** Floating liquid-glass navigation pill, hides on scroll down and returns on scroll up. */
export function SiteHeader({ brand, items, actions }: SiteHeaderProps) {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(latest > 500 && latest > previous);
  });

  return (
    <m.header
      className="fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-4"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: hidden ? -96 : 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 30, delay: hidden ? 0 : 0.2 }}
    >
      <Glass refract shape="pill" className="w-full max-w-3xl">
        <nav
          aria-label="Primary"
          className="flex items-center justify-between gap-3 py-1.5 pr-1.5 pl-4"
        >
          <div className="flex items-center text-[15px] font-semibold tracking-[-0.02em]">
            {brand}
          </div>
          <ul className="hidden items-center md:flex">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-3.5 py-2 text-[13px] text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-0.5">{actions}</div>
        </nav>
      </Glass>
    </m.header>
  );
}
