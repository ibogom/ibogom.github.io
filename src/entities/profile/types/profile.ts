export type ContactLink = {
  kind: 'email' | 'linkedin' | 'github';
  label: string;
  href: string;
};

export type Stat = {
  value: number;
  suffix: string;
  label: string;
};

export type Capability = {
  id: string;
  title: string;
  summary: string;
  proof: string;
};

export type Language = { name: string; level: string };

export type Education = {
  degree: string;
  field: string;
  school: string;
  period: string;
};

export type Profile = {
  name: string;
  givenName: string;
  familyName: string;
  headline: string;
  role: string;
  location: string;
  pitch: string;
  /** Long sentence revealed word by word on scroll. */
  statement: string;
  summary: string[];
  focus: string[];
  domains: string[];
  stats: Stat[];
  capabilities: Capability[];
  contacts: ContactLink[];
  languages: Language[];
  education: Education;
};
