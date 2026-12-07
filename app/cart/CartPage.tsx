"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useCart } from "../cart";
import { formatPrice } from "../data";
import "../styles/cart.css";

export default function CartPage() {
  const { lines, count, total, increase, decrease, remove } = useCart();
  const pageRef = useRef<HTMLDivElement>(null);

  /* Reveal-on-scroll, mirrors the live cart */

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return;

    const elements = Array.from(
      root.querySelectorAll<HTMLElement>(".m-cart-reveal:not(.is-visible)"),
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
  }, [lines.length]);

  /* Ambient mouse light, same camera behaviour as the menu */

  useEffect(() => {
    const element = pageRef.current;
    if (!element) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
        currentX += (targetX - currentX) * 0.08;
        currentY += (targetY - currentY) * 0.08;

        element.style.setProperty("--cart-mx", currentX.toFixed(4));
        element.style.setProperty("--cart-my", currentY.toFixed(4));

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

  return (
    <div className="m-cart-page" id="mounesCartPage" dir="rtl" ref={pageRef}>
      <div className="m-cart-grain" aria-hidden="true" />
      <div className="m-cart-orb m-cart-orb--one" aria-hidden="true" />
      <div className="m-cart-orb m-cart-orb--two" aria-hidden="true" />

      <div className="m-cart-shell">
        <header className="m-cart-header m-cart-reveal is-visible">
          <div className="m-cart-kicker">MOUNES SWEETS</div>

          <h1 className="m-cart-title">
            سلة <span>التسوق</span>
          </h1>

          <p className="m-cart-description">
            اختياراتك من حلويات مؤنس أصبحت جاهزة. راجع تفاصيل طلبك، عدّل
            الكميات، ثم انتقل لإتمام الطلب.
          </p>
        </header>

        {lines.length === 0 ? (
          <section className="m-cart-empty m-cart-glass m-cart-reveal is-visible">
            <div className="m-cart-empty__icon">
              <svg
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.2"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>

            <h2 className="m-cart-empty__title">السلة فارغة</h2>

            <p className="m-cart-empty__text">
              ما اخترت شي لسا. استكشف تشكيلة حلويات مؤنس واختار الحلو اللي
              بتحبه.
            </p>

            <Link href="/menu" className="m-cart-empty__button">
              <span>استكشف المنيو</span>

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
                  d="M5 12h14m0 0l-5-5m5 5l-5 5"
                />
              </svg>
            </Link>
          </section>
        ) : (
          <div className="m-cart-layout">
            <section
              className="m-cart-products m-cart-glass m-cart-reveal is-visible"
              aria-label="محتويات السلة"
            >
              {lines.map((line) => (
                <article className="m-cart-product" key={line.id}>
                  <div className="m-cart-product__image">
                    <img src={line.image} alt={line.name} loading="lazy" />
                  </div>

                  <div className="m-cart-product__info">
                    <div className="m-cart-product__brand">حلويات مؤنس</div>

                    <h2 className="m-cart-product__name">
                      <Link href={`/product/${line.slug}`}>{line.name}</Link>
                    </h2>

                    <div className="m-cart-product__unit-price">
                      {formatPrice(line.price)} ل.س للقطعة
                    </div>
                  </div>

                  <div className="m-cart-product__actions">
                    <div className="m-cart-quantity">
                      <button
                        type="button"
                        onClick={() => decrease(line.id)}
                        aria-label={`إنقاص كمية ${line.name}`}
                      >
                        −
                      </button>

                      <span aria-live="polite">{line.quantity}</span>

                      <button
                        type="button"
                        onClick={() => increase(line.id)}
                        aria-label={`زيادة كمية ${line.name}`}
                        disabled={line.quantity >= 99}
                      >
                        +
                      </button>
                    </div>

                    <div className="m-cart-subtotal">
                      {formatPrice(line.price * line.quantity)} ل.س
                    </div>

                    <button
                      type="button"
                      className="m-cart-remove"
                      onClick={() => remove(line.id)}
                      aria-label={`حذف ${line.name}`}
                      title="حذف المنتج"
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
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                    </button>
                  </div>
                </article>
              ))}
            </section>

            <aside
              className="m-cart-summary m-cart-glass m-cart-reveal is-visible"
              aria-label="ملخص الطلب"
            >
              <div className="m-cart-summary__top">
                <h2 className="m-cart-summary__title">ملخص الطلب</h2>
                <span className="m-cart-summary__dot" aria-hidden="true" />
              </div>

              <div className="m-cart-summary__row">
                <span>المنتجات</span>
                <strong>{lines.length}</strong>
              </div>

              <div className="m-cart-summary__row">
                <span>عدد القطع</span>
                <strong>{count}</strong>
              </div>

              <div className="m-cart-summary__total">
                <span className="m-cart-summary__total-label">
                  المجموع الكلي
                </span>

                <div>
                  <span className="m-cart-summary__price">
                    {formatPrice(total)}
                  </span>
                  <span className="m-cart-summary__currency">ل.س</span>
                </div>
              </div>

              <Link href="/checkout" className="m-cart-checkout">
                <span>التوجه لإتمام الطلب</span>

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
                    d="M4 12h15m0 0l-5-5m5 5l-5 5"
                  />
                </svg>
              </Link>

              <Link href="/menu" className="m-cart-continue">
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
                    d="M15 18l-6-6 6-6"
                  />
                </svg>
                متابعة التسوق
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
