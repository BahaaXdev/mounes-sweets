"use client";

import { useEffect } from "react";

/* Observes every .m-reveal element on the page once.
   Shared by the simpler inner pages; the homepage and menu
   have their own inline observers. */

export default function Reveal() {
  useEffect(() => {
    const elements = Array.from(
      document.querySelectorAll<HTMLElement>(
        ".m-reveal:not(.is-visible)",
      ),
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
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" },
    );

    elements.forEach((element) => observer.observe(element));

    /* Hydration fallback: if JS fails to reveal elements after a few
       seconds, force‑make them visible so the page never stays blank. */
    setTimeout(() => {
      document.querySelectorAll(".m-reveal:not(.is-visible)").forEach(el => el.classList.add("is-visible"));
    }, 2500);

    return () => observer.disconnect();
  }, []);

  return null;
}
