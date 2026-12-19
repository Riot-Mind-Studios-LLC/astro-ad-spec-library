// =============================================================================
// CATEGORIES.TS — category labels, URL slugs, and tab order, in one place
// =============================================================================
// label = what the schema and pages show ("Rich Media")
// slug  = what the URL uses (/category/rich-media) — no spaces or capitals
// The order here is the order of the filter tabs.

import type { CollectionEntry } from "astro:content";

export const categoryList = [
  { label: "Display", slug: "display" },
  { label: "Mobile", slug: "mobile" },
  { label: "Rich Media", slug: "rich-media" },
  { label: "DOOH", slug: "dooh" },
] as const;

// Only the categories at least one format uses — so no tab or page is ever empty
export const getUsedCategories = (formatList: CollectionEntry<"formats">[]) =>
  categoryList.filter((category) =>
    formatList.some((format) => format.data.category === category.label),
  );
