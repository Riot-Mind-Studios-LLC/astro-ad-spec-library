// =============================================================================
// CONTENT.CONFIG.TS — defines the "formats" collection and its frontmatter rules
// =============================================================================
// Every .md file in src/data/formats/ becomes one entry.
// The schema checks each file's frontmatter at build time:
// a missing field or wrong type stops the build with an error naming the file.

// defineCollection + reference come from Astro's content API
import { defineCollection, reference } from "astro:content";
// glob loader reads every .md file in a folder into the collection
import { glob } from "astro/loaders";
// Astro 7: Zod is imported from astro/zod (Zod 4), not astro:content
import { z } from "astro/zod";

const formats = defineCollection({
  // Each filename becomes the entry id: medium-rectangle.md → "medium-rectangle"
  // That id is also the page URL: /formats/medium-rectangle
  loader: glob({ base: "src/data/formats", pattern: "**/*.md" }),
  schema: z.object({
    // Display name: "Medium Rectangle"
    name: z.string(),
    // Real pixel size — also used to size the live banner iframe
    width: z.number(),
    height: z.number(),
    // Display labels only; URL slugs live in src/lib/categories.ts (step 4)
    category: z.enum(["Display", "Mobile", "Rich Media", "DOOH"]),
    // Other names the format goes by: ["MREC", "Box"]
    aliases: z.array(z.string()).default([]),
    // Where it runs on a page: "In-content, sidebar"
    placement: z.string(),
    // Where the placement wireframe draws the banner:
    // top = above the masthead, between-content = inside the main column,
    // sidebar = right column, mobile-anchor = pinned to the bottom of a phone screen
    placementSlot: z.enum([
      "top",
      "between-content",
      "sidebar",
      "mobile-anchor",
    ]),
    // Optional limits — left out when a format has no published limit
    maxInitialLoadKB: z.number().optional(),
    maxAnimationSeconds: z.number().optional(),
    // Whether assets should be built at 2x for high-density screens
    retina: z.boolean().default(true),
    // Folder name inside public/examples/ — no leading slash; LiveBanner adds the base path
    example: z.string().optional(),
    // QA items specific to this format
    checklist: z.array(z.string()).default([]),
    // reference() checks each slug exists at build time:
    // a typo fails the build instead of breaking the page
    related: z.array(reference("formats")).default([]),
    // true = shown in the featured row on the home page
    featured: z.boolean().default(false),
  }),
});

// Astro reads this export to register the collection
export const collections = { formats };
