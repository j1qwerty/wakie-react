import React from 'react';

/**
 * Shared Wakie-related icons.
 *
 * Convention (app-wide):
 * - "Wakie" (the live server) is always represented by a CLOUD icon.
 * - "Refresh / fetch from Wakie" is the combined FETCH icon (arrow-into-tray)
 *   overlaid on a cloud, i.e. <FetchFromWakieIcon />.
 * - A plain local refresh (no Wakie round-trip) uses <RefreshIcon />.
 */

export function CloudIcon({ className = 'w-4 h-4', title }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      {title ? <title>{title}</title> : null}
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 00-9.77 1.549A4 4 0 003 15z"
      />
    </svg>
  );
}

export function FetchFromWakieIcon({ className = 'w-4 h-4', title }) {
  // Cloud with a download arrow — "fetch from Wakie"
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      {title ? <title>{title}</title> : null}
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M3 13.5a3.5 3.5 0 003.5 3.5H10m-7-3.5a3.5 3.5 0 012.53-3.36A4.5 4.5 0 0114.6 7.2a4 4 0 01.4 7.8"
      />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21V11m0 10l-3-3m3 3l3-3" />
    </svg>
  );
}

export function RefreshIcon({ className = 'w-4 h-4', title }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      {title ? <title>{title}</title> : null}
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
      />
    </svg>
  );
}

export function SearchIcon({ className = 'w-4 h-4' }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

const ICONS = { CloudIcon, FetchFromWakieIcon, RefreshIcon, SearchIcon };
export default ICONS;
