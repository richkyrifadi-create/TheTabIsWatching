import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NotificationManager } from '../../src/desktop/NotificationManager.js';

const first = { title: 'A', time: '23:47', body: 'first', durationMs: 1000 };
const second = { title: 'B', time: '23:47', body: 'second', durationMs: 1000 };

describe('NotificationManager', () => {
  let view;
  let manager;

  beforeEach(() => {
    vi.useFakeTimers();
    view = { show: vi.fn(), hide: vi.fn() };
    manager = new NotificationManager({ view, gapMs: 500 });
  });

  afterEach(() => vi.useRealTimers());

  const shown = () => view.show.mock.calls.map(([notification]) => notification.body);

  it('shows one notification at a time, with a gap in between', () => {
    manager.notify(first);
    manager.notify(second);
    expect(shown()).toEqual(['first']);
    vi.advanceTimersByTime(1499);
    expect(shown()).toEqual(['first']);
    vi.advanceTimersByTime(1);
    expect(shown()).toEqual(['first', 'second']);
  });

  it('keeps the gap for a notification sent right after a dismissal', () => {
    manager.notify(first);
    manager.dismiss();
    manager.notify(second);
    expect(shown()).toEqual(['first']);
    vi.advanceTimersByTime(500);
    expect(shown()).toEqual(['first', 'second']);
  });

  it('does not expire while it is held, and does after release', () => {
    manager.notify(first);
    const { onHold, onRelease } = view.show.mock.calls[0][1];
    onHold();
    vi.advanceTimersByTime(60_000);
    expect(view.hide).not.toHaveBeenCalled();
    onRelease();
    vi.advanceTimersByTime(1000);
    expect(view.hide).toHaveBeenCalledOnce();
  });

  it('ignores a dismissal when nothing is shown', () => {
    manager.dismiss();
    expect(view.hide).not.toHaveBeenCalled();
  });
});
