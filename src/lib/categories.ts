// =============================================================================
// CATEGORIES.TS — category labels, URL slugs, and tab order, in one place
// =============================================================================
// label = what the schema and pages show ("Rich Media")
// slug  = what the URL uses (/category/rich-media) — no spaces or capitals
// The order here is the order of the filter tabs.

import type { CollectionEntry } from "astro:content";

// tagClass = the category tag's colors (used by CategoryTag.astro)
export const categoryList = [
  { label: "Display", slug: "display", tagClass: "bg-street-blue text-white" },
  { label: "Mobile", slug: "mobile", tagClass: "bg-police-blue text-white" },
  {
    label: "Rich Media",
    slug: "rich-media",
    tagClass: "bg-neon-violet text-white",
  },
  // Siren Red is too light for small white text (3.85:1), so DOOH gets a red outline with navy text
  {
    label: "DOOH",
    slug: "dooh",
    tagClass: "border border-siren-red text-street-blue",
  },
] as const;

// Only the categories at least one format uses — so no tab or page is ever empty
export const getUsedCategories = (formatList: CollectionEntry<"formats">[]) =>
  categoryList.filter((category) =>
    formatList.some((format) => format.data.category === category.label),
  );

// Tag colors for a category label; falls back to neutral if a label isn't in the list
export const getCategoryTagClass = (categoryLabel: string) =>
  categoryList.find((category) => category.label === categoryLabel)?.tagClass ??
  "bg-cool-white text-street-blue";
