"use client";

import Link from "next/link";
import { useState } from "react";
import Reveal from "../Reveal";
import { workingHours } from "../data";
import "../styles/inner.css";

export default function ContactPage() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  return (
    <div className="m-inner" dir="rtl">
      <div className="m-inner__shell">
        <header className="m-inner__hero m-reveal">
          <span className="m-inner__kicker">MOUNES SWEETS</span>

          <h1>
            اتصل <span>بنا</span>
          </h1>

          <p className="m-inner__lead">
            نحب أن نسمع منك! تواصل معنا لأي استفسار أو طلب، وفريقنا جاهز
            لمساعدتك.
          </p>

          <div className="m-inner__rule" />
        </header>

        <div className="m-contact-grid">
          <div className="m-inner-card m-contact-form m-reveal">
            {sent ? (
              <div style={{ textAlign: "center", padding: "1rem 0" }}>
                <div className="m-success__icon" style={{ marginBottom: "1rem" }}>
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

                <h2 style={{ marginBottom: ".6rem" }}>تم إرسال رسالتك</h2>

                <p
                  style={{
                    color: "rgba(255,240,189,.6)",
                    fontSize: ".8rem",
                    lineHeight: 1.9,
                    margin: "0 auto 1.4rem",
                    maxWidth: "24rem",
                  }}
                >
                  شكراً لتواصلك مع حلويات مؤنس. سنرد عليك في أقرب وقت ممكن.
                </p>

                <button
                  type="button"
                  className="m-btn m-btn--ghost"
                  onClick={() => setSent(false)}
                >
                  إرسال رسالة أخرى
                </button>
              </div>
            ) : (
              <>
                <h2>أرسل لنا رسالة</h2>

                <form onSubmit={handleSubmit}>
                  <div className="m-form-grid">
                    <div className="m-field m-field--full">
                      <label htmlFor="contact-name">الاسم الكامل *</label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        placeholder="أدخل اسمك"
                        autoComplete="name"
                      />
                    </div>

                    <div className="m-field">
                      <label htmlFor="contact-email">البريد الإلكتروني *</label>
                      <input
                        id="contact-email"
                        type="email"
                        name="email"
                        required
                        placeholder="example@email.com"
                        autoComplete="email"
                        dir="ltr"
                        style={{ textAlign: "right" }}
                      />
                    </div>

                    <div className="m-field">
                      <label htmlFor="contact-phone">رقم الهاتف *</label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        placeholder="09XXXXXXXXX"
                        autoComplete="tel"
                        dir="ltr"
                        style={{ textAlign: "right" }}
                      />
                    </div>

                    <div className="m-field m-field--full">
                      <label htmlFor="contact-subject">الموضوع *</label>
                      <input
                        id="contact-subject"
                        type="text"
                        name="subject"
                        required
                        placeholder="موضوع رسالتك"
                      />
                    </div>

                    <div className="m-field m-field--full">
                      <label htmlFor="contact-message">الرسالة *</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        required
                        rows={5}
                        placeholder="اكتب رسالتك هنا..."
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="m-btn m-btn--gold m-form-submit"
                  >
                    إرسال الرسالة
                  </button>

                  <p className="m-form-note">
                    * جميع الحقول مطلوبة. بياناتك تُستخدم فقط للرد على رسالتك.
                  </p>
                </form>
              </>
            )}
          </div>

          <div className="m-contact-info">
            <div className="m-inner-card m-contact-card m-reveal">
              <div className="m-contact-card__icon">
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
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>

              <div>
                <h3>اتصل بنا</h3>
                <p dir="ltr" style={{ textAlign: "right" }}>
                  0937253737
                </p>
                <p dir="ltr" style={{ textAlign: "right" }}>
                  0115613190
                </p>
              </div>
            </div>

            <a
              href="https://wa.me/963937253737"
              target="_blank"
              rel="noopener noreferrer"
              className="m-inner-card m-contact-card m-reveal"
            >
              <div className="m-contact-card__icon m-contact-card__icon--green">
                <svg
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.198-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                </svg>
              </div>

              <div>
                <h3>واتساب</h3>
                <p>أرسل رسالة مباشرة</p>
                <span className="m-contact-card__link">تواصل الآن</span>
              </div>
            </a>

            <div className="m-inner-card m-contact-card m-reveal">
              <div className="m-contact-card__icon">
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
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
              </div>

              <div>
                <h3>العنوان</h3>
                <p>دمشق – جرمانا – ساحة السيوف</p>
              </div>
            </div>

            <div className="m-inner-card m-contact-card m-reveal">
              <div className="m-contact-card__icon">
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
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>

              <div>
                <h3>أوقات العمل</h3>
                <p>يومياً من 06:00 صباحاً حتى 23:00 مساءً</p>
                <p style={{ color: "rgba(255,240,189,.38)" }}>
                  {workingHours[5].day}: حتى 00:00 · {workingHours[6].day}: حتى
                  23:30
                </p>
              </div>
            </div>

            <div className="m-map-card m-reveal">
              <div className="m-map-card__content">
                <div className="m-map-card__pin">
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
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>

                <strong>جرمانا – ساحة السيوف</strong>
                <span>دمشق، سوريا</span>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Jaramana+Swords+Square+Damascus"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  افتح الموقع على الخريطة
                </a>
              </div>
            </div>
          </div>
        </div>

        <div
          className="m-reveal"
          style={{
            marginTop: "2.2rem",
            textAlign: "center",
          }}
        >
          <Link href="/menu" className="m-btn m-btn--ghost">
            تصفح المنيو
          </Link>
        </div>
      </div>

      <Reveal />
    </div>
  );
}
