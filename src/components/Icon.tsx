import type { JSX } from 'preact';
import type { IconName } from '../content/types';

const PATHS: Record<IconName, JSX.Element> = {
  door: <><rect x="6" y="3" width="12" height="18" rx="1" /><circle cx="15" cy="12" r="1" /><path d="M3 21h18" /></>,
  window: <><rect x="4" y="4" width="16" height="16" rx="1" /><path d="M12 4v16M4 12h16" /></>,
  safe: <><rect x="3" y="4" width="18" height="15" rx="2" /><circle cx="12" cy="11.5" r="3.5" /><path d="M6 19v2M18 19v2" /></>,
  mailbox: <><path d="M4 9a4 4 0 0 1 8 0v9H4z" /><path d="M12 9h6a2 2 0 0 1 2 2v7h-8" /><path d="M8 18v3" /></>,
  sofa: <><path d="M5 11V8a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3" /><path d="M3 13a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v5H3z" /><path d="M5 18v2M19 18v2" /></>,
  laptop: <><rect x="5" y="5" width="14" height="10" rx="1" /><path d="M3 19h18" /></>,
  cabinet: <><rect x="5" y="3" width="14" height="16.5" rx="1.5" /><path d="M5 11.2h14M10.3 7.2h3.4M10.3 15.4h3.4M7.5 19.5V21M16.5 19.5V21" /></>,
  attic: <><path d="M4 20V10l8-6 8 6v10" /><rect x="9" y="12" width="6" height="5" /></>,
  kit: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M9 7V5h6v2M12 10.5v6M9 13.5h6" /></>,
  shield: <><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" /><path d="M10 10a2 2 0 1 1 3 1.7c-.6.4-1 .8-1 1.5" /><path d="M12 16.5v.01" /></>,
  alert: <><path d="M12 3l9.5 17h-19z" /><path d="M12 10v4M12 17v.01" /></>,
  card: <><rect x="2" y="6" width="20" height="13" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  check: <path d="M5 12.5l4.5 4.5L19 7" />,
  cross: <path d="M6 6l12 12M18 6L6 18" />,
  arrowRight: <path d="M5 12h14M13 6l6 6-6 6" />,
  arrowDown: <path d="M12 5v14M6 13l6 6 6-6" />,
  arrowLeft: <path d="M15 5l-7 7 7 7" />,
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  lock: <><rect x="4" y="10" width="16" height="11" rx="2" /><path d="M8 10V7a4 4 0 0 1 8 0v3" /></>,
  info: <><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8v.01" /></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  person: <><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" /></>,
  speaker: <><path d="M11 5L6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></>,
  stop: <rect x="6" y="6" width="12" height="12" rx="2" />,
  calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></>,
  mobile: <><rect x="6" y="2.5" width="12" height="19" rx="2.5" /><path d="M10.5 18.5h3" /></>,
  gear: <><circle cx="12" cy="12" r="6.2" /><circle cx="12" cy="12" r="2.2" /><path d="M18.6 12.0L21.8 12.0M16.7 16.7L18.9 18.9M12.0 18.6L12.0 21.8M7.3 16.7L5.1 18.9M5.4 12.0L2.2 12.0M7.3 7.3L5.1 5.1M12.0 5.4L12.0 2.2M16.7 7.3L18.9 5.1" stroke-width="3.6" stroke-linecap="butt" /></>,
  practice: <><path d="M5 4h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-8l-5 4v-4H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2" /><path d="M8.5 10.5l2.5 2.5 4.5-4.5" /></>,
  search: <><circle cx="10.5" cy="10.5" r="6.5" /><path d="M15.5 15.5L21 21" /></>,
  printer: <><path d="M7 9V3h10v6" /><rect x="3" y="9" width="18" height="8" rx="2" /><path d="M7 14h10v7H7z" /></>,
};

interface Props {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  class?: string;
}

/** Decorative icon. Always pair it with visible text, or give the parent an aria-label. */
export function Icon({ name, size = 24, strokeWidth = 1.9, class: className }: Props) {
  return (
    <svg
      class={className}
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width={strokeWidth}
      stroke-linecap="round"
      stroke-linejoin="round"
    >
      {PATHS[name]}
    </svg>
  );
}
