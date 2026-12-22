import { mailMessages } from '../../game/content/mailMessages.js';

export const initialState = { selectedId: null, readIds: [] };

export const findMessage = (id) => mailMessages.find((message) => message.id === id) ?? null;

export const isUnread = ({ readIds }, id) => !readIds.includes(id);

export function openMessage(state, id) {
  if (!findMessage(id) || state.selectedId === id) return state;
  const readIds = isUnread(state, id) ? [...state.readIds, id] : state.readIds;
  return { selectedId: id, readIds };
}
