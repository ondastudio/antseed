import { cn } from "../../lib/cn";
import { Logo } from "../ui/Logo";

/**
 * Footer — the AntSeed "pill of pills": a moss card holding the logo +
 * copyright (grows to fill), followed by sage square link cards, all with the
 * signature 1px gaps. Sits on the ink page, so the gaps read as dark hairlines.
 */
export interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  links?: { label: string; href: string }[];
  copyright?: string;
}

export function Footer({ links = [], copyright = "© 2026 AntSeed Protocol", className, ...props }: FooterProps) {
  // xl:h-[140px] fixes the row height (= moss content: logo h-9 + gap-6 + copyright
  // + py-7) so the aspect-square link cards get a defined size — without it the
  // squares' width derives from the stretched height (circular) and overflows.
  // Compact padding (vs Figma's px-76/py-40) keeps the 1:1 squares fitting at the
  // max-w-5xl showcase width (140px squares hold the widest label, "vs OpenRouter").
  return (
    <footer className={cn("flex w-full flex-col gap-px xl:h-[140px] xl:flex-row xl:items-stretch", className)} {...props}>
      {/* Logo + copyright — moss card, grows to fill the row */}
      <div className="flex flex-1 flex-col items-start gap-6 rounded-card bg-moss px-10 py-7">
        <Logo className="h-9" markClassName="fill-paper" />
        <span className="text-md text-paper">{copyright}</span>
      </div>

      {/* Link cards to secondary pages — 1:1 sage squares (full-height in the
          row → square). A 2/3-col grid of squares on small screens. */}
      {links.length > 0 && (
        <div className="grid grid-cols-2 gap-px sm:grid-cols-3 xl:flex xl:shrink-0">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="flex aspect-square items-center justify-center whitespace-nowrap rounded-card bg-sage px-3 text-center text-md text-ink transition-colors hover:bg-mist xl:shrink-0"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </footer>
  );
}
