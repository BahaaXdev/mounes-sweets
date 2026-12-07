"use client";

import Link from "next/link";
import type { RefObject } from "react";
import {
  categories,
  featuredProducts,
  formatPrice,
  principles,
  storyScenes,
  type Product,
} from "./data";

type HeroProps = {
  heroRef: RefObject<HTMLElement | null>;
  backgroundRef: RefObject<HTMLDivElement | null>;
  visualRef: RefObject<HTMLDivElement | null>;
  copyRef: RefObject<HTMLDivElement | null>;
};

export function Hero({
  heroRef,
  backgroundRef,
  visualRef,
  copyRef,
}: HeroProps) {
  return (
    <section
      ref={heroRef}
      className="m-hero"
      id="mounesHero"
      aria-label="حلويات مؤنس"
    >
      <div className="m-hero__background" ref={backgroundRef} />

      <div className="m-hero__mouse-light" aria-hidden="true" />

      <div className="m-hero__light" aria-hidden="true" />

      <div className="m-hero__content">
        <div className="m-hero__copy" ref={copyRef}>
          <div className="m-eyebrow">منذ البداية وحتى آخر لقمة</div>

          <h1 className="m-hero__title">
            <small>حلويات</small>
            <span className="m-gold-gradient">مؤنس</span>
          </h1>

          <p className="m-hero__subtitle">
            عنوان الجودة في قلب جرمانا. نصنع الحلويات بشغف، ونختار مكوناتنا
            بعناية، لأن التفاصيل الصغيرة هي التي تصنع التجربة الكبيرة.
          </p>

          <div className="m-hero__actions">
            <Link href="/menu" className="m-btn m-btn--gold">
              اطلب الآن
            </Link>

            <Link href="/menu" className="m-btn m-btn--ghost">
              استكشف المنيو
            </Link>
          </div>

          <div className="m-hero__stats">
            <div className="m-stat">
              <strong>25+</strong>
              <span>سنة من الخبرة</span>
            </div>

            <div className="m-stat">
              <strong>100%</strong>
              <span>مذاق أصيل</span>
            </div>

            <div className="m-stat">
              <strong>∞</strong>
              <span>شغف بالتفاصيل</span>
            </div>
          </div>
        </div>

        <div className="m-hero__visual" ref={visualRef}>
          <div className="m-orbit" />

          <div className="m-hero-product">
            <img src="/img/u-8b1d9587-800.jpg" alt="حلويات مؤنس" />
          </div>

          <div className="m-floating-image m-floating-image--one">
            <img src="/img/u-d828d307-600.jpg" alt="حلويات فاخرة" />
          </div>

          <div className="m-floating-image m-floating-image--two">
            <img src="/img/u-df82db35-600.jpg" alt="حلويات طازجة" />
          </div>
        </div>
      </div>

      <div className="m-scroll-indicator">
        <span>اكتشف</span>
        <div className="m-scroll-line" />
      </div>
    </section>
  );
}

