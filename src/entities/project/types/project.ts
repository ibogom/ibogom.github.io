export type ProjectDomain =
  | 'AI'
  | 'DeFi'
  | 'iGaming'
  | 'Insurance'
  | 'CRM'
  | 'Esports'
  | 'Enterprise';

export type Project = {
  id: string;
  title: string;
  /** Who it was for, described without naming the company. */
  client: string;
  role: string;
  period: string;
  domain: ProjectDomain;
  /** One sentence: what it is and why it mattered. */
  tagline: string;
  /** Concrete things I did, written as outcomes. */
  highlights: string[];
  stack: string[];
  /** Optional standout metric shown on the card. */
  metric?: { value: string; label: string };
  featured: boolean;
  /** Public link, only for my own products. */
  url?: string;
};
