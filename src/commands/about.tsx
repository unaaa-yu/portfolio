import type { CommandOutput } from '../types';
import { ABOUT } from '../data/about';

export function aboutCommand(): CommandOutput {
  // TODO: fill in your bio in src/data/about.ts and flesh this out
  return {
    lines: [
      { content: ABOUT.name, type: 'success' },
      { content: '─────────────────────────────────────', type: 'dim' },
      { content: ABOUT.role, type: 'info' },
      { content: '', type: 'default' },
      {
        content: ABOUT.bio || '// bio coming soon — check back later',
        type: ABOUT.bio ? 'default' : 'dim',
      },
      { content: '', type: 'default' },
      {
        content: (
          <span>
            <span className="label">location    </span>
            <span>{ABOUT.location}</span>
          </span>
        ),
        type: 'raw',
      },
      {
        content: (
          <span>
            <span className="label">seeking     </span>
            <span className="text-green">{ABOUT.seeking}</span>
          </span>
        ),
        type: 'raw',
      },
      {
        content: (
          <span>
            <span className="label">available   </span>
            <span className={ABOUT.available ? 'text-green' : 'text-red'}>
              {ABOUT.available ? '● open to opportunities' : '● not currently looking'}
            </span>
          </span>
        ),
        type: 'raw',
      },
    ],
  };
}
