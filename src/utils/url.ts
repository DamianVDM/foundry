const base = import.meta.env.BASE_URL.replace(/\/+$/, '');

/**
 * Prefix a site-relative path with the configured base path (`BASE_PATH`),
 * so links and assets keep working when deployed under a sub-path such as
 * https://user.github.io/foundry/.
 */
export function url(path = '/'): string {
  const rest = path.replace(/^\/+/, '');
  return `${base}/${rest}`;
}

/** The inverse of `url`: a request pathname relative to the base, without a trailing slash. */
export function stripBase(pathname: string): string {
  return pathname.slice(base.length).replace(/\/+$/, '') || '/';
}
