/** Inbox, newest first. IDs and copy are listed in docs/CONTENT_REGISTER.md. */
export const mailMessages = [
  {
    id: 'mail.session-restored',
    from: 'NEXUS System',
    subject: 'Session restored',
    time: '23:47',
    body: [
      'This workstation was restored from its last saved state.',
      'The previous session ended without a sign-out. No action is required.',
      'This is an automated message. Replies are not monitored.',
    ],
  },
  {
    id: 'mail.diagnostic-available',
    from: 'NEXUS System',
    subject: 'NEXUS Diagnostic is available',
    time: '23:46',
    body: [
      'NEXUS Diagnostic can be opened from its shortcut in the NEXUS folder.',
      'It observes only what is done on this workstation.',
      'This is an automated message. Replies are not monitored.',
    ],
  },
  {
    id: 'mail.project-discontinued',
    from: 'NEXUS System',
    subject: 'Project status: discontinued',
    time: '23:31',
    body: [
      'NEXUS Diagnostic has been discontinued. Its environment remains accessible.',
      'The archive and the administrator area are restricted.',
      'This is an automated message. Replies are not monitored.',
    ],
  },
];
