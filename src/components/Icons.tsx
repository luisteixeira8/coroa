import type { ReactNode } from 'react';

export const Crown = ({ className = 'crown' }: { className?: string }) => (
  <svg className={className} viewBox="0 0 48 48" aria-hidden="true">
    <path className="crown-body" d="M7 15l9.5 8L24 8l7.5 15L41 15l-3.6 22H10.6L7 15z" strokeWidth="2.6" strokeLinejoin="round"/>
    <path className="crown-band" d="M13 31h22" strokeWidth="2.6" strokeLinecap="round" fill="none"/>
  </svg>
);

export const CrownLogo = () => <Crown className="crown logo-mark"/>;

const paths: Record<string, ReactNode> = {
  undo: <><path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 010 12h-3"/></>,
  redo: <><path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 000 12h3"/></>,
  pause: <path d="M8 5v14M16 5v14"/>,
  play: <path d="M7 4l13 8-13 8z"/>,
  hint: <><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/></>,
  restart: <><path d="M3 12a9 9 0 109-9 9 9 0 00-6.4 2.6L3 8"/><path d="M3 3v5h5"/></>,
  stats: <path d="M5 20V10M12 20V4M19 20v-7"/>,
  settings: <><path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/></>,
  close: <path d="M6 6l12 12M18 6L6 18"/>,
  levels: <><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></>,
  check: <path d="M5 12l5 5 9-10"/>,
};

export type IconName = 'undo' | 'redo' | 'pause' | 'play' | 'hint' | 'restart' | 'stats' | 'settings' | 'close' | 'levels' | 'check';

export const Icon = ({ name }: { name: IconName }) => (
  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>
);
