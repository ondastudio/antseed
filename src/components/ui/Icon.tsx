import { cn } from "../../lib/cn";

/**
 * Icon — renders a Google Material Symbol (Outlined).
 * The design system uses Material Symbols throughout (arrow_forward,
 * download, check_circle, smart_toy, …). The font is loaded once in Layout.astro.
 *
 * @example <Icon name="arrow_forward" size={20} />
 */
export interface IconProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Material Symbols icon name, e.g. "arrow_forward" */
  name: string;
  /** Pixel size (sets font-size + optical size). Default 24. */
  size?: number;
  /** Fill the glyph (0 = outline, 1 = filled). Default 0. */
  fill?: 0 | 1;
  /** Stroke weight (100–700). Default 200 — the system spec. */
  weight?: number;
  /** Grade — emphasis/contrast adjust (-25…200). Default 0 (Normal). */
  grade?: number;
}

// Material Symbols axis spec for this design system (from Figma):
// Weight 200 · Fill 0 · Grade 0 (Normal) · Optical size tracks the rendered px.
export function Icon({ name, size = 24, fill = 0, weight = 200, grade = 0, className, style, ...props }: IconProps) {
  // The font is served with opsz clamped to 20..48 (see Layout.astro); 18px nav icons
  // would otherwise request an out-of-range axis. "24dp" in Figma = opsz 24 at size 24.
  const opsz = Math.min(48, Math.max(20, size));
  return (
    <span
      aria-hidden="true"
      className={cn("material-symbols-outlined inline-block leading-none select-none", className)}
      style={{
        fontSize: size,
        width: size,
        height: size,
        fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${opsz}`,
        ...style,
      }}
      {...props}
    >
      {name}
    </span>
  );
}
