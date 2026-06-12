import { cn } from "../../lib/cn";
import { Icon } from "../ui/Icon";
import { Logo } from "../ui/Logo";
import { BrandGlyph, type BrandName } from "../ui/BrandGlyph";

/**
 * NavBar — the AntSeed top navigation: a logo on a green pill, a row of
 * nav links on a light (mist) surface, and social brand buttons. The whole bar
 * is a rounded "pill of pills" with the signature 1px gaps.
 *
 * Socials are brand logos (GitHub/X/Telegram) — pass `social.brand`. A Material
 * Symbol name (or custom node) via `social.icon` is also supported as a fallback.
 */
export interface NavLink {
  label: string;
  href: string;
  /** Highlight as the active item (sage surface). */
  active?: boolean;
}

export interface NavSocial {
  label: string;
  href: string;
  /** Brand logo (GitHub/X/Telegram) — the design's socials. */
  brand?: BrandName;
  /** Fallback: a Material Symbols name, or a custom SVG node. */
  icon?: string | React.ReactNode;
}

export interface NavBarProps extends React.HTMLAttributes<HTMLElement> {
  links: NavLink[];
  socials?: NavSocial[];
  /** Logo link target. Default "/". */
  logoHref?: string;
  /**
   * Current page path (e.g. Astro's `Astro.url.pathname`). The link whose href
   * matches gets the active (sage) "current page" state automatically. A link's
   * explicit `active` always wins as an override.
   */
  currentPath?: string;
}

export function NavBar({
  links,
  socials = [],
  logoHref = "/",
  currentPath,
  className,
  ...props
}: NavBarProps) {
  return (
    <nav
      className={cn(
        "flex h-14 w-full items-stretch gap-px rounded-pill p-1 backdrop-blur-[8px]",
        className,
      )}
      {...props}
    >
      <a
        href={logoHref}
        className="flex items-center rounded-card bg-accent px-6 transition-opacity hover:opacity-90"
        aria-label="AntSeed home"
      >
        <Logo className="h-6" accentClassName="fill-ink" />
      </a>

      <div className="flex flex-1 items-stretch gap-px overflow-hidden rounded-card bg-mist">
        {links.map((link) => {
          // Active = the current page. An explicit `active` overrides path matching.
          const isActive = link.active ?? (currentPath != null && link.href !== "#" && link.href === currentPath);
          return (
            <a
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex flex-1 items-center justify-center rounded-card px-3 text-md text-ink transition-colors",
                isActive ? "bg-sage" : "bg-mist hover:bg-sage",
              )}
            >
              {link.label}
            </a>
          );
        })}
      </div>

      {socials.length > 0 && (
        <div className="flex items-stretch gap-px">
          {socials.map((social) => (
            <a
              key={social.href}
              href={social.href}
              aria-label={social.label}
              className="flex aspect-square items-center justify-center rounded-card bg-sage text-ink transition-colors hover:bg-mist"
            >
              {social.brand ? (
                <BrandGlyph name={social.brand} />
              ) : typeof social.icon === "string" ? (
                <Icon name={social.icon} size={24} />
              ) : (
                social.icon
              )}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}
