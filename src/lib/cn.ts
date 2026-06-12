import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge configured with our custom design tokens, so it correctly
 * classifies utilities like `text-h3` / `text-display` as font-sizes (not
 * text-colors) and won't drop a paired `text-ink` color.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["h1", "h2", "h3", "h4", "xlg", "lg", "md", "label"],
      radius: ["card", "pill"],
    },
    classGroups: {
      "font-family": [{ font: ["display", "sans", "label", "marquee"] }],
    },
  },
});

/**
 * Merge class names, resolving Tailwind conflicts (last one wins).
 * Use in every component so consumers can override styles via `className`.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
