"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "../cart";
import {
  formatPrice,
  menuCategories,
  products,
  type Product,
} from "../data";
import "../styles/menu.css";

const PAGE_SIZE = 12;

/* The live menu still carries an obvious test product:
   «بقلاوة مرة — ليس للاكل — 500 ل.س». Hide it from the demo. */

const catalogue = products.filter((product) => product.id !== 22);

const categoryCounts = menuCategories.reduce<Record<string, number>>(
  (counts, category) => {
    counts[category.key] =
      category.key === "all"
        ? catalogue.length
        : catalogue.filter((product) => product.category === category.key)
            .length;
    return counts;
  },
  {},
);

function matchesQuery(product: Product, query: string) {
  if (!query) return true;

  const needle = query.trim().toLowerCase();
  if (!needle) return true;

  return (
    product.name.toLowerCase().includes(needle) ||
    product.description.toLowerCase().includes(needle) ||
    product.categoryLabel.toLowerCase().includes(needle)
  );
}

export default function MenuPage({ category }: { category: string }) {
  const { add } = useCart();
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const categoryProducts = useMemo(
    () =>
      category === "all"
        ? catalogue
        : catalogue.filter((product) => product.category === category),
    [category],
  );

  const filtered = useMemo(
    () => categoryProducts.filter((product) => matchesQuery(product, query)),
    [categoryProducts, query],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const visible = useMemo(() => {
    if (category !== "all") return filtered;

    const start = (safePage - 1) * PAGE_SIZE;
    return filtered.slice(start, start + PAGE_SIZE);
  }, [category, filtered, safePage]);

  const from = filtered.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const to = Math.min(filtered.length, safePage * PAGE_SIZE);

  /* Any new filter/search changes the result set: go back to page one */

  useEffect(() => {
    setPage(1);
  }, [category, query]);

  /* Reveal-on-scroll (CSS handles the transition) */

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(".m-menu-reveal:not(.is-visible)"),
    );

    if (!("IntersectionObserver" in window)) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    /* Hydration fallback: if JS fails to reveal elements after a few
       seconds, force‑make them visible so the page never stays blank. */
    setTimeout(() => {
      document.querySelectorAll(".m-reveal:not(.is-visible)").forEach(el => el.classList.add("is-visible"));
    }, 2500);

    return () => observer.disconnect();
  }, [category, query, safePage]);

  /* Cinematic mouse camera, same behaviour as the live menu */

  useEffect(() => {
    const element = pageRef.current;
    if (!element) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let frame: number | null = null;

    const onMouseMove = (event: MouseEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2;
      targetY = (event.clientY / window.innerHeight - 0.5) * 2;

      if (frame !== null) return;

      const step = () => {
        currentX += (targetX - currentX) * 0.075;
        currentY += (targetY - currentY) * 0.075;

        element.style.setProperty("--menu-mx", currentX.toFixed(4));
        element.style.setProperty("--menu-my", currentY.toFixed(4));

        if (
          Math.abs(targetX - currentX) > 0.001 ||
          Math.abs(targetY - currentY) > 0.001
        ) {
          frame = window.requestAnimationFrame(step);
        } else {
          frame = null;
        }
      };

      frame = window.requestAnimationFrame(step);
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  const goToPage = (next: number) => {
    setPage(Math.min(totalPages, Math.max(1, next)));

    const grid = gridRef.current;
    if (grid) {
      const top =
        grid.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <div className="m-menu-page" id="mounesMenuPage" ref={pageRef} dir="rtl">
      <div className="m-menu-grain" aria-hidden="true" />
      <div className="m-menu-vignette" aria-hidden="true" />
      <div className="m-menu-background" aria-hidden="true" />
      <div className="m-menu-mouse-light" aria-hidden="true" />

      <section className="m-menu-hero" aria-label="منيو حلويات مؤنس">
        <div className="m-menu-hero__rings" aria-hidden="true" />

        <div className="m-menu-hero__content">
          <div className="m-menu-reveal">
            <div className="m-menu-eyebrow">اكتشف تشكيلتنا</div>

            <h1>
              منيو
              <br />
              <span className="m-menu-gold-gradient">مؤنس</span>
            </h1>

            <p className="m-menu-hero__subtitle">
              من الحلويات الشرقية الأصيلة إلى الحلويات الغربية والكيك
              والمعجنات، اختر ما يناسب لحظتك من تشكيلة صُنعت بعناية.
            </p>

            <div className="m-menu-hero__line" />
          </div>
        </div>
      </section>

      <section className="m-menu-section" id="menuProducts">
        <div className="m-menu-section__inner">
          <nav
            className="m-menu-categories m-menu-reveal"
            aria-label="تصنيفات المنتجات"
          >
            <div className="m-menu-categories__inner">
              {menuCategories.map((item) => {
                const isActive =
                  item.key === category ||
                  (category === "all" && item.key === "all");

                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className={`m-menu-category ${
                      isActive ? "is-active" : ""
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    <span>{item.label}</span>

                    {item.key !== "all" && (
                      <span className="m-menu-category__count">
                        {categoryCounts[item.key]}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="m-menu-toolbar m-menu-reveal">
            <div className="m-menu-toolbar__title">
              <span className="m-menu-toolbar__eyebrow">تشكيلتنا</span>

              <h2>
                اختر
                <span className="m-menu-gold-gradient">مزاجك</span>
              </h2>
            </div>

            <div className="m-menu-search">
              <svg
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>

              <input
                type="text"
                id="menu-search-input"
                placeholder="ابحث عن حلوى..."
                autoComplete="off"
                aria-label="البحث عن المنتجات"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>
          </div>

          <div className="m-menu-products" id="m-menu-products-grid" ref={gridRef}>
            {visible.map((product) => (
              <article
                className="m-menu-product m-menu-reveal"
                data-category={product.category}
                key={product.id}
              >
                <div className="m-menu-product__image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />
                </div>

                {product.badge && (
                  <span className="m-menu-product__badge">
                    {product.badge}
                  </span>
                )}

                <span className="m-menu-product__price-badge">
                  {formatPrice(product.price)} ل.س
                </span>

                <div className="m-menu-product__content">
                  <span className="m-menu-product__category">
                    {product.categoryLabel}
                  </span>

                  <h3>{product.name}</h3>

                  <p className="m-menu-product__description">
                    {product.description}
                  </p>

                  <div className="m-menu-product__bottom">
                    <span className="m-menu-product__price">
                      {formatPrice(product.price)}
                      <small>ل.س</small>
                    </span>

                    <div className="m-menu-product__actions">
                      <Link
                        href={`/product/${product.slug}`}
                        className="m-menu-product__details"
                        aria-label={`عرض ${product.name}`}
                      >
                        التفاصيل
                      </Link>

                      <button
                        type="button"
                        className="m-menu-product__add"
                        aria-label={`أضف ${product.name} إلى السلة`}
                        onClick={() => add(product)}
                      >
                        <svg
                          width="15"
                          height="15"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                        أضف
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}

            <div
              className={`m-menu-no-results ${
                filtered.length === 0 ? "is-visible" : ""
              }`}
              id="m-menu-no-results"
            >
              <h3>لم نجد ما تبحث عنه</h3>
              <p>جرّب اسم حلوى مختلف أو كلمة بحث أخرى.</p>
            </div>
          </div>

          {category === "all" && filtered.length > PAGE_SIZE && (
            <div className="m-menu-pagination m-menu-reveal is-visible">
              <nav role="navigation" aria-label="تصفح صفحات المنيو">
                <div>
                  عرض {formatPrice(from)}–{formatPrice(to)} من{" "}
                  {formatPrice(filtered.length)} منتج
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage === 1}
                    aria-label="الصفحة السابقة"
                  >
                    السابق
                  </button>

                  {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                    (pageNumber) => (
                      <button
                        type="button"
                        key={pageNumber}
                        onClick={() => goToPage(pageNumber)}
                        aria-current={
                          pageNumber === safePage ? "page" : undefined
                        }
                        aria-label={`الصفحة ${pageNumber}`}
                      >
                        {pageNumber}
                      </button>
                    ),
                  )}

                  <button
                    type="button"
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage === totalPages}
                    aria-label="الصفحة التالية"
                  >
                    التالي
                  </button>
                </div>
              </nav>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
