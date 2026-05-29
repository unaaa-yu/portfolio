import { COMMAND_NAMES } from '../commands';

export function useAutocomplete() {
  function complete(input: string): string {
    const trimmed = input.trimStart();
    if (!trimmed) return input;

    // Only complete the first token (the command name)
    const [token] = trimmed.split(' ');
    const matches = COMMAND_NAMES.filter((name) => name.startsWith(token.toLowerCase()));

    if (matches.length === 1) {
      // Single match — complete it, preserve any trailing args
      const rest = trimmed.slice(token.length);
      return matches[0] + rest;
    }

    return input; // no match or ambiguous — leave input unchanged
  }

  return { complete };
}
