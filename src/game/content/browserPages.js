/** Pages of the in-game browser. IDs and copy are listed in docs/CONTENT_REGISTER.md. */
export const HOME_URL = 'nexus://diagnostic';

export const browserPages = [
  {
    id: 'page.diagnostic',
    url: HOME_URL,
    title: 'Dashboard',
    intro: 'This service analyzes digital behavior and produces a diagnostic profile.',
    facts: [
      ['Service', 'Available'],
      ['Project', 'Discontinued'],
      ['Previous session', 'Not terminated'],
      ['Current session', 'Not started'],
    ],
  },
  {
    id: 'page.session',
    url: 'nexus://diagnostic/session',
    title: 'Session',
    intro: 'No diagnostic session has been started, so there is no report to show.',
  },
  {
    id: 'page.archive',
    url: 'nexus://archive',
    title: 'Archive',
    locked: true,
    intro: 'The archive is restricted. A diagnostic code is required.',
  },
  {
    id: 'page.admin',
    url: 'nexus://admin',
    title: 'Administrator',
    locked: true,
    intro: 'This area is restricted. Administrator access is required.',
  },
];
