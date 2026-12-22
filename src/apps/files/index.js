import { renderPlaceholder } from '../placeholder.js';

export const filesApp = {
  id: 'files',
  title: 'Files',
  icon: 'files',
  size: { width: 740, height: 480 },
  /** `folder` is set when Files is opened through a folder on the desktop. */
  titleFor: ({ folder }) => (folder ? `Files: ${folder}` : 'Files'),
  render: ({ folder }) =>
    renderPlaceholder({
      icon: folder ? 'nexus' : 'files',
      heading: folder ? `${folder} folder` : 'No folder open',
      text: 'Placeholder. Folders and files arrive in M2.',
    }),
};
