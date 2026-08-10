/**
 * Where the site is published. The deploy workflow sets this from the
 * repository name; locally it falls back to the dev server so absolute URLs
 * still resolve. No trailing slash.
 */
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

/** Sub-path the site is served from ("" at a domain root). */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/**
 * Scheme + host only. `metadataBase` has to stay at the origin: Next already
 * prefixes metadata images with basePath, so a metadataBase that also carried
 * the sub-path would emit it twice (".../my-website/my-website/og.png").
 * Canonical and og:url are given as absolute URLs instead.
 */
export const siteOrigin = new URL(siteUrl).origin;
