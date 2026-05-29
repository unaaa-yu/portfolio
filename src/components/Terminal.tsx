import { useCallback, useEffect, useRef, useState } from 'react';
import type { ReactNode } from 'react';
import type { TerminalLine } from '../types';
import { COMMANDS, SUGGESTION_CHIPS } from '../commands';
import { useHistory } from '../hooks/useHistory';
import { useAutocomplete } from '../hooks/useAutocomplete';
import { LOGO } from '../data/about';
import OutputLine from './OutputLine';
import Input from './Input';

const PROMPT = 'una@portfolio:~$';

// Welcome banner shown on first load
const WELCOME: Array<{ content: ReactNode; type: TerminalLine['type'] }> = [
  {
    content: (
      <div className="logo-wrapper">
        <pre className="logo-art">{LOGO}</pre>
        <span className="sparkle sp1">✦</span>
        <span className="sparkle sp2">✧</span>
        <span className="sparkle sp3">✦</span>
        <span className="sparkle sp4">✧</span>
        <span className="sparkle sp5">★</span>
      </div>
    ),
    type: 'raw',
  },
  { content: "  welcome to una's terminal  v1.0.0", type: 'success' },
  { content: '  ─────────────────────────────────────────────────', type: 'dim' },
  { content: "  type 'help' to see available commands.", type: 'default' },
  { content: '', type: 'default' },
];

// Easter egg map — keyed by the full raw input string (lowercased)
const EASTER_EGGS: Record<string, Array<{ content: string; type: TerminalLine['type'] }>> = {
  'sudo rm -rf /': [
    { content: 'nice try 😄', type: 'error' },
  ],
  'sudo rm -rf /*': [
    { content: 'nice try 😄', type: 'error' },
  ],
  vim: [
    { content: 'opening vim...', type: 'dim' },
    { content: '', type: 'default' },
    { content: '~', type: 'dim' },
    { content: '~', type: 'dim' },
    { content: '~', type: 'dim' },
    { content: '"portfolio" 0L, 0C', type: 'dim' },
    { content: '', type: 'default' },
    { content: "you are now trapped. type  :q!  to exit. just kidding — you can't.", type: 'error' },
    { content: 'fun fact: 2 million developers have opened vim and never left 🏃', type: 'dim' },
  ],
  nano: [
    { content: 'at least you chose the right editor 😌', type: 'success' },
  ],
  ls: [
    { content: 'about.ts  projects.ts  skills.ts  contact.ts  secrets.ts', type: 'default' },
    { content: '', type: 'default' },
    { content: "try 'projects' to see what's inside 👀", type: 'dim' },
  ],
  pwd: [
    { content: '/Users/una/portfolio', type: 'default' },
  ],
  whoami: [
    { content: 'una — cs student, builder, bug magnet', type: 'success' },
  ],
};

let idCounter = 0;
const nextId = () => `l-${++idCounter}`;

function makeLines(
  items: Array<{ content: React.ReactNode; type: TerminalLine['type'] }>,
  batchOffset = 0,
): TerminalLine[] {
  return items.map((item, i) => ({
    id: nextId(),
    content: item.content,
    type: item.type,
    delay: (batchOffset + i) * 40,
  }));
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>(() =>
    makeLines(WELCOME),
  );
  const [input, setInput] = useState('');
  const [wrongCount, setWrongCount] = useState(0);

  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const { push, navigate, reset } = useHistory();
  const { complete } = useAutocomplete();

  // Scroll to bottom whenever lines change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  // Click anywhere → focus the input
  const focusInput = useCallback(() => inputRef.current?.focus(), []);

  const runCommand = useCallback(
    (raw: string) => {
      const trimmed = raw.trim();
      if (!trimmed) return;

      push(trimmed);
      reset();

      // Echo the typed command
      const echoLine: TerminalLine = {
        id: nextId(),
        content: (
          <span>
            <span className="prompt-echo">{PROMPT}</span>
            <span> {trimmed}</span>
          </span>
        ),
        type: 'command',
        delay: 0,
      };

      // ── Easter eggs ────────────────────────────────────────────────────
      const eggKey = trimmed.toLowerCase();
      if (EASTER_EGGS[eggKey]) {
        const eggLines = makeLines(EASTER_EGGS[eggKey], 0);
        setLines((prev) => [...prev, echoLine, ...eggLines]);
        setWrongCount(0);
        return;
      }

      // ── Known commands ─────────────────────────────────────────────────
      const [cmd, ...args] = trimmed.split(/\s+/);
      const handler = COMMANDS[cmd.toLowerCase()];

      if (handler) {
        const result = handler(args);
        if (result.clear) {
          setLines(makeLines(WELCOME));
        } else {
          const outLines = makeLines(result.lines, 0);
          setLines((prev) => [...prev, echoLine, ...outLines]);
        }
        setWrongCount(0);
        return;
      }

      // ── Unknown command ────────────────────────────────────────────────
      const nextWrong = wrongCount + 1;
      setWrongCount(nextWrong);

      const errorLines: Array<{ content: React.ReactNode; type: TerminalLine['type'] }> = [
        { content: `command not found: ${cmd}`, type: 'error' },
      ];
      if (nextWrong >= 3) {
        errorLines.push({ content: "did you mean: help?", type: 'dim' });
      }

      setLines((prev) => [...prev, echoLine, ...makeLines(errorLines, 0)]);
    },
    [push, reset, wrongCount],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        const value = input;
        setInput('');
        runCommand(value);
        return;
      }

      if (e.key === 'Tab') {
        e.preventDefault();
        setInput((v) => complete(v));
        return;
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        const prev = navigate('up');
        if (prev !== null) setInput(prev);
        return;
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        const next = navigate('down');
        if (next !== null) setInput(next);
        return;
      }

      // Ctrl+L → clear
      if (e.key === 'l' && e.ctrlKey) {
        e.preventDefault();
        setLines(makeLines(WELCOME));
        setInput('');
        return;
      }
    },
    [input, runCommand, complete, navigate],
  );

  return (
    <div className="screen" onClick={focusInput}>
      {/* macOS-style window chrome */}
      <div className="window">
        <div className="titlebar">
          <div className="dots">
            <span className="dot dot-red" />
            <span className="dot dot-yellow" />
            <span className="dot dot-green" />
          </div>
          <span className="titlebar-label">{PROMPT}</span>
        </div>

        {/* Scrollable output area */}
        <div className="output-area">
          {lines.map((line) => (
            <OutputLine key={line.id} line={line} />
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Live input row */}
        <div className="input-area">
          <Input
            ref={inputRef}
            value={input}
            onChange={setInput}
            onKeyDown={handleKeyDown}
            prompt={PROMPT}
          />
        </div>

        {/* Command suggestion chips */}
        <div className="chips">
          {SUGGESTION_CHIPS.map((cmd) => (
            <button
              key={cmd}
              className="chip"
              onMouseDown={(e) => {
                e.preventDefault(); // keep focus on input
                setInput('');
                runCommand(cmd);
              }}
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
