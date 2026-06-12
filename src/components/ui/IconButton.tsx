import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";
import { Icon } from "./Icon";
import { buttonColorVariants } from "./Button";

/**
 * IconButton — a compact, icon-only button in two shapes, each a light/dark
 * counterpart pair (mirrors Button's ink↔paper equality). Shares its color
 * strings with Button (single source of truth in `buttonColorVariants`).
 *
 *  • Filled affordance — 72×40 rectangle (the card "open" arrow / copy on the
 *    localhost field): `ink` on LIGHT ↔ `paper` on DARK (a pure color inversion).
 *  • Ghost — 1:1 square, no fill (code-block copy): `ghost` on LIGHT (ink icon)
 *    ↔ `ghostPaper` on DARK (paper icon).
 *
 * Renders as <a> when `href` is passed, otherwise <button>.
 * `label` is REQUIRED — there is no visible text, so it becomes the
 * accessible name (aria-label). The Icon itself stays aria-hidden.
 */
const iconButton = cva(
  "inline-flex items-center justify-center rounded-card transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
  {
    variants: {
      // Shape is baked per variant: filled = 72×40 (h-10 px-6); ghost = 1:1 (size-10).
      // Color strings reuse the shared buttonColorVariants so they stay in sync with Button.
      variant: {
        ink: `${buttonColorVariants.ink} h-10 px-6`,
        paper: `${buttonColorVariants.paper} h-10 px-6`,
        ghost: `${buttonColorVariants.ghost} size-10`,
        ghostPaper: `${buttonColorVariants.ghostPaper} size-10`,
      },
    },
    defaultVariants: {
      variant: "ink",
    },
  },
);

type IconButtonBaseProps = VariantProps<typeof iconButton> & {
  /** Material Symbols icon name. */
  icon: string;
  /** Accessible label (required — there is no visible text). */
  label: string;
  /** Glyph size in px. Default 24 — the base icon size. */
  iconSize?: number;
  className?: string;
};

export type IconButtonProps = IconButtonBaseProps &
  Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement> & React.AnchorHTMLAttributes<HTMLAnchorElement>,
    "color"
  >;

export function IconButton({
  variant,
  icon,
  label,
  iconSize = 24,
  className,
  href,
  ...props
}: IconButtonProps & { href?: string }) {
  const classes = cn(iconButton({ variant }), className);
  const content = <Icon name={icon} size={iconSize} />;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        aria-label={label}
        {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      className={classes}
      aria-label={label}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {content}
    </button>
  );
}
