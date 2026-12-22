import { terminalText } from '../../game/content/terminalText.js';

/** Apps that "open" accepts, by the name the player types. */
const OPENABLE = { browser: 'Browser', mail: 'Mail', files: 'Files' };

/**
 * The complete command set. Input is only ever looked up in this table: there
 * is no evaluation, and no access to the real system.
 *
 * Each command returns { output, clear?, launch? }.
 */
const commands = {
  help: {
    summary: 'List the available commands',
    run: () => ({
      output: Object.entries(commands).map(
        ([name, { usage = name, summary }]) => `${usage.padEnd(12)}${summary}`,
      ),
    }),
  },
  status: {
    summary: 'Show the system status',
    run: () => ({ output: terminalText.status }),
  },
  open: {
    usage: 'open <app>',
    summary: 'Open browser, mail, or files',
    run: ([target = '']) =>
      Object.hasOwn(OPENABLE, target)
        ? { output: [terminalText.opening(OPENABLE[target])], launch: target }
        : { output: [terminalText.openUsage(Object.keys(OPENABLE))] },
  },
  clear: {
    summary: 'Clear the screen',
    run: () => ({ output: [], clear: true }),
  },
};

/** `command` is null for unknown input, and undefined for an empty line. */
export function runCommand(input) {
  const [name, ...args] = input.trim().toLowerCase().split(/\s+/);
  if (!name) return { command: undefined, output: [] };
  if (!Object.hasOwn(commands, name)) {
    return { command: null, output: [terminalText.unknownCommand(name)] };
  }
  return { command: name, ...commands[name].run(args) };
}
