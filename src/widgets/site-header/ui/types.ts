import type { ReactNode } from 'react';

export type NavItem = { href: string; label: string };

export type SiteHeaderProps = {
  brand: ReactNode;
  items: NavItem[];
  /** Right-hand slot, e.g. social links or a CTA. */
  actions?: ReactNode;
};
