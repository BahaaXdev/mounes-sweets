"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useCart } from "../cart";
import { formatPrice, type Product } from "../data";
import "../styles/product.css";

const categoryTags: Record<string, string[]> = {
  arabic: ["وصفة دمشقية", "مكسرات مختارة", "قطر طبيعي"],
  western: ["وصفة فرنسية", "كريمة طازجة", "تحضير يومي"],
  cake: ["كيك طازج", "شوكولاتة فاخرة", "مناسبات"],
  pastry: ["بتيفور", "إكلير", "قوام مقرمش"],
  bread: ["مخبوزات", "عجين طبيعي", "طازج يومياً"],
  offers: ["طقم فاخر", "هدية مناسبة", "تغليف ذهبي"],
};

export default function ProductView({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const { add } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [toast, setToast] = useState(false);
  const toastTimer = useRef<number | null>(null);

  const tags = categoryTags[product.category] ?? [];

  useEffect(() => {
    return () => {
      if (toastTimer.current !== null) {
        window.clearTimeout(toastTimer.current);
      }
    };
  }, []);

  const handleAdd = (item: Product, amount: number) => {
    add(item, amount);

    setToast(true);

    if (toastTimer.current !== null) {
      window.clearTimeout(toastTimer.current);
    }

    toastTimer.current = window.setTimeout(() => setToast(false), 2400);
  };

  return (
    <div className="m-pdetail" dir="rtl">
      <div className="m-pdetail__shell">
        <nav className="m-pdetail-breadcrumb" aria-label="مسار التنقل">
          <Link href="/">الرئيسية</Link>
          <span className="m-pdetail-breadcrumb__sep">‹</span>
          <Link href="/menu">المنيو</Link>
          <span className="m-pdetail-breadcrumb__sep">‹</span>
          <Link href={`/menu/${product.category}`}>{product.categoryLabel}</Link>
          <span className="m-pdetail-breadcrumb__sep">‹</span>
          <span className="m-pdetail-breadcrumb__current">{product.name}</span>
        </nav>

        <section className="m-pdetail-hero">
          <div className="m-pdetail-media">
            <img src={product.image} alt={product.name} />

            <span className="m-pdetail-media__frame" aria-hidden="true" />

            {product.badge && (
              <span className="m-pdetail-media__badge">{product.badge}</span>
            )}
          </div>

          <div className="m-pdetail-info">
            <span className="m-pdetail-kicker">{product.categoryLabel}</span>

            <h1>
              {product.name.split(" ").slice(0, -1).join(" ")}{" "}
              <span>{product.name.split(" ").slice(-1)}</span>
            </h1>

            <p className="m-pdetail-desc">{product.description}</p>

            <div className="m-pdetail-price-card">
              <div className="m-pdetail-price-card__value">
                {formatPrice(product.price)}
                <small>ل.س</small>
              </div>

              <div className="m-pdetail-price-card__note">
                <strong>السعر للقطعة الواحدة</strong>
                تُحضّر طازجة يومياً في فرع جرمانا
              </div>
            </div>

            <div className="m-pdetail-tags">
              {tags.map((tag) => (
                <span className="m-pdetail-tag" key={tag}>
                  {tag}
                </span>
              ))}
            </div>

            <div className="m-pdetail-buy">
              <div className="m-pdetail-qty" aria-label="الكمية">
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                  disabled={quantity <= 1}
                  aria-label="إنقاص الكمية"
                >
                  −
                </button>

                <span aria-live="polite">{quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.min(99, current + 1))
                  }
                  disabled={quantity >= 99}
                  aria-label="زيادة الكمية"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="m-pdetail-add"
                onClick={() => handleAdd(product, quantity)}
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
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
                أضف إلى السلة
              </button>
            </div>

            <div className="m-pdetail-meta">
              <div className="m-pdetail-meta__item">
                <svg
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1h-1m1-1h5m-9 0a2 2 0 104 0m-4 0a2 2 0 114 0m5-1a2 2 0 11-4 0m4 0a2 2 0 104 0m-1-5V7a1 1 0 00-1-1h-3"
                  />
                </svg>
                <span>
                  <strong>توصيل داخل دمشق وجرمانا</strong>
                  اطلب الآن ويصلك في أسرع وقت
                </span>
              </div>

              <div className="m-pdetail-meta__item">
                <svg
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <span>
                  <strong>للطلب والاستفسار</strong>
                  0937 253 737 · 011 561 3190
                </span>
              </div>
            </div>
          </div>
        </section>

        {related.length > 0 && (
          <section className="m-pdetail-related" aria-label="منتجات مشابهة">
            <div className="m-pdetail-related__head">
              <h2>
                منتجات <span>مشابهة</span>
              </h2>

              <Link href={`/menu/${product.category}`}>
                عرض كل {product.categoryLabel}
              </Link>
            </div>

            <div className="m-pdetail-grid">
              {related.map((item) => (
                <article className="m-pdetail-card" key={item.id}>
                  <Link
                    href={`/product/${item.slug}`}
                    className="m-pdetail-card__image"
                  >
                    <img src={item.image} alt={item.name} loading="lazy" />
                  </Link>

                  <div className="m-pdetail-card__body">
                    <span className="m-pdetail-card__category">
                      {item.categoryLabel}
                    </span>

                    <h3>
                      <Link href={`/product/${item.slug}`}>{item.name}</Link>
                    </h3>

                    <div className="m-pdetail-card__footer">
                      <span className="m-pdetail-card__price">
                        {formatPrice(item.price)} <small>ل.س</small>
                      </span>

                      <button
                        type="button"
                        className="m-pdetail-card__add"
                        onClick={() => handleAdd(item, 1)}
                        aria-label={`أضف ${item.name} إلى السلة`}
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
                            strokeWidth="2.2"
                            d="M12 4v16m8-8H4"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>

      {toast && <div className="m-pdetail-toast">تمت الإضافة إلى السلة ✓</div>}
    </div>
  );
}
