// =============================================================================
// URL.TS — adds the site's base path to internal links and asset paths
// =============================================================================
// GitHub Pages serves this site from /astro-ad-spec-library/, not from the domain root.
// A plain href="/about" points to the domain root and 404s on the live site.
//   withBase("/about") → "/astro-ad-spec-library/about"
//   withBase("/")      → "/astro-ad-spec-library/"

// BASE_URL is filled in by Astro from `base` in astro.config.mjs.
// Strip any trailing slash so the join below never makes a double slash (//).
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

export const withBase = (path: string): string => {
  // Make sure the path starts with exactly one slash ("about" → "/about")
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${basePath}${cleanPath}`;
};
