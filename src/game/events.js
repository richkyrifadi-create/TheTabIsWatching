/**
 * Events that applications send to the game. They describe actions inside the
 * game window only. Nothing counts or judges them yet: that is M3 and M4.
 */
export const GameEvents = Object.freeze({
  /** { appId } */
  APP_OPENED: 'app:opened',
  /** { appId, params } A request by one app to open another. */
  APP_LAUNCH_REQUESTED: 'app:launch-requested',
  /** { url } */
  PAGE_VISITED: 'browser:page-visited',
  /** { url } */
  PAGE_ACCESS_DENIED: 'browser:access-denied',
  /** { messageId } */
  MESSAGE_OPENED: 'mail:message-opened',
  /** { entryId } */
  ENTRY_OPENED: 'files:entry-opened',
  /** { entryId } */
  ENTRY_ACCESS_DENIED: 'files:access-denied',
  /** { command } The name of a known command, or null. Never the typed text. */
  COMMAND_RUN: 'terminal:command-run',
});
