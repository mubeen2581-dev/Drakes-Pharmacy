/** Line icons on a 24px grid. Stroke-based so they inherit colour and weight from CSS. */
const paths = {
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevronDown: <path d="m6 9 6 6 6-6" />,
  chevronLeft: <path d="m15 6-6 6 6 6" />,
  chevronRight: <path d="m9 6 6 6-6 6" />,
  pause: <path d="M9 6v12M15 6v12" />,
  play: <path d="M8 5.5v13l10-6.5z" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  phone: <path d="M7.2 3.5h-2a1.5 1.5 0 0 0-1.5 1.6 16 16 0 0 0 15.2 15.2 1.5 1.5 0 0 0 1.6-1.5v-2a1.5 1.5 0 0 0-1.2-1.5l-3-.6a1.5 1.5 0 0 0-1.4.4l-1.4 1.4a12 12 0 0 1-5-5l1.4-1.4a1.5 1.5 0 0 0 .4-1.4l-.6-3a1.5 1.5 0 0 0-1.5-1.2z" />,
  mail: <><rect x="3.5" y="5.5" width="17" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  pin: <><path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z" /><circle cx="12" cy="10" r="2.3" /></>,
  clock: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  user: <><circle cx="12" cy="8" r="3.8" /><path d="M4.5 20a7.5 7.5 0 0 1 15 0" /></>,
  rx: <><path d="M7 20V4h5a4 4 0 0 1 0 8H7M11 12l7 8M18 13l-5 7" /></>,
  repeat: <><path d="M4 11a7 7 0 0 1 12-4.9L18 8M18 4v4h-4" /><path d="M20 13a7 7 0 0 1-12 4.9L6 16M6 20v-4h4" /></>,
  truck: <><path d="M3 6.5h10.5v10H3zM13.5 10h4l3 3.5v3h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></>,
  store: <><path d="M4 9.5 5.5 4h13L20 9.5M4 9.5h16M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0M5.5 12v8h13v-8" /><path d="M10 20v-4.5h4V20" /></>,
  cross: <path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6z" />,
  nhs: <><path d="M12 3.5 4.5 6.5v5.5c0 4.4 3.2 7.6 7.5 9 4.3-1.4 7.5-4.6 7.5-9V6.5z" /><path d="M12 9v6M9 12h6" /></>,
  plane: <path d="M10.5 13.5 4 16l-1-1.5 5.5-4.5L8 5l1.5-1 4 5.5 5-4.5a1.5 1.5 0 0 1 2 2l-4.5 5 5.5 4-1 1.5-5.5-.5L13 21l-1.5-.5z" />,
  globe: <><circle cx="12" cy="12" r="8.5" /><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z" /></>,
  syringe: <path d="m17 3 4 4M19 5l-3 3M14.5 5.5l4 4M16.5 7.5 8 16l-3 .5L4.5 19.5M8 16l-.5-3L16 4.5M10 10.5l2 2M12 8.5l2 2" />,
  scale: <><rect x="3.5" y="3.5" width="17" height="17" rx="4" /><path d="M8 9a5.6 5.6 0 0 1 8 0l-2.5 2.6a2 2 0 0 0-3 0z" /></>,
  male: <><circle cx="10" cy="14" r="5.5" /><path d="M14 10l6-6M15 4h5v5" /></>,
  female: <><circle cx="12" cy="9" r="5.5" /><path d="M12 14.5V21M9 18h6" /></>,
  shield: <><path d="M12 3.5 4.5 6.5v5.5c0 4.4 3.2 7.6 7.5 9 4.3-1.4 7.5-4.6 7.5-9V6.5z" /><path d="m9 12 2 2 4-4" /></>,
  drop: <path d="M12 3.5s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" />,
  heart: <><path d="M12 20s-8-4.7-8-10.6A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.4C20 15.3 12 20 12 20z" /><path d="M7 12h3l1-2 2 4 1-2h3" /></>,
  leaf: <><path d="M5 19c0-8 5-13.5 14-14-0.5 9-6 14-14 14z" /><path d="M5 19 13 11" /></>,
  pill: <><rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)" /><path d="m9.5 9.5 5 5" /></>,
  clipboard: <><rect x="5" y="4.5" width="14" height="16" rx="2" /><path d="M9 4.5V3h6v1.5M8.5 10h7M8.5 13.5h7M8.5 17h4" /></>,
  chat: <path d="M4.5 18.5V6.5a2 2 0 0 1 2-2h11a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H8.5z" />,
  star: <path d="m12 3.8 2.5 5.1 5.6.8-4 4 .9 5.6-5-2.6-5 2.6.9-5.6-4-4 5.6-.8z" />,
  moon: <path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" />,
  mountain: <path d="m3 19 6.5-11 4 6.5 2-3L21 19z" />,
  bug: <><ellipse cx="12" cy="13.5" rx="4" ry="5.5" /><path d="M12 8V5M9.5 6 8 4M14.5 6 16 4M8 12H4M20 12h-4M8 16l-3 2M16 16l3 2" /></>,
  skin: <><circle cx="8" cy="9" r="2" /><circle cx="15.5" cy="8" r="1.5" /><circle cx="14" cy="15" r="2.5" /><circle cx="7.5" cy="16" r="1" /></>,
  ear: <path d="M7 9a5 5 0 0 1 10 0c0 3-3 4-3 7a3 3 0 0 1-6 .5M10 9.5a2 2 0 0 1 4 0" />,
  nose: <path d="M12 3.5c-1 4-3.5 8-4.5 11a2.5 2.5 0 0 0 2.5 3h4a2.5 2.5 0 0 0 2.5-3c-1-3-3.5-7-4.5-11zM9 20.5h6" />,
  throat: <><path d="M8 3.5c0 5 1 7 1 10v7M16 3.5c0 5-1 7-1 10v7" /><path d="M10.5 9.5h3" /></>,
  eye: <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z" /><circle cx="12" cy="12" r="3" /></>,
  lungs: <path d="M12 4v8M12 9l-3 2M12 9l3 2M9 7.5C6 7.5 4 12 4 16.5c0 2 1.5 3 3 3s2-1 2-3zM15 7.5c3 0 5 4.5 5 9 0 2-1.5 3-3 3s-2-1-2-3z" />,
  head: <path d="M14 20.5v-3h2.5a1.5 1.5 0 0 0 1.5-1.5v-2.5l1.5-.5-1.5-3A6.5 6.5 0 1 0 8 15.5v5" />,
  tooth: <path d="M7.5 4C5 4 4 6 4.5 8.5c.5 2.5 1.5 4 1.5 6.5 0 3 1 5 2 5s1.5-1.5 2-4c.3-1.2 1-2 2-2s1.7.8 2 2c.5 2.5 1 4 2 4s2-2 2-5c0-2.5 1-4 1.5-6.5C20 6 19 4 16.5 4c-2 0-2.5 1-4.5 1S9.5 4 7.5 4z" />,
  file: <><path d="M6 3.5h8l4 4v13H6z" /><path d="M14 3.5v4h4M9 12h6M9 15.5h6" /></>,
  card: <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18M7 15h3" /></>,
  info: <><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></>,
  alert: <><path d="M12 4 2.5 20h19z" /><path d="M12 10v4.5M12 17.5h.01" /></>,
  access: <><circle cx="12" cy="4.8" r="1.6" /><path d="M5 8.5c2.3.7 4.6 1 7 1s4.7-.3 7-1M12 9.5v4.5l-3 6.5M12 14l3 6.5" /></>,
};

export function Icon({ name, className, title }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`icon ${className || ""}`}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title && <title>{title}</title>}
      {paths[name] || paths.cross}
    </svg>
  );
}
