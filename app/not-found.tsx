import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "الصفحة غير موجودة",
};

export default function NotFound() {
  return (
    <main
      className="m-cinematic-page"
      dir="rtl"
      style={{
        minHeight: "100dvh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "7rem 1.5rem",
        textAlign: "center",
      }}
    >
      <div className="m-grain" aria-hidden="true" />
      <div className="m-vignette" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 2, maxWidth: "560px" }}>
        <div className="m-eyebrow">خطأ 404</div>

        <h1
          className="m-hero__title"
          style={{
            fontSize: "clamp(2.4rem, 7vw, 4.2rem)",
            margin: "1.2rem 0 0.8rem",
          }}
        >
          الصفحة <span className="m-gold-gradient">غير موجودة</span>
        </h1>

        <p
          style={{
            color: "rgba(255,240,189,.7)",
            lineHeight: 2,
            marginBottom: "2rem",
          }}
        >
          يبدو أن الرابط الذي فتحته غير صحيح أو أن الصفحة تم نقلها. يمكنك
          العودة للرئيسية أو استكشاف تشكيلة الحلويات في المنيو.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: ".7rem",
          }}
        >
          <Link href="/" className="m-btn m-btn--gold">
            العودة للرئيسية
          </Link>

          <Link href="/menu" className="m-btn m-btn--ghost">
            تصفح المنيو
          </Link>
        </div>
      </div>
    </main>
  );
}
