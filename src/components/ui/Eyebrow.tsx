import { cn } from "../../lib/cn";

/**
 * Eyebrow — small uppercase label set in Space Grotesk.
 * Used for section labels ("Integration Hub", "Q&A", "Network live").
 * Always regular weight, 140% line-height, no letter-spacing (per Figma).
 */
export type EyebrowProps = React.HTMLAttributes<HTMLDivElement>;

export function Eyebrow({ className, children, ...props }: EyebrowProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center font-label text-label font-normal uppercase tracking-normal text-ink",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
