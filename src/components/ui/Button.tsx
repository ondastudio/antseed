import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Icon } from "./Icon";

/**
 * Button — the core interactive surface of the AntSeed system.
 * In the Figma file this is the "Link" component, used everywhere with a
 * label and an optional trailing icon (arrow_forward / arrow_downward / download).
 *
 * Renders as <a> when `href` is passed, otherwise <button>.
 */
/**
 * Shared color variants — single source of truth for every button-like surface
 * (Button, IconButton). Keep new color variants here so they stay in sync.
 */
export const buttonColorVariants = {
  ink: "bg-ink text-paper hover:bg-ink/90",
  sage: "bg-sage text-ink hover:bg-mist",
  paper: "bg-paper text-ink hover:bg-mist",
  outline: "border border-ink text-ink bg-transparent hover:bg-ink hover:text-paper",
  // Outline for DARK surfaces (sage border + text) — the secondary CTA on the ink bg.
  outlineSage: "border border-sage text-sage bg-transparent hover:bg-sage hover:text-ink",
  // Ghost never gets a hover background — only the text/icon color dims.
  ghost: "bg-transparent text-ink hover:text-muted",
  // Ghost for DARK surfaces (paper text instead of ink); dims to white/60 on hover.
  ghostPaper: "bg-transparent text-paper hover:text-white/60",
} as const;

const button = cva(
  "inline-flex items-center gap-4 rounded-card font-sans text-md leading-none transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  {
    variants: {
      variant: buttonColorVariants,
      // Only two sizes are used in the design: sm (40px) for inline/secondary
      // CTAs — the workhorse — and lg (64px) reserved for hero primary CTAs.
      size: {
        sm: "h-10 px-5",
        lg: "h-16 px-6",
      },
      block: {
        true: "w-full justify-between",
        false: "w-fit",
      },
    },
    defaultVariants: {
      variant: "sage",
      size: "sm",
      block: false,
    },
  },
);

type ButtonBaseProps = VariantProps<typeof button> & {
  /** Material Symbols icon name rendered after the label. */
  iconRight?: string;
  /** Material Symbols icon name rendered before the label. */
  iconLeft?: string;
  className?: string;
  children?: React.ReactNode;
};

export type ButtonProps = ButtonBaseProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>, "color">;

export function Button({
  variant,
  size,
  block,
  iconRight,
  iconLeft,
  className,
  children,
  href,
  ...props
}: ButtonProps & { href?: string }) {
  const classes = cn(button({ variant, size, block }), className);
  const iconSize = 24; // buttons use the 24px base icon size
  const content = (
    <>
      {iconLeft && <Icon name={iconLeft} size={iconSize} />}
      {children && <span>{children}</span>}
      {iconRight && <Icon name={iconRight} size={iconSize} />}
    </>
  );

  if (href) {
    return (
      <a href={href} className={classes} {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {content}
      </a>
    );
  }

  return (
    <button className={classes} {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
      {content}
    </button>
  );
}
