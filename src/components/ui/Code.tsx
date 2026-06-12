import { cn } from "../../lib/cn";

/**
 * Code — inline code / literal, set in Space Grotesk (font-label).
 *
 * Per the design it is NOT a fixed type token: it MATCHES the size of the
 * paragraph it sits in, and is ALWAYS bordered with the border color following
 * the surface underneath it.
 *
 *   size: "md" → 16px   (matches MD body)
 *         "lg" → 18px   (matches LG body)
 *   tone: "light" → light surfaces — sage border, ink text
 *         "dark"  → dark / moss surfaces — stone border, paper text
 */
const sizes = {
  md: "text-md", // 16px — matches MD body
  lg: "text-lg", // 18px — matches LG body
} as const;

const tones = {
  light: "border-sage text-ink",
  dark: "border-stone text-paper",
} as const;

export interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  /** Match the surrounding paragraph: md (16px text) → 14px, lg (18px text) → 16px. */
  size?: keyof typeof sizes;
  /** Surface the code sits on — drives the border color. */
  tone?: keyof typeof tones;
}

export function Code({ size = "md", tone = "light", className, children, ...props }: CodeProps) {
  return (
    <code
      className={cn(
        "inline-flex items-center rounded-card border px-1.5 align-middle font-label leading-none",
        sizes[size],
        tones[tone],
        className,
      )}
      {...props}
    >
      {children}
    </code>
  );
}
