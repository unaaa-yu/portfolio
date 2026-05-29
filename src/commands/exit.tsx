import type { CommandOutput } from '../types';

const ASCII = `
  ██████╗  ██████╗  ██████╗ ██████╗ ██████╗ ██╗   ██╗███████╗
  ██╔════╝ ██╔═══██╗██╔═══██╗██╔══██╗██╔══██╗╚██╗ ██╔╝██╔════╝
  ██║  ███╗██║   ██║██║   ██║██║  ██║██████╔╝ ╚████╔╝ █████╗
  ██║   ██║██║   ██║██║   ██║██║  ██║██╔══██╗  ╚██╔╝  ██╔══╝
  ╚██████╔╝╚██████╔╝╚██████╔╝██████╔╝██████╔╝   ██║   ███████╗
   ╚═════╝  ╚═════╝  ╚═════╝ ╚═════╝ ╚═════╝    ╚═╝   ╚══════╝
`.trim();

export function exitCommand(): CommandOutput {
  return {
    lines: [
      { content: '', type: 'default' },
      { content: ASCII, type: 'ascii' },
      { content: '', type: 'default' },
      { content: 'thanks for visiting  👋', type: 'success' },
      { content: 'close this tab or type any command to continue', type: 'dim' },
      { content: '', type: 'default' },
    ],
  };
}
