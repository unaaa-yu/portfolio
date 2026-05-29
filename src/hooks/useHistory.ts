import { useRef, useState } from 'react';

const MAX_HISTORY = 100;

export function useHistory() {
  const history = useRef<string[]>([]);
  const [cursor, setCursor] = useState(-1); // -1 = at live input

  function push(cmd: string) {
    if (cmd.trim() && cmd !== history.current[0]) {
      history.current = [cmd, ...history.current].slice(0, MAX_HISTORY);
    }
    setCursor(-1);
  }

  // Returns the command string to populate the input with, or null to keep current input.
  function navigate(direction: 'up' | 'down'): string | null {
    const len = history.current.length;
    if (len === 0) return null;

    if (direction === 'up') {
      const next = Math.min(cursor + 1, len - 1);
      setCursor(next);
      return history.current[next];
    } else {
      if (cursor <= 0) {
        setCursor(-1);
        return ''; // back to empty live input
      }
      const next = cursor - 1;
      setCursor(next);
      return history.current[next];
    }
  }

  function reset() {
    setCursor(-1);
  }

  return { push, navigate, reset };
}
