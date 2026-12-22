import { describe, expect, it } from 'vitest';
import { runCommand } from '../../src/apps/terminal/commands.js';
import { initialState, recall, setDraft, submit } from '../../src/apps/terminal/state.js';

describe('commands', () => {
  it('lists every command in help', () => {
    const { output } = runCommand('help');
    expect(output.map((line) => line.split(' ')[0])).toEqual(['help', 'status', 'open', 'clear']);
  });

  it('ignores case and extra spaces', () => {
    expect(runCommand('  OPEN   Mail ')).toMatchObject({ command: 'open', launch: 'mail' });
  });

  it.each(['open', 'open terminal', 'open constructor'])('launches nothing for "%s"', (input) => {
    const result = runCommand(input);
    expect(result.launch).toBeUndefined();
    expect(result.output[0]).toMatch(/^Usage: open/);
  });

  it.each(['ls', 'constructor', '__proto__', 'alert(1)', 'rm -rf /'])(
    'only reports "%s" as unknown',
    (input) => {
      const result = runCommand(input);
      expect(Object.keys(result)).toEqual(['command', 'output']);
      expect(result.command).toBeNull();
      expect(result.output[0]).toMatch(/is not a recognized command/);
    },
  );
});

describe('terminal state', () => {
  const run = (state, input) => submit(state, input, runCommand(input));

  it('adds the input and its output, and empties the prompt', () => {
    const state = run(setDraft(initialState, 'nope'), 'nope');
    expect(state.draft).toBe('');
    expect(state.lines.slice(-2).map((line) => line.kind)).toEqual(['input', 'output']);
  });

  it('clears the screen but keeps the history', () => {
    const state = run(run(initialState, 'help'), 'clear');
    expect(state.lines).toEqual([]);
    expect(state.history).toEqual(['help', 'clear']);
  });

  it('recalls earlier input and returns to an empty prompt', () => {
    const state = ['help', 'status'].reduce(run, initialState);
    const older = recall(recall(state, 1), 1);
    expect(older.draft).toBe('help');
    expect(recall(older, 1)).toBe(older);
    expect(recall(recall(older, -1), -1).draft).toBe('');
  });

  it('does not grow without limit', () => {
    const state = Array.from({ length: 150 }, () => 'help').reduce(run, initialState);
    expect(state.lines).toHaveLength(200);
    expect(state.history).toHaveLength(50);
  });
});
