export const CONTENT_DATES = {
  codes: '2026-11-29',
  updates: '2026-11-29',
  tierList: '2026-11-29',
  classes: '2026-11-19',
  beginner: '2026-11-19',
  trello: '2026-11-29',
} as const;

/** Build a consistent UTC ISO-8601 dateModified timestamp without milliseconds. */
export function toDateModified(date: string): string {
  return `${date}T08:00:00Z`;
}

/** Format a YYYY-MM-DD content date for display (e.g. "November 29, 2026"). */
export function formatContentDate(date: string): string {
  return new Date(`${date}T08:00:00Z`).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}
