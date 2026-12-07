import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "../Reveal";
import SiteShell from "../SiteShell";
import "../styles/inner.css";

export const metadata: Metadata = {
  title: "من نحن",
  description:
    "قصة حلويات مؤنس — أكثر من 100 عام من التقاليد الدمشقية، حلويات تجمع بين الأصالة والفخامة في قلب جرمانا.",
};

const stats = [
  { value: "100+", label: "عام من الخبزة" },
  { value: "150+", label: "منتج متنوع" },
  { value: "50k+", label: "زبون سعيد" },
  { value: "24/7", label: "خدمة عملاء" },
];

const values = [
  {
    title: "جودة الإنتاج",
    text: "نفحص كل منتج قبل التقديم",
    icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
  },
  {
    title: "نظافة تامة",
    text: "محل نظيف ومعقم باستمرار",
    icon: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z",
  },
  {
    title: "خدمة الزبون",
    text: "نستمع لملاحظاتك دائماً",
    icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z",
  },
];

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="m-inner" dir="rtl">
        <div className="m-inner__shell">
          <header className="m-inner__hero m-reveal">
            <span className="m-inner__kicker">MOUNES SWEETS</span>

            <h1>
              من <span>نحن</span>
            </h1>

            <p className="m-inner__lead">
              حكاية حلويات دمشقية بدأت من شغف صادق، وما زالت تُخبز كل يوم
              بنفس الحب والتفاصيل.
            </p>

            <div className="m-inner__rule" />
          </header>

          <section
            className="m-about-hero m-reveal"
            aria-label="قصة حلويات مؤنس"
          >
            <img
              src="/img/u-8b1d9587-1200.jpg"
              alt="حلويات مؤنس"
              loading="eager"
            />

            <div className="m-about-hero__content">
              <h2>قصة حب الحلويات الدمشقية</h2>
              <p>
                أكثر من 100 عام من التقاليد، نقدم لك حلويات تجمع بين الأصالة
                والفخامة
              </p>
            </div>
          </section>

          <div className="m-about-story m-reveal">
            <p>
              <strong>حلويات مؤنس</strong> ليست مجرد محل حلويات – إنها رحلة
              حسية إلى قلب الحلويات الدمشقية الأصيلة. تأسسنا على يد شغّافين
              يحملون في قلوبهم شغفاً عميقاً بنقل تراث الحلويات الدمشقية إلى
              جيل جديد.
            </p>

            <p>
              في قلب جرمانا – ساحة السيوف، يقع مقرنا الأصلي حيث نقدم لك خليطة
              فريدة من الحلويات الشرقية والغربية. كل قطعة نحضّرها بنظافة
              وجودة تفوق المعايير، باستخدام أجود المكونات المحلية والعالمية.
            </p>

            <p>
              مع مرور السنين، أصبحنا ملاذاً للعائلات الدمشقية الباحثة عن أصالة
              الطعم والفخامة التقديم. بقلاوتنا، كنافتنا، ومعمولنا تحمل روح
              دمشق الأصيلة، بينما تقدم حلوياتنا الغربية لمسة عصرية فاخرة.
            </p>

            <p>
              شعارنا <em>«حلويات مؤنس – عنوان الجودة»</em> ليس مجرد شعار، بل
              هو التزام يومي بكل ما نقدمه. جودة المنتج، نظافة المحل، وخدمة
              الزبون هي أركاننا الثلاثة.
            </p>
          </div>

          <section className="m-about-stats" aria-label="أرقام مؤنس">
            {stats.map((stat) => (
              <div className="m-inner-card m-about-stat m-reveal" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </section>

          <section className="m-about-values" aria-label="قيمنا">
            {values.map((value) => (
              <article className="m-inner-card m-about-value m-reveal" key={value.title}>
                <div className="m-about-value__icon">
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
                      d={value.icon}
                    />
                  </svg>
                </div>

                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </section>

          <div
            className="m-reveal"
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "2.8rem",
            }}
          >
            <Link href="/menu" className="m-btn m-btn--gold">
              اكتشف المنيو
            </Link>
          </div>
        </div>

        <Reveal />
      </div>
    </SiteShell>
  );
}
