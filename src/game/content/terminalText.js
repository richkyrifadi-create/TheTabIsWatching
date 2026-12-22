/** Terminal copy. IDs and copy are listed in docs/CONTENT_REGISTER.md. */
export const terminalText = {
  greeting: ['NEXUS OS terminal', 'Type "help" for a list of commands.'],
  status: ['Workstation       ready', 'NEXUS Diagnostic  available', 'Previous session  not terminated'],
  unknownCommand: (name) => `"${name}" is not a recognized command. Type "help" for a list.`,
  openUsage: (names) => `Usage: open <${names.join(' | ')}>`,
  opening: (title) => `Opening ${title}.`,
};