export function Story({
  storyRef,
}: {
  storyRef: RefObject<HTMLElement | null>;
}) {
  return (
    <section
      ref={storyRef}
      className="m-story"
      id="mounesStory"
      aria-label="قصة مؤنس"
    >
      <div className="m-story__sticky">
        <div className="m-story__background" />

        <div className="m-story__light" aria-hidden="true" />

        <div className="m-story__inner">
          {storyScenes.map((scene, index) => (
            <article
              key={scene.number}
              className={`m-story-scene ${
                index === 0 ? "is-active" : ""
              }`}
            >
              <div className="m-story__visual">
                <img src={scene.image} alt={scene.alt} loading="lazy" />
              </div>

              <div className="m-story__copy">
                <div className="m-story__number">{scene.number}</div>

                <h2 className="m-story__title">
                  {scene.title[0]}
                  <br />
                  {scene.title[1]}
                </h2>

                <p className="m-story__description">{scene.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedProducts({
  onAdd,
}: {
  onAdd: (product: Product) => void;
}) {
  return (
    <section className="m-section" id="featuredProducts">
      <div className="m-section__inner">
        <div className="m-section-heading m-reveal">
          <span className="m-section-heading__eyebrow">مختاراتنا</span>

          <h2>
            قطع تستحق
            <br />
            <span className="m-gold-gradient">التجربة</span>
          </h2>

          <p>
            مجموعة مختارة من المنتجات التي تمثل روح حلويات مؤنس، من النكهات
            الشرقية الأصيلة إلى الحلويات الحديثة.
          </p>
        </div>

        <div className="m-products">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} onAdd={onAdd} />
          ))}
        </div>

        <div className="m-reveal" style={{ marginTop: "3rem", textAlign: "center" }}>
          <Link href="/menu" className="m-btn m-btn--ghost">
            مشاهدة جميع المنتجات
          </Link>
        </div>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  onAdd,
}: {
  product: Product;
  onAdd: (product: Product) => void;
}) {
  return (
    <article className="m-product m-reveal">
      <div className="m-product__image">
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="m-product__content">
        <span className="m-product__category">{product.categoryLabel}</span>

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <div className="m-product__bottom">
          <span className="m-product__price">
            {formatPrice(product.price)} ل.س
          </span>

          <button
            type="button"
            className="m-product__add"
            onClick={() => onAdd(product)}
          >
            أضف للسلة +
          </button>
        </div>
      </div>
    </article>
  );
}

export function Philosophy() {
  return (
    <section className="m-section m-philosophy" id="philosophy">
      <div className="m-section__inner">
        <div className="m-section-heading m-reveal">
          <span className="m-section-heading__eyebrow">لماذا مؤنس؟</span>

          <h2>
            الجودة ليست
            <br />
            <span className="m-gold-gradient">شعارًا</span>
          </h2>

          <p>
            الجودة بالنسبة لنا طريقة عمل تبدأ قبل صناعة المنتج وتنتهي بعد أن
            تتذوقه.
          </p>
        </div>

        <div className="m-philosophy__grid">
          {principles.map((principle) => (
            <article className="m-principle m-reveal" key={principle.number}>
              <span className="m-principle__number">{principle.number}</span>

              <div className="m-principle__icon">{principle.icon}</div>

              <h3>{principle.title}</h3>

              <p>{principle.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Categories() {
  return (
    <section className="m-section m-categories">
      <div className="m-section__inner">
        <div className="m-section-heading m-reveal">
          <span className="m-section-heading__eyebrow">اكتشف عالم مؤنس</span>

          <h2>
            ماذا تشتهي
            <br />
            <span className="m-gold-gradient">اليوم؟</span>
          </h2>
        </div>

        <div className="m-category-grid">
          {categories.map((category) => (
            <Link
              key={category.href}
              href={category.href}
              className="m-category m-reveal"
              style={
                {
                  "--category-image": `url('${category.image}')`,
                } as React.CSSProperties
              }
            >
              <div className="m-category__content">
                <span className="m-category__icon">{category.icon}</span>

                <h3>{category.name}</h3>

                <span>اكتشف المجموعة ←</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Testimonial() {
  return (
    <section className="m-testimonial">
      <div className="m-testimonial__glow" aria-hidden="true" />

      <div className="m-quote m-reveal">
        <div className="m-quote__mark">“</div>

        <blockquote>
          الطعم الذي تتذكره... هو الطعم الذي يستحق أن تعود إليه.
        </blockquote>

        <cite>— من فلسفة حلويات مؤنس</cite>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="m-final">
      <div className="m-final__content m-reveal">
        <span className="m-section-heading__eyebrow">
          لحظتك القادمة تبدأ هنا
        </span>

        <h2>
          خلّيها
          <br />
          <span className="m-gold-gradient">حلوة</span>
        </h2>

        <p>اكتشف تشكيلتنا واختر ما يناسب لحظتك. والباقي علينا.</p>

        <Link href="/menu" className="m-btn m-btn--gold">
          استكشف المنيو
        </Link>
      </div>
    </section>
  );
}
