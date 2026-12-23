/** Prefix a site path with the base path, e.g. `/personal-blog/about/` on GitHub Pages. */
export function url(path = '/') {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}
