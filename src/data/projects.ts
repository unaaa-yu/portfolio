export interface Project {
  id: number;
  name: string;
  tagline: string;
  description: string;
  stack: string[];
  link?: string;
  repo?: string;
  highlights: string[];
}

export const PROJECTS: Project[] = [
  {
    id: 1,
    name: 'RAG Note App',
    tagline: 'PDF Q&A tool powered by pgvector + Claude',
    description:
      'Full-stack RAG application that lets users upload PDFs and ask natural-language questions. ' +
      'Chunks documents with tiktoken, embeds with OpenAI text-embedding-3-small (512-dim Matryoshka), ' +
      'stores vectors in pgvector with an HNSW index, and answers via Claude.',
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'pgvector', 'OpenAI', 'Claude', 'React', 'TypeScript'],
    repo: 'github.com/una/rag-note-app',
    highlights: [
      'Sliding-window chunker (500 tok / 100 tok overlap) using tiktoken cl100k_base',
      'HNSW cosine-similarity index — sub-5ms retrieval on 10k chunks',
      'Multi-document RAG: search across selected docs in one SQL query',
      'React frontend with drag-and-drop upload + live processing status polling',
    ],
  },
  {
    id: 2,
    name: 'AI Code Review Bot',
    tagline: 'GitHub App that auto-reviews PRs with Claude',
    description:
      'GitHub App that listens for PR webhooks, queues a Celery task, fetches the diff, ' +
      'sends it to Claude for structured review, and posts line comments back to GitHub — ' +
      'all in one batched review API call.',
    stack: ['Python', 'FastAPI', 'Celery', 'Redis', 'PostgreSQL', 'Claude', 'PyGithub', 'Docker'],
    repo: 'github.com/una/code-review-bot',
    highlights: [
      'HMAC-SHA256 webhook signature verification (constant-time compare)',
      'Celery task queue with Redis broker — durable async processing',
      'Batched GitHub review API: all comments in one create_review() call',
      'Pydantic schema validation on Claude output to catch hallucinated fields',
    ],
  },
  {
    id: 3,
    name: 'PharmaCare',
    tagline: 'Medical care plan generator with ML risk scoring',
    description:
      'FastAPI service that generates structured medication care plans via Claude, ' +
      'augmented with a PyTorch MLP for patient risk stratification and a TF-IDF ' +
      'drug-drug interaction scorer for fuzzy medication name matching.',
    stack: ['Python', 'FastAPI', 'PyTorch', 'scikit-learn', 'Claude', 'PostgreSQL'],
    repo: 'github.com/una/pharmcare',
    highlights: [
      '3-layer MLP (6→32→16→3) with MC Dropout for calibrated risk confidence',
      'TF-IDF character n-gram DDI scorer for fuzzy drug name matching',
      'Trained on 800 synthetic patients with domain-biased feature distributions',
      'REST API returns risk level + drug interaction warnings alongside LLM plan',
    ],
  },
  {
    id: 4,
    name: 'AI Code Review CLI',
    tagline: 'CLI tool: PR URL → Markdown review report',
    description:
      'Python CLI built with Click that pulls a GitHub PR diff, sends each file ' +
      'to Claude for structured JSON review, validates with Pydantic, and renders ' +
      'a Markdown report with severity-sorted issues.',
    stack: ['Python', 'Click', 'httpx', 'Claude', 'Pydantic'],
    repo: 'github.com/una/code-review-cli',
    highlights: [
      'One Claude call per file — avoids context dilution on large PRs',
      'Tab autocomplete and arrow-key command history (Click + readline)',
      'Pydantic validates Claude JSON output; unknown severity values normalised',
      'pip install -e . — works as a standalone terminal tool',
    ],
  },
];
