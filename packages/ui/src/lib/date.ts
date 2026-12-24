import { isValid, parse } from 'date-fns';

/**
 * Formats what the user types into a numeric date as they go:
 * "12032026" becomes "12/03/2026". Only digits are kept.
 * `appendSeparator` adds the next "/" as soon as a group is complete, which
 * feels right while typing forward and wrong while deleting.
 */
export function maskDate(raw: string, pattern: string, appendSeparator = false): string {
  const digits = raw.replace(/\D/g, '').slice(0, 8);
  const groups = pattern.split('/').map((part) => part.length);
  let out = '';
  let cursor = 0;
  for (const [index, length] of groups.entries()) {
    const part = digits.slice(cursor, cursor + length);
    if (!part) break;
    out += (index > 0 ? '/' : '') + part;
    cursor += length;
    const isComplete = part.length === length;
    const isLastGroup = index === groups.length - 1;
    if (appendSeparator && isComplete && !isLastGroup && cursor >= digits.length) {
      out += '/';
    }
  }
  return out;
}

/** Parses a fully typed numeric date. Returns null for partial or impossible dates. */
export function parseTypedDate(text: string, pattern: string): Date | null {
  if (text.length !== pattern.length) return null;
  const date = parse(text, pattern, new Date());
  if (!isValid(date)) return null;
  // Reject two-digit years such as 0026 that date-fns accepts.
  if (date.getFullYear() < 1000) return null;
  return date;
}
