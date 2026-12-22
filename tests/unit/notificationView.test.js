import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { NotificationView } from '../../src/desktop/NotificationView.js';

let finishFade;
let card;
let onFocusLost;
let view;

beforeEach(() => {
  const finished = new Promise((resolve) => {
    finishFade = resolve;
  });
  card = {
    inert: false,
    classList: { add: vi.fn() },
    contains: (element) => element === 'dismiss button',
    getAnimations: () => [{ finished }],
    remove: vi.fn(),
  };
  onFocusLost = vi.fn();
  view = new NotificationView({ element: { firstElementChild: card }, onFocusLost });
  vi.stubGlobal('document', { activeElement: null });
});

afterEach(() => vi.unstubAllGlobals());

it('stops reacting at once, and is removed only after the fade', async () => {
  view.hide();
  expect(card.inert).toBe(true);
  expect(card.classList.add).toHaveBeenCalledWith('is-leaving');
  await new Promise((resolve) => setTimeout(resolve));
  expect(card.remove).not.toHaveBeenCalled();

  finishFade();
  await vi.waitFor(() => expect(card.remove).toHaveBeenCalledOnce());
});

it('is removed without an animation, as with reduced motion', async () => {
  card.getAnimations = () => [];
  view.hide();
  await vi.waitFor(() => expect(card.remove).toHaveBeenCalledOnce());
});

it('hands over keyboard focus only when it had it', () => {
  view.hide();
  expect(onFocusLost).not.toHaveBeenCalled();
  document.activeElement = 'dismiss button';
  view.hide();
  expect(onFocusLost).toHaveBeenCalledOnce();
});
