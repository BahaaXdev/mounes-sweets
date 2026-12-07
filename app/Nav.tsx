"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "./data";

type NavProps = {
  cartCount: number;
  mobileOpen: boolean;
  scrolled: boolean;
  hidden: boolean;
  onToggleMobile: () => void;
  onCloseMobile: () => void;
  onOpenCart: () => void;
};

export default function Nav({
  cartCount,
  mobileOpen,
  scrolled,
  hidden,
  onToggleMobile,
  onCloseMobile,
  onOpenCart,
}: NavProps) {
  const pathname = usePathname();

  const isActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <nav
      id="mounesCinematicNav"
      className={[
        "m-cinematic-nav",
        scrolled ? "is-scrolled" : "",
        hidden ? "is-hidden" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="m-cinematic-nav__inner">
        <Link
          href="/"
          className="m-nav-logo"
          aria-label="حلويات مؤنس"
          onClick={onCloseMobile}
        >
          <div className="m-nav-logo__mark">م</div>

          <div className="m-nav-logo__text">
            <span className="m-nav-logo__title">حلويات مؤنس</span>
            <span className="m-nav-logo__subtitle">عنوان الجودة</span>
          </div>
        </Link>

        <div className="m-nav-links">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`m-nav-link ${isActive(link.href) ? "is-active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="m-nav-actions">
          <a
            href="https://wa.me/963937253737"
            target="_blank"
            rel="noopener noreferrer"
            className="m-nav-whatsapp"
            aria-label="تواصل معنا عبر واتساب"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.198-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            واتساب
          </a>

          <button
            onClick={onOpenCart}
            className="m-nav-cart"
            aria-label="سلة التسوق"
            type="button"
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>

            <span
              id="cart-badge"
              className="m-nav-cart-badge"
              style={cartCount ? undefined : { display: "none" }}
            >
              {cartCount}
            </span>
          </button>

          <button
            onClick={onToggleMobile}
            className="m-nav-mobile-button"
            type="button"
            aria-label="القائمة"
            aria-expanded={mobileOpen}
          >
            {!mobileOpen && (
              <svg
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M4 7h16M4 12h16M4 17h16"
                />
              </svg>
            )}

            {mobileOpen && (
              <svg
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.8"
                  d="M6 6l12 12M18 6L6 18"
                />
              </svg>
            )}
          </button>
        </div>

        <div
          className="m-nav-mobile-menu"
          style={mobileOpen ? undefined : { display: "none" }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onToggleMobile}
              className={`m-mobile-link ${isActive(link.href) ? "is-active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
