// src/lib/colors.ts — Colour helpers that work with the NOTOO design tokens.

/**
 * A see-through tint of a colour, for soft badge and icon backgrounds.
 * Works with hex values and with tokens such as 'var(--notoo-success)',
 * which appending alpha digits ('var(--x)' + '15') does not.
 */
export function tint(color: string, percent: number): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}
