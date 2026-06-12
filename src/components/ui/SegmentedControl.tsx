import { cn } from "../../lib/cn";
import { Icon } from "./Icon";

/**
 * SegmentedControl — the filter tabs from the Integrations / Providers pages.
 * Each item is a chip made of two adjacent rounded segments: a [icon + label]
 * segment and an optional [count] segment.
 *
 * States (per Figma):
 *   - default: #3b4036 (dark olive) surface, white text — the resting look.
 *   - hover:   accent green (#1fd87a) fill, ink text — both segments together.
 * (No persistent "selected" visual is defined in the source yet; selection is
 * functional only, surfaced via onValueChange.)
 *
 * Designed for the dark page background.
 */
const SEG_BASE =
  "flex items-center bg-moss text-paper transition-colors duration-150 group-hover:bg-accent group-hover:text-ink";

export type SegmentItem = {
  /** Stable identity + value reported on change. */
  value: string;
  label: string;
  /** Material Symbols icon name (24px, leads the label). */
  icon?: string;
  /**
   * Optional trailing count badge.
   * FUTURE: this number will be derived from the CMS — the count of items
   * in each category, not hardcoded.
   */
  count?: number | string;
};

export interface SegmentedControlProps {
  items: SegmentItem[];
  onValueChange?: (value: string) => void;
  className?: string;
}

export function SegmentedControl({ items, onValueChange, className }: SegmentedControlProps) {
  return (
    <div role="tablist" className={cn("flex flex-wrap items-center gap-6", className)}>
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          role="tab"
          onClick={() => onValueChange?.(item.value)}
          className="group inline-flex items-stretch rounded-card cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span className={cn(SEG_BASE, "gap-4 rounded-card px-4 py-2")}>
            {item.icon && <Icon name={item.icon} size={24} />}
            <span className="font-label text-label font-normal uppercase tracking-normal leading-none">
              {item.label}
            </span>
          </span>
          {item.count !== undefined && (
            <span className={cn(SEG_BASE, "justify-center rounded-card px-4 font-sans text-md leading-none")}>
              {item.count}
            </span>
          )}
        </button>
      ))}
    </div>
  );
}
