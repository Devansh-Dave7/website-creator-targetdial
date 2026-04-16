// SVG symbol bodies (inner markup only, no <svg> wrapper).
// Rendered once into a hidden <svg><defs> block at the top of the output,
// then referenced via <svg><use href="#icon-{name}"/></svg>.
export const ICONS: Record<string, string> = {
  lock: `<path d="M7 10V7a5 5 0 0 1 10 0v3" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/><rect x="4" y="10" width="16" height="11" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="12" cy="15" r="1.2" fill="currentColor"/>`,
  briefcase: `<rect x="3" y="7" width="18" height="13" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  home: `<path d="M3 11 12 3l9 8v9a2 2 0 0 1-2 2h-4v-6h-6v6H5a2 2 0 0 1-2-2v-9z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>`,
  sparkles: `<path d="M12 3l1.8 4.8L18.6 9.6l-4.8 1.8L12 16.2l-1.8-4.8L5.4 9.6l4.8-1.8L12 3z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15zM5 15l.6 1.6L7.2 17l-1.6.6L5 19l-.6-1.4L2.8 17l1.6-.6L5 15z" fill="currentColor"/>`,
  "shield-check": `<path d="M12 3l8 3v5c0 5-3.4 8.8-8 10-4.6-1.2-8-5-8-10V6l8-3z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/><path d="M8.5 12l2.5 2.5 4.5-5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  shield: `<path d="M12 3l8 3v5c0 5-3.4 8.8-8 10-4.6-1.2-8-5-8-10V6l8-3z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/><circle cx="12" cy="12" r="2" fill="currentColor"/>`,
  "map-pin": `<path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/><circle cx="12" cy="9" r="2.5" stroke="currentColor" stroke-width="1.5" fill="none"/>`,
  calendar: `<rect x="3.5" y="5" width="17" height="16" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M3.5 10h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>`,
  clock: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M12 7v5l3.5 2.5" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  phone: `<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 6a2 2 0 0 1 2-2z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>`,
  mail: `<rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M3 7l9 7 9-7" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  user: `<circle cx="12" cy="8" r="4" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  star: `<path d="M12 3l2.6 5.8 6.4.6-4.8 4.2 1.4 6.2L12 16.8 6.4 19.8l1.4-6.2L3 9.4l6.4-.6L12 3z" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>`,
  award: `<circle cx="12" cy="9" r="5" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M9 13l-2 8 5-3 5 3-2-8" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round"/>`,
  arrow: `<path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  facebook: `<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z" fill="currentColor"/>`,
  instagram: `<rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.5" fill="none"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>`,
  linkedin: `<rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M7 10v7M7 7.5a1 1 0 1 0 0-.1M11 17v-4a2.5 2.5 0 0 1 5 0v4M11 10v7" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linecap="round"/>`,
  compass: `<circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M8 16l3-7 5 3-3 7-5-3zM12 3v2M12 19v2M3 12h2M19 12h2" stroke="currentColor" stroke-width="1.5" fill="none" stroke-linejoin="round" stroke-linecap="round"/>`
};

export const ICON_NAMES = Object.keys(ICONS);

export function renderSymbolDefs(): string {
  const symbols = Object.entries(ICONS)
    .map(
      ([name, body]) =>
        `<symbol id="icon-${name}" viewBox="0 0 24 24">${body}</symbol>`
    )
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute;width:0;height:0;overflow:hidden" aria-hidden="true"><defs>${symbols}</defs></svg>`;
}
