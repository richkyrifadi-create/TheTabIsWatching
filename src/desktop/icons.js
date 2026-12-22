/** Inline SVG icons. They take their color from the surrounding text. */
const svg = (body) =>
  `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;

export const icons = {
  mark: svg(
    '<path class="icon__fill" d="M3 20V7a2.5 2.5 0 0 1 2.5-2.5h6A2.5 2.5 0 0 1 13.8 6L14.7 8H18.5A2.5 2.5 0 0 1 21 10.5V20z"/><circle class="icon__solid" cx="12" cy="14" r="2.4"/>',
  ),
  nexus: svg(
    '<path class="icon__fill" d="M3 20V7a2.5 2.5 0 0 1 2.5-2.5h6A2.5 2.5 0 0 1 13.8 6L14.7 8H18.5A2.5 2.5 0 0 1 21 10.5V20z"/><circle class="icon__solid" cx="12" cy="14" r="2.4"/>',
  ),
  browser: svg(
    '<rect class="icon__fill" x="2.5" y="4" width="19" height="16" rx="2"/><path d="M2.5 9h19M10 4v5"/><path d="M6.5 13h7M6.5 16.5h4"/>',
  ),
  mail: svg(
    '<rect class="icon__fill" x="2.5" y="5" width="19" height="14" rx="2"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/>',
  ),
  files: svg(
    '<path class="icon__fill" d="M6 2.5h8.5L19 7v14.5H6z"/><path d="M14.5 2.5V7H19M9 11.5h7M9 14.5h7M9 17.5h4"/>',
  ),
  terminal: svg(
    '<rect class="icon__fill" x="2.5" y="4" width="19" height="16" rx="2"/><path d="m6.5 9 3.5 3-3.5 3M12.5 15.5h5"/>',
  ),
  folder: svg(
    '<path class="icon__fill" d="M3 19V6.5a1.5 1.5 0 0 1 1.5-1.5h5l2 2.5h8A1.5 1.5 0 0 1 21 9v10z"/>',
  ),
  lock: svg(
    '<rect class="icon__fill" x="5.5" y="10.5" width="13" height="9.5" rx="1.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
  ),
  back: svg('<path d="M19 12H5m6-6-6 6 6 6"/>'),
  forward: svg('<path d="M5 12h14m-6-6 6 6-6 6"/>'),
  home: svg('<path d="m4 11.5 8-7 8 7M6.5 10v9.5h11V10"/>'),
  minimize: svg('<path d="M6 17h12"/>'),
  close: svg('<path d="m7 7 10 10M17 7 7 17"/>'),
};
