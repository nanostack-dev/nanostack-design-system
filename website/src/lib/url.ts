/** The path the site is served under: `/nanostack-design-system` on GitHub Pages. */
export const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefixes a site-absolute path with the base; other links pass through. */
export function url(path: string): string {
  // trailingSlash is 'never', so the home page is the bare base.
  if (path === '/') return base || '/';
  return path.startsWith('/') && !path.startsWith('//') ? `${base}${path}` : path;
}

/** The current page's path without the base, for highlighting the active link. */
export function pagePath(pathname: string): string {
  const withoutBase = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  return withoutBase.replace(/\.html$/, '').replace(/\/$/, '') || '/';
}
