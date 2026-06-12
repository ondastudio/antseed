import { cn } from "../../lib/cn";

/**
 * Section — full-bleed page region with a centered max-width container.
 * Sections in the AntSeed design are 1440px wide; content sits inside a
 * 1432px container. Use `bg` to switch surface (ink / paper / accent).
 */
export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  /** Outer background. Default transparent (inherits ink page bg). */
  bg?: "ink" | "paper" | "accent" | "transparent";
  /** Vertical padding. Default "lg". */
  pad?: "none" | "md" | "lg";
}

const bgMap = {
  ink: "bg-ink text-paper",
  paper: "bg-paper text-ink",
  accent: "bg-accent text-ink",
  transparent: "",
};

const padMap = {
  none: "",
  md: "py-16",
  lg: "py-28",
};

export function Section({ bg = "transparent", pad = "lg", className, children, ...props }: SectionProps) {
  return (
    <section className={cn("w-full", bgMap[bg], padMap[pad], className)} {...props}>
      <div className="mx-auto w-full max-w-[1432px] px-6 md:px-10">{children}</div>
    </section>
  );
}
