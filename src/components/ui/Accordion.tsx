import { useState } from "react";
import { cn } from "../../lib/cn";
import { Icon } from "./Icon";

/**
 * Accordion — the FAQ pattern: a stack of expandable question/answer rows.
 * One item open at a time (set `defaultOpen` to the starting index, or null).
 * Interactive, so render with a `client:*` directive inside Astro.
 *
 * @example <Accordion client:visible items={[{ question, answer }]} />
 */
export interface AccordionItem {
  question: string;
  answer: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Index of the row open on mount, or null for all closed. Default 0. */
  defaultOpen?: number | null;
  className?: string;
}

export function Accordion({ items, defaultOpen = 0, className }: AccordionProps) {
  const [open, setOpen] = useState<number | null>(defaultOpen);

  return (
    <div className={cn("flex flex-col gap-px", className)}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          // Each question is its OWN paper card, fully rounded (8px all edges),
          // stacked with a 1px gap so the surface behind shows between them.
          <div key={i} className="rounded-card bg-paper px-[76px] py-10">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 text-left cursor-pointer"
            >
              <span className="text-xlg font-medium text-ink">{item.question}</span>
              <Icon name={isOpen ? "close" : "add_2"} size={24} className="shrink-0 text-ink" />
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-out",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                {/* gap-24 between summary and answer (Figma); answer = md token (16/1.5) */}
                <div className="max-w-[656px] pr-[26px] pt-6 text-md text-ink">{item.answer}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
