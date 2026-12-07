"use client";

import Link from "next/link";
import { useState } from "react";
import Reveal from "../Reveal";
import { useCart } from "../cart";
import { formatPrice } from "../data";
import "../styles/inner.css";

type PlacedOrder = {
  number: string;
  name: string;
  count: number;
  total: number;
};

export default function CheckoutPage() {
  const { lines, count, total, clear } = useCart();

  const [payment, setPayment] = useState("cash");
  const [placed, setPlaced] = useState<PlacedOrder | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("customer_name") || "").trim();
    const phone = String(data.get("customer_phone") || "").trim();
    const address = String(data.get("customer_address") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (lines.length === 0) {
      setError("سلتك فارغة، أضف منتجاً قبل تأكيد الطلب.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer: { name, phone, address, notes },
          paymentMethod: payment,
          items: lines.map((line) => ({
            id: line.id,
            quantity: line.quantity,
          })),
        }),
      });

      const result = (await response.json().catch(() => null)) as
        | {
            ok?: boolean;
            error?: string;
            order?: { id: string; total: number; itemsCount: number };
          }
        | null;

      if (!response.ok || !result?.ok || !result.order) {
        setError(result?.error || "تعذر تسجيل الطلب. حاول مرة أخرى.");
        setSubmitting(false);
        return;
      }

      clear();
      setPlaced({
        number: result.order.id,
        name,
        count: result.order.itemsCount,
        total: result.order.total,
      });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch {
      setError("تعذر الاتصال بالخادم. تحقق من اتصالك وحاول مجدداً.");
      setSubmitting(false);
    }
  };

  if (placed) {
    return (
      <div className="m-inner" dir="rtl">
        <div className="m-inner__shell">
          <div className="m-inner-card m-success m-reveal is-visible">
            <div className="m-success__icon">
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
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>

            <h2>تم استلام طلبك</h2>

            <p>
              شكراً {placed.name || "لك"}! تم تسجيل طلبك بنجاح.
              سيتواصل معك فريق حلويات مؤنس لتأكيد التفاصيل ووقت التوصيل.
            </p>

            <div
              className="m-inner-card"
              style={{
                padding: "1rem 1.2rem",
                marginBottom: "1.4rem",
                display: "flex",
                justifyContent: "space-between",
                gap: ".8rem",
                flexWrap: "wrap",
                textAlign: "right",
              }}
            >
              <span style={{ color: "rgba(255,240,189,.55)", fontSize: ".75rem" }}>
                رقم الطلب: <strong style={{ color: "#ffe09a" }}>{placed.number}</strong>
              </span>
              <span style={{ color: "rgba(255,240,189,.55)", fontSize: ".75rem" }}>
                {placed.count} قطعة —{" "}
                <strong style={{ color: "#ffe09a" }}>
                  {formatPrice(placed.total)} ل.س
                </strong>
              </span>
            </div>

            <div className="m-success__actions">
              <Link href="/menu" className="m-btn m-btn--gold">
                متابعة التسوق
              </Link>
              <Link href="/" className="m-btn m-btn--ghost">
                العودة للرئيسية
              </Link>
            </div>
          </div>
        </div>

        <Reveal />
      </div>
    );
  }

  return (
    <div className="m-inner" dir="rtl">
      <div className="m-inner__shell">
        <header className="m-inner__hero m-reveal">
          <span className="m-inner__kicker">MOUNES SWEETS</span>

          <h1>
            إتمام <span>الطلب</span>
          </h1>

          <p className="m-inner__lead">
            خطوة أخيرة واحدة تفصلك عن طلبك. راجع ملخص الطلب، أدخل بيانات
            التوصيل، واختر طريقة الدفع.
          </p>

          <div className="m-inner__rule" />
        </header>

        {lines.length === 0 ? (
          <div className="m-inner-card m-checkout-empty m-reveal">
            <div className="m-checkout-empty__icon">
              <svg
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </div>

            <h2>السلة فارغة</h2>
            <p>
              لسا ما اخترت شي؟ اكتشف تشكيلتنا من الحلويات الدمشقية الفاخرة
              وأضف ما يعجبك قبل إتمام الطلب.
            </p>

            <Link href="/menu" className="m-btn m-btn--gold">
              اكتشف المنيو
            </Link>
          </div>
        ) : (
          <div className="m-checkout-grid">
            <aside className="m-inner-card m-checkout-summary m-reveal">
              <h2>ملخص الطلب</h2>

              <div className="m-checkout-lines">
                {lines.map((line) => (
                  <div className="m-checkout-line" key={line.id}>
                    <img src={line.image} alt={line.name} loading="lazy" />

                    <div className="m-checkout-line__main">
                      <span>
                        {line.name} × {line.quantity}
                      </span>
                      <strong>
                        {formatPrice(line.price * line.quantity)} ل.س
                      </strong>
                    </div>
                  </div>
                ))}
              </div>

              <div className="m-checkout-total">
                <span>
                  الإجمالي · {count} {count === 1 ? "قطعة" : "قطع"}
                </span>
                <strong>
                  {formatPrice(total)} <small>ل.س</small>
                </strong>
              </div>

              <p className="m-form-note" style={{ marginTop: "1rem" }}>
                التوصيل متاح داخل دمشق وجرمانا. سيتم تأكيد وقت التوصيل هاتفياً
                بعد استلام الطلب.
              </p>

              <Link
                href="/cart"
                className="m-btn m-btn--ghost"
                style={{ width: "100%", marginTop: ".9rem" }}
              >
                العودة للسلة
              </Link>
            </aside>

            <form
              className="m-checkout-form m-reveal"
              onSubmit={handleSubmit}
            >
              <div className="m-inner-card m-checkout-block">
                <h2>بيانات الزبون</h2>

                <div className="m-form-grid">
                  <div className="m-field">
                    <label htmlFor="checkout-name">الاسم الكامل *</label>
                    <input
                      id="checkout-name"
                      type="text"
                      name="customer_name"
                      required
                      placeholder="أدخل اسمك الكامل"
                      autoComplete="name"
                    />
                  </div>

                  <div className="m-field">
                    <label htmlFor="checkout-phone">رقم الهاتف *</label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      name="customer_phone"
                      required
                      placeholder="09XXXXXXXXX"
                      autoComplete="tel"
                      dir="ltr"
                      style={{ textAlign: "right" }}
                    />
                  </div>

                  <div className="m-field m-field--full">
                    <label htmlFor="checkout-address">العنوان التفصيلي *</label>
                    <textarea
                      id="checkout-address"
                      name="customer_address"
                      required
                      rows={3}
                      placeholder="العنوان التفصيلي في جرمانا / دمشق"
                    />
                  </div>

                  <div className="m-field m-field--full" style={{ marginBottom: 0 }}>
                    <label htmlFor="checkout-notes">ملاحظات (اختياري)</label>
                    <textarea
                      id="checkout-notes"
                      name="notes"
                      rows={2}
                      placeholder="أي ملاحظات خاصة بالطلب..."
                    />
                  </div>
                </div>
              </div>

              <div className="m-inner-card m-checkout-block">
                <h2>طريقة الدفع</h2>

                <div className="m-payment-options">
                  <label className="m-payment-option">
                    <input
                      type="radio"
                      name="payment_method"
                      value="cash"
                      checked={payment === "cash"}
                      onChange={() => setPayment("cash")}
                    />
                    <div>
                      <strong>نقداً عند الاستلام 💵</strong>
                      <span>ادفع نقداً للسائق عند التوصيل</span>
                    </div>
                  </label>

                  <label className="m-payment-option">
                    <input
                      type="radio"
                      name="payment_method"
                      value="bank_transfer"
                      checked={payment === "bank_transfer"}
                      onChange={() => setPayment("bank_transfer")}
                    />
                    <div>
                      <strong>تحويل بنكي 🏦</strong>
                      <span>يتواصل معك فريقنا لتوفير تفاصيل الحساب</span>
                    </div>
                  </label>
                </div>
              </div>

              {error ? (
                <p className="m-form-error" role="alert">
                  {error}
                </p>
              ) : null}

              <button
                type="submit"
                className="m-btn m-btn--gold m-form-submit"
                disabled={submitting}
              >
                {submitting ? (
                  <span className="m-form-spinner" aria-hidden="true" />
                ) : (
                  <svg
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    style={{ marginInlineEnd: ".5rem" }}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                )}
                {submitting ? "جارٍ تسجيل الطلب..." : "تأكيد الطلب"}
              </button>

              <p className="m-form-note" style={{ textAlign: "center" }}>
                سيتم التواصل معك هاتفياً لتأكيد الطلب ووقت التوصيل.
              </p>
            </form>
          </div>
        )}
      </div>

      <Reveal />
    </div>
  );
}
