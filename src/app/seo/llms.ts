import { experience } from '@/entities/experience';
import { profile } from '@/entities/profile';
import { projects } from '@/entities/project';
import { skillGroups } from '@/entities/skill';

import { SITE_URL } from '@/shared/config/site';

/** Short index following https://llmstxt.org: title, summary, then link lists. */
export function buildLlmsTxt(): string {
  const contacts = profile.contacts.map(
    (c) => `- [${c.kind === 'email' ? 'Email' : c.label}](${c.href})`,
  );
  return [
    `# ${profile.name}`,
    '',
    `> ${profile.headline} based in Riga, Latvia. ${profile.pitch}`,
    '',
    'Key facts:',
    ...profile.summary.map((line) => `- ${line}`),
    '',
    '## CV',
    '',
    `- [Full CV in Markdown](${SITE_URL}llms-full.txt): every project, role, skill and contact in one file`,
    `- [Website](${SITE_URL}): the interactive version of the same CV`,
    '',
    '## Contact',
    '',
    ...contacts,
    '',
    '## Optional',
    '',
    `- [Sitemap](${SITE_URL}sitemap.xml)`,
    '',
  ].join('\n');
}

/** Complete CV as Markdown, generated from the same data the site renders. */
export function buildLlmsFullTxt(): string {
  const lines: string[] = [
    `# ${profile.name} — ${profile.headline}`,
    '',
    `> ${profile.pitch}`,
    '',
    `Location: ${profile.location}`,
    `Domains: ${profile.domains.join(', ')}`,
    `Core stack: ${profile.focus.join(', ')}`,
    '',
    '## Summary',
    '',
    ...profile.summary.map((line) => `- ${line}`),
    '',
    'Note: employers are described by type rather than name, by design.',
    '',
    '## What I do',
    '',
  ];
  for (const capability of profile.capabilities) {
    lines.push(
      `### ${capability.title}`,
      '',
      capability.summary,
      '',
      `Evidence: ${capability.proof}`,
      '',
    );
  }
  lines.push('## Projects', '');
  for (const project of projects) {
    lines.push(
      `### ${project.title} (${project.period})`,
      '',
      `For: ${project.client}. Role: ${project.role}. Domain: ${project.domain}.`,
      '',
      project.tagline,
      '',
      ...project.highlights.map((h) => `- ${h}`),
      '',
      `Stack: ${project.stack.join(', ')}`,
      '',
    );
  }
  lines.push('## Experience', '');
  for (const job of experience) {
    lines.push(
      `### ${job.role}, ${job.organisation} — ${job.periodLabel ?? `${job.start} to ${job.end}`} (${job.location})`,
      '',
      job.impact + (job.teamSize ? ` Team size: ${job.teamSize}.` : ''),
      '',
      `Stack: ${job.stack.join(', ')}`,
      '',
    );
  }
  lines.push('## Skills', '');
  for (const group of skillGroups) lines.push(`- ${group.title}: ${group.skills.join(', ')}`);
  lines.push(
    '',
    '## Languages',
    '',
    ...profile.languages.map((l) => `- ${l.name}: ${l.level}`),
    '',
    '## Education',
    '',
    `- ${profile.education.degree}, ${profile.education.field}. ${profile.education.school}, ${profile.education.period}.`,
    '',
    '## Contact',
    '',
    ...profile.contacts.map((c) => `- ${c.kind}: ${c.href.replace('mailto:', '')}`),
    '',
  );
  return lines.join('\n');
}
