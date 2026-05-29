import type { CommandFn, CommandOutput } from '../types';
import { helpCommand } from './help';
import { aboutCommand } from './about';
import { projectsCommand } from './projects';
import { skillsCommand } from './skills';
import { contactCommand } from './contact';
import { exitCommand } from './exit';

function clearCommand(): CommandOutput {
  return { lines: [], clear: true };
}

export const COMMANDS: Record<string, CommandFn> = {
  help: helpCommand,
  about: aboutCommand,
  projects: projectsCommand,
  project: projectsCommand,  // alias: `project 1` works the same as `projects 1`
  skills: skillsCommand,
  contact: contactCommand,
  clear: clearCommand,
  exit: exitCommand,
};

export const COMMAND_NAMES = [
  'help', 'about', 'projects', 'skills', 'contact', 'clear', 'exit',
];

// Chip suggestions shown below the input bar
export const SUGGESTION_CHIPS = ['help', 'about', 'projects', 'skills', 'contact'];
