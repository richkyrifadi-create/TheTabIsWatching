/**
 * Creates an element. Text children become text nodes, so content can never
 * turn into markup. `null` and `false` children are skipped.
 *
 * Properties: `class`, `on` (map of listeners), `html` (trusted static markup,
 * for icons), and otherwise attributes. `false` leaves an attribute out.
 */
export function el(tag, { on = {}, html, ...attributes } = {}, ...children) {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) {
    if (value === false || value == null) continue;
    element.setAttribute(name, value === true ? '' : value);
  }
  if (html) element.innerHTML = html;
  for (const [type, listener] of Object.entries(on)) element.addEventListener(type, listener);
  element.append(...children.filter((child) => child != null && child !== false));
  return element;
}
