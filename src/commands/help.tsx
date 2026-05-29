import type { CommandOutput } from '../types';

const ENTRIES: Array<{ cmd: string; desc: string }> = [
  { cmd: 'about',      desc: 'who am i' },
  { cmd: 'projects',   desc: 'list projects  |  project <id> for details' },
  { cmd: 'skills',     desc: 'tech stack grouped by category' },
  { cmd: 'contact',    desc: 'get in touch' },
  { cmd: 'help',       desc: 'show this message' },
  { cmd: 'clear',      desc: 'clear the terminal' },
  { cmd: 'exit',       desc: 'goodbye' },
];

export function helpCommand(): CommandOutput {
  return {
    lines: [
      { content: 'available commands', type: 'success' },
      { content: '─────────────────────────────────────', type: 'dim' },
      ...ENTRIES.map(({ cmd, desc }) => ({
        content: (
          <span>
            <span className="cmd-name">{cmd.padEnd(14)}</span>
            <span className="text-dim">{desc}</span>
          </span>
        ),
        type: 'raw' as const,
      })),
      { content: '', type: 'default' },
      { content: 'tip: use Tab to autocomplete, ↑↓ for command history', type: 'dim' },
    ],
  };
}
