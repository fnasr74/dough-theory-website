export type ClassValue = string | false | null | undefined;

/** Tiny class-name joiner — keeps the component APIs clean without a dependency. */
export function cn(...values: ClassValue[]): string {
  return values.filter(Boolean).join(" ");
}
