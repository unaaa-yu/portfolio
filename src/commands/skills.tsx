import type { CommandOutput } from '../types';
import { SKILL_GROUPS } from '../data/skills';

export function skillsCommand(): CommandOutput {
  return {
    lines: [
      { content: 'skills', type: 'success' },
      { content: '─────────────────────────────────────', type: 'dim' },
      ...SKILL_GROUPS.flatMap((group) => [
        {
          content: (
            <span>
              <span className="label">{group.category.padEnd(12)}</span>
              {group.skills.map((skill, i) => (
                <span
                  key={i}
                  className="skill-tag"
                  style={{ color: `var(${group.color})` }}
                >
                  {skill}
                </span>
              ))}
            </span>
          ),
          type: 'raw' as const,
        },
      ]),
    ],
  };
}
