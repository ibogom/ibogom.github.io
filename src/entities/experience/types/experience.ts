export type Experience = {
  id: string;
  /** What kind of organisation it was. Company names are left out on purpose. */
  organisation: string;
  role: string;
  start: string;
  end: string;
  /** Overrides "start – end" when the role has no fixed dates. */
  periodLabel?: string;
  location: string;
  /** The value I brought, in one or two sentences. */
  impact: string;
  teamSize?: string;
  stack: string[];
};
