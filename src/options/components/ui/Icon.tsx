import React from "react";

export type IconName =
  | "home"
  | "chart"
  | "users"
  | "sliders"
  | "keyboard"
  | "book"
  | "history"
  | "plus"
  | "edit"
  | "trash"
  | "grip"
  | "copy"
  | "download"
  | "upload"
  | "refresh"
  | "sun"
  | "moon"
  | "monitor"
  | "check"
  | "alert"
  | "info"
  | "x"
  | "chevronDown"
  | "chevronLeft"
  | "chevronRight"
  | "external"
  | "star"
  | "target"
  | "flame"
  | "trophy"
  | "sparkles"
  | "arrowRight"
  | "arrowUpRight"
  | "play"
  | "save"
  | "globe"
  | "eye"
  | "eyeOff"
  | "leaf"
  | "lock"
  | "search"
  | "menu"
  | "layers";

const paths: Record<IconName, React.ReactNode> = {
  home: (
    <>
      <path d="M3 10.8 12 3.5l9 7.3" />
      <path d="M5.5 9.6V20.5h13V9.6" />
    </>
  ),
  chart: (
    <>
      <path d="M5 20v-8" />
      <path d="M12 20V4" />
      <path d="M19 20v-5" />
      <path d="M3 20h18" />
    </>
  ),
  users: (
    <>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 5.4a3 3 0 0 1 0 5.9" />
      <path d="M17.2 14.3c2.2.7 3.8 2.7 3.8 5.2" />
    </>
  ),
  sliders: (
    <>
      <path d="M4 7h9" />
      <path d="M18 7h2" />
      <path d="M4 17h4" />
      <path d="M13 17h7" />
      <circle cx="15.5" cy="7" r="2.2" />
      <circle cx="10.5" cy="17" r="2.2" />
    </>
  ),
  keyboard: (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M6 13.5h.01M9.5 13.5h.01M13 13.5h.01M16.5 13.5h.01" />
      <path d="M8 16h8" />
    </>
  ),
  book: (
    <>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v18H6.5A2.5 2.5 0 0 1 4 18.5z" />
      <path d="M4 18.5V5.5" />
      <path d="M8 7h8" />
    </>
  ),
  history: (
    <>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
      <path d="M3.5 3.5V9H9" />
      <path d="M12 8v4.2l3 1.8" />
    </>
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  edit: (
    <>
      <path d="M4 20h4l10.5-10.5-4-4L4 16z" />
      <path d="M14.5 5.5l4 4" />
    </>
  ),
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9.5 7V4h5v3" />
      <path d="M6.5 7l1 13h9l1-13" />
      <path d="M10.5 11v5M13.5 11v5" />
    </>
  ),
  grip: (
    <>
      <path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" />
    </>
  ),
  copy: (
    <>
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V5a2 2 0 0 1 2-2h8" />
    </>
  ),
  download: (
    <>
      <path d="M12 3v12" />
      <path d="M7 10.5l5 5 5-5" />
      <path d="M4 21h16" />
    </>
  ),
  upload: (
    <>
      <path d="M12 21V9" />
      <path d="M7 13.5l5-5 5 5" />
      <path d="M4 3h16" />
    </>
  ),
  refresh: (
    <>
      <path d="M20 12a8 8 0 1 1-2.3-5.6" />
      <path d="M20 3v5h-5" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" />
    </>
  ),
  moon: <path d="M20.5 14.6A8.6 8.6 0 0 1 9.4 3.5a8.6 8.6 0 1 0 11.1 11.1z" />,
  monitor: (
    <>
      <rect x="3" y="4" width="18" height="12.5" rx="2" />
      <path d="M8.5 20.5h7" />
      <path d="M12 16.5v4" />
    </>
  ),
  check: <path d="M5 12.5l4.5 4.5L19.5 7" />,
  alert: (
    <>
      <path d="M12 3.5 21 20H3z" />
      <path d="M12 9.5v4.5" />
      <path d="M12 17h.01" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5.5" />
      <path d="M12 7.8h.01" />
    </>
  ),
  x: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </>
  ),
  chevronDown: <path d="M6 9l6 6 6-6" />,
  chevronLeft: <path d="M15 5.5 8.5 12l6.5 6.5" />,
  chevronRight: <path d="M9 5.5 15.5 12 9 18.5" />,
  external: (
    <>
      <path d="M14 4h6v6" />
      <path d="M20 4l-9.5 9.5" />
      <path d="M18 14.5V19a1.5 1.5 0 0 1-1.5 1.5H5A1.5 1.5 0 0 1 3.5 19V7.5A1.5 1.5 0 0 1 5 6h4.5" />
    </>
  ),
  star: <path d="M12 3.5l2.6 5.5 5.9.8-4.3 4.2 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.8l5.9-.8z" />,
  target: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="12" cy="12" r="1" />
    </>
  ),
  flame: (
    <path d="M12 3s5.5 4.6 5.5 9.2a5.5 5.5 0 0 1-11 0c0-1.6.6-3 1.4-4.1-.1 1.5.6 2.6 1.7 2.9.2-2.4.8-4.6 2.4-6z" />
  ),
  trophy: (
    <>
      <path d="M8 4h8v4.5a4 4 0 0 1-8 0z" />
      <path d="M8 5.5H5a3 3 0 0 0 3 4" />
      <path d="M16 5.5h3a3 3 0 0 1-3 4" />
      <path d="M12 12.5V17" />
      <path d="M8.5 21h7" />
      <path d="M9.5 17h5" />
    </>
  ),
  sparkles: (
    <>
      <path d="M11 3.5l1.6 3.9 3.9 1.6-3.9 1.6L11 14.5 9.4 10.6 5.5 9l3.9-1.6z" />
      <path d="M17.5 14.5l.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4 12h16" />
      <path d="M14 6l6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </>
  ),
  play: <path d="M8.5 5.5 19 12 8.5 18.5z" />,
  save: (
    <>
      <path d="M4 4h12l4 4v12H4z" />
      <path d="M8 4v5h7V4" />
      <path d="M8 20v-6h8v6" />
    </>
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18" />
      <path d="M12 3c2.5 2.4 4 5.6 4 9s-1.5 6.6-4 9c-2.5-2.4-4-5.6-4-9s1.5-6.6 4-9z" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 6.5 12 6.5 21.5 12 21.5 12 18 17.5 12 17.5 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.7" />
    </>
  ),
  eyeOff: (
    <>
      <path d="M3 3l18 18" />
      <path d="M10.6 6.7A9.6 9.6 0 0 1 12 6.5c6 0 9.5 5.5 9.5 5.5a16 16 0 0 1-3.2 3.7" />
      <path d="M6.3 6.3A16 16 0 0 0 2.5 12S6 17.5 12 17.5c1.5 0 2.9-.3 4-.9" />
      <path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c8.5 0 14-5.5 14-14-8.5 0-14 5.5-14 14z" />
      <path d="M5 19c2.2-4.3 5.4-7.4 9.5-9.5" />
    </>
  ),
  lock: (
    <>
      <rect x="4" y="10" width="16" height="11" rx="2" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-3.8-3.8" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </>
  ),
  layers: (
    <>
      <path d="M12 3.5 21 8.5l-9 5-9-5z" />
      <path d="M3 13l9 5 9-5" />
    </>
  ),
};

export interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
  title?: string;
}

export default function Icon({ name, size = 20, className, title }: IconProps) {
  return (
    <svg
      className={className ? `ff-icon ${className}` : "ff-icon"}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title && <title>{title}</title>}
      {paths[name]}
    </svg>
  );
}
