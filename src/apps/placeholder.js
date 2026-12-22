import { icons } from '../desktop/icons.js';

/** M1 stand-in for an application's content. M2 replaces each use of it. */
export function renderPlaceholder({ icon, heading, text }) {
  const element = document.createElement('div');
  element.className = 'placeholder';
  element.innerHTML = `${icons[icon]}<h2></h2><p></p>`;
  element.querySelector('h2').textContent = heading;
  element.querySelector('p').textContent = text;
  return element;
}
