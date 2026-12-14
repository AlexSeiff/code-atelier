import type { ReactNode } from 'react';

/**
 * Navigation icons: one family drawn on a 24px grid with a 1.75 stroke, round caps and joins.
 * They are decorative (the button text names the page), so they are hidden from assistive tech.
 * Size comes from the --icon-size token through the .nav-icon class.
 */
function Icon({ children }: { children: ReactNode }) {
  return <svg className="nav-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">{children}</svg>;
}

export const OverviewIcon = () => <Icon>
  <rect x="3.5" y="3.5" width="7" height="8" rx="1.5" /><rect x="13.5" y="3.5" width="7" height="5" rx="1.5" />
  <rect x="13.5" y="11.5" width="7" height="9" rx="1.5" /><rect x="3.5" y="14.5" width="7" height="6" rx="1.5" />
</Icon>;

export const PathsIcon = () => <Icon>
  <circle cx="6" cy="18.5" r="2.25" /><circle cx="18" cy="5.5" r="2.25" />
  <path d="M8.25 18.5H16.5a3.25 3.25 0 0 0 0-6.5h-9a3.25 3.25 0 0 1 0-6.5h8.25" />
</Icon>;

export const LabIcon = () => <Icon>
  <rect x="3" y="4" width="18" height="16" rx="2.5" /><path d="M3 8.5h18" />
  <path d="m10 12.5-2.25 2.25L10 17" /><path d="m14 12.5 2.25 2.25L14 17" />
</Icon>;

export const VocabIcon = () => <Icon>
  <rect x="3.5" y="7.5" width="12" height="13" rx="2" />
  <path d="M8.5 7.5V5.5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-3" /><path d="M7 12h5M7 15.5h3" />
</Icon>;

export const DiffIcon = () => <Icon>
  <circle cx="6" cy="6" r="2.25" /><circle cx="18" cy="18" r="2.25" />
  <path d="M6 8.25V15a3 3 0 0 0 3 3h4" /><path d="m11 15.5 2.5 2.5-2.5 2.5" />
  <path d="M18 15.75V9a3 3 0 0 0-3-3h-4" /><path d="m13 3.5-2.5 2.5L13 8.5" />
</Icon>;

export const AgentIcon = () => <Icon>
  <rect x="4.5" y="8" width="15" height="11.5" rx="3" /><path d="M12 8V4.5" /><circle cx="12" cy="3.75" r=".75" />
  <path d="M9.5 12.5v1.5M14.5 12.5v1.5" /><path d="M2.5 12.5v3M21.5 12.5v3" />
</Icon>;

export const CliIcon = () => <Icon>
  <path d="m5 7 5 5-5 5" /><path d="M12.5 18h6.5" />
</Icon>;

export const NotesIcon = () => <Icon>
  <rect x="5" y="3" width="15" height="18" rx="2" /><path d="M9 3v18" /><path d="M12.5 8h4M12.5 11.5h4" />
</Icon>;
