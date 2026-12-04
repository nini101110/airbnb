import { forwardRef } from "react";
import type { HTMLAttributes, ReactNode } from "react";
import "./Card.css";

export type CardVariant = "default" | "horizontal" | "booking";
export type CardBadge = "superhost" | "close";

export interface CardRating {
  value: number;
  count?: number;
}

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Image URL — shows gray placeholder if absent */
  imageSrc?: string;
  /** Alt text for the image */
  imageAlt?: string;
  /** Top-left badge: "superhost" label or "close" × button */
  badge?: CardBadge;
  /** onClose callback when badge="close" is clicked */
  onClose?: () => void;
  /** Show heart icon top-right */
  favorite?: boolean;
  /** Heart click callback */
  onFavorite?: () => void;
  /** Number of pagination dots (0 = none) */
  pagination?: number;
  /** Active dot index (0-based) */
  activeDot?: number;
  /** Card heading */
  heading?: ReactNode;
  /** Card subtitle / secondary text */
  subtitle?: ReactNode;
  /** Star rating */
  rating?: CardRating;
  /** Flexible content area */
  children?: ReactNode;
  /** Bottom section (price, button, etc.) */
  footer?: ReactNode;
  /** Layout style */
  variant?: CardVariant;
}

function HeartIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0l2.47 4.94L16 5.76l-4 3.82.94 5.42L8 12.27 3.06 15l.94-5.42-4-3.82 5.53-.82z" />
    </svg>
  );
}

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    imageSrc,
    imageAlt = "",
    badge,
    onClose,
    favorite = false,
    onFavorite,
    pagination = 0,
    activeDot = 0,
    heading,
    subtitle,
    rating,
    className,
    children,
    footer,
    variant = "default",
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-card",
    variant !== "default" && `ds-card--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div ref={ref} className={classes} data-testid="ds-card" {...rest}>
      {/* Image area */}
      {(imageSrc || pagination > 0 || badge || favorite) && (
        <div className="ds-card__image-wrap">
          {imageSrc ? (
            <img className="ds-card__image" src={imageSrc} alt={imageAlt} />
          ) : (
            <div className="ds-card__image-placeholder" />
          )}

          {badge === "superhost" && (
            <span className="ds-card__badge ds-card__badge--superhost">Superhost</span>
          )}
          {badge === "close" && (
            <button
              className="ds-card__badge ds-card__badge--close"
              onClick={onClose}
              aria-label="Close"
              type="button"
            >
              <CloseIcon />
            </button>
          )}

          {favorite && (
            <button
              className="ds-card__favorite"
              onClick={onFavorite}
              aria-label="Add to favorites"
              type="button"
            >
              <HeartIcon />
            </button>
          )}

          {pagination > 0 && (
            <div className="ds-card__pagination">
              {Array.from({ length: pagination }, (_, i) => (
                <span
                  key={i}
                  className={`ds-card__pagination-dot${i === activeDot ? " ds-card__pagination-dot--active" : ""}`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Content */}
      {(heading || subtitle || rating || children) && (
        <div className="ds-card__content">
          {heading && <h3 className="ds-card__title">{heading}</h3>}
          {rating && (
            <span className="ds-card__rating">
              <StarIcon />
              {rating.value}
              {rating.count != null && ` (${rating.count})`}
            </span>
          )}
          {subtitle && <p className="ds-card__subtitle">{subtitle}</p>}
          {children}
        </div>
      )}

      {/* Footer */}
      {footer && <div className="ds-card__footer">{footer}</div>}
    </div>
  );
});
