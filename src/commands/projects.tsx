import type { CommandOutput } from '../types';
import { PROJECTS } from '../data/projects';

function listView(): CommandOutput {
  return {
    lines: [
      { content: 'projects', type: 'success' },
      { content: '─────────────────────────────────────', type: 'dim' },
      ...PROJECTS.map((p) => ({
        content: (
          <span>
            <span className="text-dim">[{p.id}]  </span>
            <span className="cmd-name">{p.name.padEnd(22)}</span>
            <span className="text-dim">{p.tagline}</span>
          </span>
        ),
        type: 'raw' as const,
      })),
      { content: '', type: 'default' },
      { content: 'run  project <id>  for details', type: 'dim' },
    ],
  };
}

function detailView(id: number): CommandOutput {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) {
    return {
      lines: [
        {
          content: `project ${id} not found. run 'projects' to see all.`,
          type: 'error',
        },
      ],
    };
  }

  return {
    lines: [
      {
        content: (
          <span>
            <span className="text-green">[{p.id}] </span>
            <span className="cmd-name">{p.name}</span>
          </span>
        ),
        type: 'raw',
      },
      { content: '─────────────────────────────────────', type: 'dim' },
      { content: p.tagline, type: 'info' },
      { content: '', type: 'default' },
      { content: p.description, type: 'default' },
      { content: '', type: 'default' },
      {
        content: (
          <span>
            <span className="label">stack  </span>
            {p.stack.map((tag, i) => (
              <span key={i} className="tag">{tag}</span>
            ))}
          </span>
        ),
        type: 'raw',
      },
      { content: '', type: 'default' },
      { content: 'highlights', type: 'success' },
      ...p.highlights.map((h) => ({
        content: (
          <span>
            <span className="text-green">  ▸ </span>
            <span>{h}</span>
          </span>
        ),
        type: 'raw' as const,
      })),
      { content: '', type: 'default' },
      ...(p.repo
        ? [
            {
              content: (
                <span>
                  <span className="label">repo  </span>
                  <a
                    href={`https://${p.repo}`}
                    target="_blank"
                    rel="noreferrer"
                    className="link"
                  >
                    {p.repo}
                  </a>
                </span>
              ),
              type: 'raw' as const,
            },
          ]
        : []),
    ],
  };
}

export function projectsCommand(args: string[]): CommandOutput {
  if (args.length > 0) {
    const id = parseInt(args[0], 10);
    if (isNaN(id)) {
      return {
        lines: [
          { content: `usage: project <id>  (e.g. project 1)`, type: 'error' },
        ],
      };
    }
    return detailView(id);
  }
  return listView();
}
