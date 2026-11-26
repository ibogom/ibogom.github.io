import type { Profile } from '../types/profile';

/**
 * Public CV content. Deliberately excludes the phone number: the repo and site are public.
 */
export const profile: Profile = {
  name: 'Ievgen Bogomolov',
  givenName: 'Ievgen',
  familyName: 'Bogomolov',
  headline: 'Full Stack Team Lead',
  role: 'Full Stack Team Lead · React · TypeScript · NestJS',
  location: 'Riga, Latvia · working remotely worldwide',
  pitch:
    'Full stack team lead and founder. I build web products and AI agents from the first commit to production, and lead the teams that keep them there.',
  statement:
    'More than ten years of shipping products that move real money: institutional DeFi, casinos with millions of monthly visitors, insurance platforms sold under many brands. Now I also build AI agents that trade and talk to clients, and through my own company I deliver AI and CRM systems end to end. I also co-founded AnyTale, where AI illustrates children’s books.',
  summary: [
    '10+ years of software development across many languages and platforms.',
    '4+ years as a Team / Tech Lead, with teams of up to 19 engineers.',
    '5+ years in iGaming: casino, sportsbook, bingo and poker products.',
    '4+ years in white-label insurance platforms.',
    'Strong backend experience with Node.js and NestJS on SQL and NoSQL databases.',
    'Currently leading the full stack team of an institutional-grade DeFi platform, including its AI agents.',
    'Founder of an IT company delivering turnkey AI integrations and custom CRM systems.',
    'Co-founder of AnyTale (anytale.ai), an AI platform for illustrated children’s books.',
  ],
  focus: ['React', 'TypeScript', 'Node.js', 'NestJS', 'LangGraph', 'PostgreSQL', 'AWS', 'Web3'],
  domains: ['AI agents', 'DeFi & Web3', 'iGaming', 'Insurance', 'CRM systems', 'Esports'],
  stats: [
    { value: 10, suffix: '+', label: 'years shipping production software' },
    { value: 4, suffix: '+', label: 'years leading teams' },
    { value: 19, suffix: '', label: 'engineers in the largest team I led' },
    { value: 6, suffix: '–10M', label: 'monthly visits on a casino brand I helped build' },
  ],
  capabilities: [
    {
      id: 'zero-to-prod',
      title: 'Zero to production',
      summary:
        'Architect and build new products end to end: React + TypeScript frontends, NestJS services, PostgreSQL schemas and AWS infrastructure.',
      proof: 'Most recently: a DeFi client app, designed and launched from an empty repository.',
    },
    {
      id: 'lead',
      title: 'Lead and grow teams',
      summary:
        'Run teams of 5–19 engineers: technical direction, code review culture, E2E tests before manual QA, and clear communication with C-level stakeholders.',
      proof: 'Led a 19-person iGaming team and a 16-person esports team.',
    },
    {
      id: 'modernise',
      title: 'Modernise legacy systems',
      summary:
        'Plan and execute migrations without stopping delivery: SPA to SSR, Express to NestJS, sprawling folders to FSD.',
      proof: 'Moved a live US casino from a Vite SPA to Next.js SSR and its services to NestJS.',
    },
    {
      id: 'integrations',
      title: 'Hard integrations',
      summary:
        'Payment and game providers, KYC, CRM and bonus engines, headless CMS, crypto wallets: the parts where money and compliance live.',
      proof:
        'Stripe, Coinflow, PaymentIQ, KYC, Twilio, SendGrid, bonus engines, headless CMS, game providers, Web3 wallets.',
    },
    {
      id: 'ai',
      title: 'AI agents in production',
      summary:
        'Agents that do real work, built on LangGraph, Deep Agents, mem0 and A2A, plus the guardrails around them: sandboxes, firewalls and an LLM proxy with telemetry.',
      proof:
        'Shipped a trading agent, a support agent for Telegram, Slack and web, and a secure LLM harness.',
    },
    {
      id: 'turnkey',
      title: 'Turnkey delivery',
      summary:
        'Through my own IT company I take a business problem all the way to working software: discovery, design, build and support.',
      proof: 'Latest CRMs: business aviation, a video clinic and insurance companies.',
    },
  ],
  contacts: [
    {
      kind: 'email',
      label: 'ievgen.bogomolov@gmail.com',
      href: 'mailto:ievgen.bogomolov@gmail.com',
    },
    {
      kind: 'linkedin',
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/ievgen-bogomolov-971205b1/',
    },
    { kind: 'github', label: 'GitHub', href: 'https://github.com/ibogom' },
  ],
  languages: [
    { name: 'English', level: 'Highly proficient' },
    { name: 'Ukrainian', level: 'Native' },
    { name: 'Russian', level: 'Native' },
  ],
  education: {
    degree: 'Bachelor of Science',
    field: 'Information security and computer science',
    school: 'Donetsk National Technical University',
    period: '2007 — 2012',
  },
};
