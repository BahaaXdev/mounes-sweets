"use client";

import Link from "next/link";
import { formatPrice, type Product } from "./data";

export type CartLine = Product & { quantity: number };

type CartDrawerProps = {
  open: boolean;
  lines: CartLine[];
  onClose: () => void;
  onIncrease: (id: number) => void;
  onDecrease: (id: number) => void;
  onRemove: (id: number) => void;
};

export default function CartDrawer({
  open,
  lines,
  onClose,
  onIncrease,
  onDecrease,
  onRemove,
}: CartDrawerProps) {
  const count = lines.reduce((total, line) => total + line.quantity, 0);
  const total = lines.reduce(
    (sum, line) => sum + line.price * line.quantity,
    0,
  );

  return (
    <>
      <div
        id="cart-overlay"
        className={`fixed inset-0 ${open ? "is-open" : ""}`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        id="cart-sidebar"
        className={`cart-sidebar ${open ? "is-open" : ""}`}
        aria-label="سلة المشتريات"
        aria-hidden={!open}
      >
        <div className="m-cart-shell">
          <header className="m-cart-header">
            <div className="m-cart-header-top">
              <div className="m-cart-title-wrap">
                <div className="m-cart-title-icon">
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
                </div>

                <div>
                  <h2 className="m-cart-title">سلة المشتريات</h2>
                  <p className="m-cart-subtitle">اختياراتك من حلويات مؤنس</p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="m-cart-close"
                aria-label="إغلاق السلة"
                type="button"
              >
                <svg
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.8"
                    d="M6 6l12 12M18 6L6 18"
                  />
                </svg>
              </button>
            </div>

            {count > 0 && (
              <div className="m-cart-count-label">
                <span className="m-cart-count-dot" />
                <span>
                  {count} {count === 1 ? "قطعة" : "قطع"} في السلة
                </span>
              </div>
            )}
          </header>

          <div className="m-cart-content">
            {count === 0 ? (
              <div className="m-cart-empty">
                <div className="m-cart-empty-icon">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.2"
                      d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                    />
                  </svg>
                </div>

                <h3 className="m-cart-empty-title">السلة فارغة</h3>

                <p className="m-cart-empty-text">
                  لسا ما اخترت شي؟ اكتشف تشكيلتنا من الحلويات الدمشقية
                  الفاخرة.
                </p>

                <Link
                  href="/menu"
                  onClick={onClose}
                  className="m-cart-empty-link"
                >
                  اكتشف المنيو
                </Link>
              </div>
            ) : (
              lines.map((line) => (
                <article className="m-cart-item" key={line.id}>
                  <div className="m-cart-item-image-wrap">
                    <img
                      src={line.image}
                      alt={line.name}
                      className="m-cart-item-image"
                    />
                  </div>

                  <div className="m-cart-item-main">
                    <div className="m-cart-item-top">
                      <h3 className="m-cart-item-name">{line.name}</h3>
                      <p className="m-cart-item-price">
                        {formatPrice(line.price)} ل.س
                      </p>
                    </div>

                    <div className="m-cart-item-bottom">
                      <div className="m-cart-quantity">
                        <button
                          type="button"
                          title="إنقاص الكمية"
                          className={`m-cart-qty-button ${
                            line.quantity <= 1 ? "m-cart-qty-disabled" : ""
                          }`}
                          onClick={() => onDecrease(line.id)}
                          disabled={line.quantity <= 1}
                        >
                          −
                        </button>

                        <span className="m-cart-qty-number">
                          {line.quantity}
                        </span>

                        <button
                          type="button"
                          title="زيادة الكمية"
                          className="m-cart-qty-button"
                          onClick={() => onIncrease(line.id)}
                        >
                          +
                        </button>
                      </div>

                      <span className="m-cart-line-total">
                        {formatPrice(line.price * line.quantity)} ل.س
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="m-cart-remove"
                    title="حذف المنتج"
                    aria-label="حذف المنتج"
                    onClick={() => onRemove(line.id)}
                  >
                    <svg
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="1.8"
                        d="M6 7h12M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2m2 0v11a1 1 0 01-1 1H8a1 1 0 01-1-1V7m3 4v5m4-5v5"
                      />
                    </svg>
                  </button>
                </article>
              ))
            )}
          </div>

          {count > 0 && (
            <footer className="m-cart-footer">
              <div className="m-cart-total-row">
                <span className="m-cart-total-label">المجموع الكلي</span>
                <span className="m-cart-total-value">
                  {formatPrice(total)}{" "}
                  <small
                    style={{
                      fontFamily: "'Cairo',sans-serif",
                      fontSize: ".55em",
                      color: "rgba(255,240,189,.55)",
                    }}
                  >
                    {" "}
                    ل.س{" "}
                  </small>
                </span>
              </div>

              <Link href="/cart" className="m-cart-checkout" onClick={onClose}>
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
                    d="M5 12h14M13 6l6 6-6 6"
                  />
                </svg>

                <span>إتمام الطلب</span>
              </Link>

              <Link href="/cart" className="m-cart-view-all" onClick={onClose}>
                عرض السلة كاملة
              </Link>
            </footer>
          )}
        </div>
      </aside>
    </>
  );
}
