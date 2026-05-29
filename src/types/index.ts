import type { ReactNode } from 'react';

export type LineType =
  | 'default'
  | 'success'
  | 'error'
  | 'info'
  | 'dim'
  | 'command'
  | 'ascii'
  | 'raw'; // raw: content is JSX, rendered as-is

export interface TerminalLine {
  id: string;
  content: ReactNode;
  type: LineType;
  delay: number; // ms stagger offset within its output batch
}

export interface CommandOutput {
  lines: Array<{ content: ReactNode; type: LineType }>;
  clear?: boolean;
}

export type CommandFn = (args: string[]) => CommandOutput;
