"use client";

import { useEffect, useRef } from "react";
import SiteShell from "./SiteShell";
import { useCart } from "./cart";
import {
  Categories,
  FeaturedProducts,
  FinalCta,
  Hero,
  Philosophy,
  Story,
  Testimonial,
} from "./Sections";

const SCENE_COUNT = 3;

export default function Home() {
  const { add } = useCart();

  const pageRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const heroBackgroundRef = useRef<HTMLDivElement>(null);
  const heroVisualRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLElement>(null);

  /* ---------------------------------------------------------
     Cinematic engine: mouse camera, reveals, scroll depth
     --------------------------------------------------------- */

  useEffect(() => {
    const page = pageRef.current;
    const hero = heroRef.current;
    const story = storyRef.current;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    /* On stacked hero layouts the visual sits behind the copy and its
       opacity is controlled by CSS; the scroll fade must not override it. */
    const stackedHero = window.matchMedia("(max-width: 1100px)");

    /* Mouse camera */

    let mouseFrame: number | null = null;
    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let onMouseMove: ((event: MouseEvent) => void) | null = null;

    if (page && !reduceMotion) {
      onMouseMove = (event: MouseEvent) => {
        targetX = (event.clientX / window.innerWidth - 0.5) * 2;
        targetY = (event.clientY / window.innerHeight - 0.5) * 2;

        if (mouseFrame !== null) return;

        const step = () => {
          currentX += (targetX - currentX) * 0.07;
          currentY += (targetY - currentY) * 0.07;

          page.style.setProperty("--mx", currentX.toFixed(4));
          page.style.setProperty("--my", currentY.toFixed(4));

          if (
            Math.abs(targetX - currentX) > 0.001 ||
            Math.abs(targetY - currentY) > 0.001
          ) {
            mouseFrame = window.requestAnimationFrame(step);
          } else {
            mouseFrame = null;
          }
        };

        mouseFrame = window.requestAnimationFrame(step);
      };

      window.addEventListener("mousemove", onMouseMove, { passive: true });
    }

    /* Reveal on scroll */

    const reveals = Array.from(document.querySelectorAll(".m-reveal"));
    let revealObserver: IntersectionObserver | null = null;

    if ("IntersectionObserver" in window) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -50px 0px" },
      );

      reveals.forEach((element) => revealObserver?.observe(element));
    } else {
      reveals.forEach((element) => element.classList.add("is-visible"));
    }

    /* Hydration fallback: if JS fails to reveal elements after a few
       seconds, force‑make them visible so the page never stays blank. */
    setTimeout(() => {
      document.querySelectorAll(".m-reveal:not(.is-visible)").forEach(el => el.classList.add("is-visible"));
    }, 2500);

    /* Scroll engine: story scenes + hero parallax.
       Geometry is cached, so the scroll handler never forces a layout
       read on the main thread and React only re-renders when the scene
       actually changes. */

    let heroTop = 0;
    let heroHeight = 0;
    let storyTop = 0;
    let storyHeight = 0;
    let storyRange = 0;
    let sceneIndex = 0;
    let sceneElements: Element[] = [];

    if (story) {
      sceneElements = Array.from(
        story.querySelectorAll(".m-story-scene"),
      );
    }

    const clamp01 = (value: number) =>
      value < 0 ? 0 : value > 1 ? 1 : value;

    const measure = () => {
      if (hero) {
        heroTop = hero.getBoundingClientRect().top + window.scrollY;
        heroHeight = hero.offsetHeight || window.innerHeight;
      }

      if (story) {
        storyTop = story.getBoundingClientRect().top + window.scrollY;
        storyHeight = story.offsetHeight;
        storyRange = Math.max(0, storyHeight - window.innerHeight);
      }
    };

    const update = () => {
      ticking = false;

      const y = window.scrollY;
      const vh = window.innerHeight;

      if (
        story &&
        storyRange > 0 &&
        y > storyTop - vh &&
        y < storyTop + storyHeight
      ) {
        const progress = clamp01((y - storyTop) / storyRange);

        let nextScene = Math.floor(progress * SCENE_COUNT);

        nextScene = Math.max(0, Math.min(SCENE_COUNT - 1, nextScene));

        if (nextScene !== sceneIndex) {
          sceneIndex = nextScene;

          sceneElements.forEach((scene, index) => {
            scene.classList.toggle("is-active", index === nextScene);
          });
        }
      }

      if (hero && !reduceMotion && y < heroTop + heroHeight + 160) {
        const progress = clamp01((y - heroTop) / heroHeight);

        if (heroBackgroundRef.current) {
          heroBackgroundRef.current.style.transform = `
            translate3d(
              calc(var(--mx) * -28px),
              calc(var(--my) * -20px + ${progress * 40}px),
              0
            )
            scale(${1.08 + progress * 0.09})
          `;
        }

        if (heroVisualRef.current) {
          if (!stackedHero.matches) {
            heroVisualRef.current.style.opacity = String(
              Math.max(0.15, 1 - progress * 1.8),
            );
          } else {
            heroVisualRef.current.style.opacity = "";
          }

          heroVisualRef.current.style.transform = `
            translate3d(
              calc(var(--mx) * -5px),
              ${progress * -55}px,
              0
            )
          `;
        }

        if (heroCopyRef.current) {
          heroCopyRef.current.style.opacity = String(
            Math.max(0, 1 - progress * 1.7),
          );
          heroCopyRef.current.style.transform = `
            translate3d(
              calc(var(--mx) * 4px),
              ${progress * -35}px,
              0
            )
          `;
        }
      }
    };

    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    };

    const onResize = () => {
      measure();
      onScroll();
    };

    measure();
    update();

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });

    /* Web fonts change metrics after first paint. */
    document.fonts?.ready.then(() => {
      measure();
      onScroll();
    });

    return () => {
      if (onMouseMove) {
        window.removeEventListener("mousemove", onMouseMove);
      }
      if (mouseFrame !== null) window.cancelAnimationFrame(mouseFrame);
      revealObserver?.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <SiteShell>
      <div
        className="m-cinematic-page"
        id="mounesCinematicPage"
        ref={pageRef}
        dir="rtl"
      >
        <div className="m-grain" aria-hidden="true" />
        <div className="m-vignette" aria-hidden="true" />

        <Hero
          heroRef={heroRef}
          backgroundRef={heroBackgroundRef}
          visualRef={heroVisualRef}
          copyRef={heroCopyRef}
        />

        <Story storyRef={storyRef} />

        <FeaturedProducts onAdd={add} />

        <Philosophy />

        <Categories />

        <Testimonial />

        <FinalCta />
      </div>
    </SiteShell>
  );
}
