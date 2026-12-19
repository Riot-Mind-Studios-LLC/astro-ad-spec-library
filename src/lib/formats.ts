// =============================================================================
// FORMATS.TS — shared helpers for the "formats" collection
// =============================================================================
import type { CollectionEntry } from "astro:content";

// Collection order isn't guaranteed, so sort A→Z by name.
// [...formatList] makes a copy first, so the array passed in isn't changed.
export const sortFormatsByName = (formatList: CollectionEntry<"formats">[]) =>
  [...formatList].sort((formatA, formatB) =>
    formatA.data.name.localeCompare(formatB.data.name),
  );
