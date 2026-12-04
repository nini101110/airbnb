import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import "./Navigation.css";

export type NavigationVariant = "full" | "compact" | "detailed";

export interface NavigationSearchFields {
  where?: string;
  checkin?: string;
  checkout?: string;
  who?: string;
}

export interface NavigationProps extends HTMLAttributes<HTMLElement> {
  /** Layout style */
  variant?: NavigationVariant;
  /** Logo link destination */
  logoHref?: string;
  /** Logo click callback */
  onLogoClick?: () => void;
  /** Compact search placeholder text */
  searchPlaceholder?: string;
  /** Detailed search field labels */
  searchFields?: NavigationSearchFields;
  /** Search submit callback */
  onSearch?: () => void;
  /** "Become a Host" label text */
  hostLabel?: string;
  /** Host link click callback */
  onHostClick?: () => void;
  /** Show red notification dot on profile */
  hasNotifications?: boolean;
  /** Profile click callback */
  onProfileClick?: () => void;
  /** Globe/language button click callback */
  onGlobeClick?: () => void;
  /** Menu button click callback */
  onMenuClick?: () => void;
}

function AirbnbLogo() {
  return <img src="my-assets/images/airbnb-logo.png" alt="Airbnb" />;
}

function SearchIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <circle cx="7" cy="7" r="5" />
      <path d="M11 11l3.5 3.5" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
      <circle cx="8" cy="8" r="6" />
      <path d="M2 8h12M8 2c2 2 3 4 3 6s-1 4-3 6c-2-2-3-4-3-6s1-4 3-6z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M2 4h12M2 8h12M2 12h12" />
    </svg>
  );
}

function SearchField({ label, value }: { label?: string; value?: string }) {
  return (
    <div className="ds-navigation__search-field">
      {label && <p className="ds-navigation__search-label">{label}</p>}
      <p className="ds-navigation__search-value">{value || (label ? "Add" : "")}</p>
    </div>
  );
}

export const Navigation = forwardRef<HTMLElement, NavigationProps>(function Navigation(
  {
    variant = "full",
    logoHref = "/",
    onLogoClick,
    searchPlaceholder,
    searchFields,
    onSearch,
    hostLabel = "Become a Host",
    onHostClick,
    hasNotifications = false,
    onProfileClick,
    onGlobeClick,
    onMenuClick,
    className,
    children,
    ...rest
  },
  ref,
) {
  const classes = [
    "ds-navigation",
    `ds-navigation--${variant}`,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  const renderSearch = () => {
    if (variant === "detailed" && searchFields) {
      return (
        <div className="ds-navigation__search">
          <SearchField label="Where" value={searchFields.where || "Search destinations"} />
          <div className="ds-navigation__search-divider" />
          <SearchField label="Check-in" value={searchFields.checkin || "Add dates"} />
          <div className="ds-navigation__search-divider" />
          <SearchField label="Check-out" value={searchFields.checkout || "Add dates"} />
          <div className="ds-navigation__search-divider" />
          <SearchField label="Who" value={searchFields.who || "Add guests"} />
          <button className="ds-navigation__search-button" onClick={onSearch} aria-label="Search" type="button">
            <SearchIcon />
          </button>
        </div>
      );
    }

    const fields = searchPlaceholder
      ? searchPlaceholder.split("|").map((s) => s.trim())
      : ["Anywhere", "Any week", "Add guests"];

    return (
      <div className="ds-navigation__search">
        {fields.map((field, i) => (
          <div key={i}>
            {i > 0 && <div className="ds-navigation__search-divider" />}
            <div className="ds-navigation__search-field">
              <p className="ds-navigation__search-value">{field}</p>
            </div>
          </div>
        ))}
        <button className="ds-navigation__search-button" onClick={onSearch} aria-label="Search" type="button">
          <SearchIcon />
        </button>
      </div>
    );
  };

  return (
    <nav ref={ref} className={classes} data-testid="ds-navigation" {...rest}>
      {variant === "full" && (
        <>
          <a
            href={logoHref}
            className="ds-navigation__logo"
            onClick={(e) => {
              if (onLogoClick) {
                e.preventDefault();
                onLogoClick();
              }
            }}
            aria-label="Airbnb home"
          >
            <AirbnbLogo />
          </a>

          <div className="ds-navigation__search-wrap">
            {renderSearch()}
          </div>

          <div className="ds-navigation__actions">
            <a
              href="#"
              className="ds-navigation__host-link"
              onClick={(e) => {
                if (onHostClick) {
                  e.preventDefault();
                  onHostClick();
                }
              }}
            >
              {hostLabel}
            </a>

            <button className="ds-navigation__icon-btn" onClick={onGlobeClick} aria-label="Language" type="button">
              <GlobeIcon />
            </button>

            <button className="ds-navigation__icon-btn" onClick={onMenuClick} aria-label="Menu" type="button">
              <MenuIcon />
            </button>

            <button
              className="ds-navigation__profile"
              onClick={onProfileClick}
              aria-label="Profile"
              type="button"
            >
              {hasNotifications && <span className="ds-navigation__notification-dot" />}
            </button>
          </div>
        </>
      )}

      {variant !== "full" && renderSearch()}

      {children}
    </nav>
  );
});
