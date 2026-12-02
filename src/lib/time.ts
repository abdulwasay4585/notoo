// src/lib/time.ts — Date helpers that cope with Postgres timestamp strings.
//
// Postgres returns TIMESTAMPTZ values like "2026-07-15 17:51:00.123456+00"
// (space separator, short offset, microseconds). `new Date()` on that format
// is implementation-defined: Safari and some Firefox versions return
// Invalid Date. parseDate() rewrites it to strict ISO 8601 first.

const PG_TIMESTAMP =
  /^(\d{4}-\d{2}-\d{2})[ T](\d{2}:\d{2}(?::\d{2})?)(\.\d+)?\s*(Z|[+-]\d{2}(?::?\d{2})?)?$/i;

export function parseDate(value: string | number | Date | null | undefined): Date | null {
  if (value === null || value === undefined || value === '') return null;

  let d: Date;
  if (value instanceof Date || typeof value === 'number') {
    d = new Date(value);
  } else {
    const m = value.trim().match(PG_TIMESTAMP);
    if (m) {
      const [, date, rawTime, frac = '', tz] = m;
      const time = rawTime.length === 5 ? `${rawTime}:00` : rawTime;
      // A value with no offset comes from a "timestamp without time zone" column,
      // which the server writes in UTC, so read it as UTC rather than local time.
      let offset = 'Z';
      if (tz) {
        if (tz.toUpperCase() === 'Z') {
          offset = 'Z';
        } else {
          const digits = tz.slice(1).replace(':', '');
          offset = `${tz[0]}${digits.slice(0, 2)}:${digits.slice(2, 4) || '00'}`;
        }
      }
      // Keep at most millisecond precision; longer fractions are not portable.
      d = new Date(`${date}T${time}${frac.slice(0, 4)}${offset}`);
    } else {
      d = new Date(value);
    }
  }
  return isNaN(d.getTime()) ? null : d;
}

interface TimeAgoOptions {
  /** Label for anything under a minute old. */
  justNow?: string;
  /** Returned when the value is missing or cannot be parsed. */
  fallback?: string;
  /** When set, dates older than a day are shown with toLocaleDateString(these options). */
  olderThanDay?: Intl.DateTimeFormatOptions;
}

export function timeAgo(
  value: string | number | Date | null | undefined,
  { justNow = 'Just now', fallback = '', olderThanDay }: TimeAgoOptions = {},
): string {
  const d = parseDate(value);
  if (!d) return fallback;
  const mins = Math.floor((Date.now() - d.getTime()) / 60000);
  if (mins < 1) return justNow;
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  if (olderThanDay) return d.toLocaleDateString('en-PK', olderThanDay);
  return `${Math.floor(hrs / 24)}d ago`;
}
