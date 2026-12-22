import { expect, it, vi } from 'vitest';
import { createEventBus } from '../../src/utils/eventBus.js';

it('delivers the payload to subscribers of that event only', () => {
  const bus = createEventBus();
  const handler = vi.fn();
  const other = vi.fn();
  bus.on('a', handler);
  bus.on('b', other);
  bus.emit('a', 42);
  expect(handler).toHaveBeenCalledExactlyOnceWith(42);
  expect(other).not.toHaveBeenCalled();
});

it('stops delivering after unsubscribing', () => {
  const bus = createEventBus();
  const handler = vi.fn();
  bus.on('a', handler)();
  bus.emit('a');
  expect(handler).not.toHaveBeenCalled();
});
