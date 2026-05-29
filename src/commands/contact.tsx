import type { CommandOutput } from '../types';
import { CONTACT } from '../data/contact';

export function contactCommand(): CommandOutput {
  const rows: Array<[string, string, string]> = [
    ['email', CONTACT.email, `mailto:${CONTACT.email}`],
    ['github', CONTACT.github, `https://${CONTACT.github}`],
    ['linkedin', CONTACT.linkedin, `https://${CONTACT.linkedin}`],
    ...(CONTACT.twitter ? [['twitter', CONTACT.twitter, `https://${CONTACT.twitter}`] as [string, string, string]] : []),
  ];

  return {
    lines: [
      { content: 'contact', type: 'success' },
      { content: '─────────────────────────────────────', type: 'dim' },
      ...rows.map(([label, display, href]) => ({
        content: (
          <span>
            <span className="label">{label.padEnd(12)}</span>
            <a href={href} target="_blank" rel="noreferrer" className="link">
              {display}
            </a>
          </span>
        ),
        type: 'raw' as const,
      })),
      { content: '', type: 'default' },
      { content: '// links are clickable', type: 'dim' },
    ],
  };
}
