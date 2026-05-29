export interface SkillGroup {
  category: string;
  color: string; // CSS var name, e.g. '--cyan'
  skills: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Languages',
    color: '--cyan',
    skills: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'C/C++', 'Racket'],
  },
  {
    category: 'Frontend',
    color: '--purple',
    skills: ['React', 'Vite', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    category: 'Backend',
    color: '--green',
    skills: ['FastAPI', 'Node.js', 'PostgreSQL', 'Redis', 'Alembic', 'SQLAlchemy'],
  },
  {
    category: 'AI / ML',
    color: '--orange',
    skills: ['Claude API', 'OpenAI API', 'PyTorch', 'scikit-learn', 'pgvector', 'tiktoken'],
  },
  {
    category: 'Infra',
    color: '--yellow',
    skills: ['Docker', 'Git', 'GitHub Actions', 'Vercel', 'Celery'],
  },
];
