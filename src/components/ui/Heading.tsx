import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/cn";

/**
 * Heading — display typography in Google Sans Flex.
 * `level` drives the visual size (h1 64 / h2 48 / h3 28 / h4 24); pass `as` to
 * control the semantic tag independently (e.g. a visually-h1 but semantically <h2>).
 */
const heading = cva("font-display text-ink text-balance", {
  variants: {
    level: {
      h1: "text-h1",
      h2: "text-h2",
      h3: "text-h3",
      h4: "text-h4",
    },
    weight: {
      regular: "font-normal",
      medium: "font-medium",
    },
  },
  defaultVariants: {
    level: "h1",
    weight: "medium",
  },
});

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "p";

export interface HeadingProps
  extends Omit<React.HTMLAttributes<HTMLHeadingElement>, "color">,
    VariantProps<typeof heading> {
  as?: HeadingTag;
}

export function Heading({ level, weight, as, className, children, ...props }: HeadingProps) {
  const Tag = (as ?? defaultTag(level)) as HeadingTag;
  return (
    <Tag className={cn(heading({ level, weight }), className)} {...props}>
      {children}
    </Tag>
  );
}

function defaultTag(level: HeadingProps["level"]): HeadingTag {
  if (level === "h2") return "h2";
  if (level === "h3") return "h3";
  if (level === "h4") return "h4";
  return "h1";
}
