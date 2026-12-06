/**
 * Prefix a public asset path with Astro's configured base.
 * Keeps the site working both at "/" (Cloudflare) and at a
 * sub-path such as "/migo-tour-site/" (GitHub Pages project site).
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, '');

export const asset = (path: string): string =>
  `${BASE}/${path.replace(/^\/+/, '')}`;
