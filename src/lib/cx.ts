/** Join class names, skipping falsy values. Internal: products cannot pass classes. */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
