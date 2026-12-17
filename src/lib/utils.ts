/** Tiny class-name joiner — avoids pulling in an extra dependency. */
export function cn(
  ...classes: Array<string | false | null | undefined>
): string {
  return classes.filter(Boolean).join(' ');
}

/** Two-digit index, e.g. 1 → "01". */
export function padIndex(index: number): string {
  return String(index + 1).padStart(2, '0');
}

/** Display helper: turns `mailto:` links into a readable address. */
export function displayEmail(href: string): string {
  return href.replace(/^mailto:/, '');
}
