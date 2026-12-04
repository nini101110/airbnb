import { forwardRef } from "react";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import "./Link.css";

export type LinkVariant = "default" | "inline";
export type LinkSize = "sm" | "md";

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Figma: Variant — `inline` is a link inside a sentence (always underlined). */
  variant?: LinkVariant;
  /** Figma: Size */
  size?: LinkSize;
  /** Figma: Shows a right chevron icon for navigation links. */
  hasIcon?: boolean;
  /** Figma: Disabled — removes `href` so the link does not go anywhere. */
  disabled?: boolean;
  /** Figma: External — opens in a new window and tells screen readers that it does. */
  external?: boolean;
  children?: ReactNode;
}

/**
 * A text link. Use it only to go to another page — to run an action, use Button.
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { variant = "default", size = "md", hasIcon = false, disabled = false, external = false, className, children, href, target, rel, ...rest },
  ref,
) {
  const classes = [
    "ds-link",
    `ds-link--${variant}`,
    `ds-link--${size}`,
    disabled && "ds-link--disabled",
    external && "ds-link--external",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <a
      ref={ref}
      className={classes}
      data-testid="ds-link"
      href={disabled ? undefined : href}
      role={disabled ? "link" : undefined}
      aria-disabled={disabled || undefined}
      target={external ? (target ?? "_blank") : target}
      rel={external ? (rel ?? "noopener noreferrer") : rel}
      {...rest}
    >
      {children}
      {hasIcon && (
        <span className="ds-link__icon" aria-hidden>
          <svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3l5 5-5 5" />
          </svg>
        </span>
      )}
      {external && !hasIcon ? (
        <>
          <span className="ds-link__icon" aria-hidden>
            <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 3h4v4M13 3L7 9M11 9.5V13H3V5h3.5" />
            </svg>
          </span>
          <span className="ds-link__sr">opens in new window</span>
        </>
      ) : null}
    </a>
  );
});
