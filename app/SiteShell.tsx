"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import CartDrawer from "./CartDrawer";
import Footer from "./Footer";
import Nav from "./Nav";
import { useCart } from "./cart";

export default function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const {
    lines,
    count,
    drawerOpen,
    openDrawer,
    closeDrawer,
    increase,
    decrease,
    remove,
  } = useCart();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  /* ---------------------------------------------------------
     Navigation: hide on scroll down, show on scroll up
     --------------------------------------------------------- */

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const update = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 24) {
        setHidden(false);
        setScrolled(false);
        lastScrollY = currentScrollY;
      } else {
        setScrolled(true);

        if (Math.abs(currentScrollY - lastScrollY) >= 10) {
          setHidden(currentScrollY > lastScrollY);
          lastScrollY = currentScrollY;
        }
      }

      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      window.requestAnimationFrame(update);
      ticking = true;
    };

    window.addEventListener("scroll", onScroll, { passive: true });

    update();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Close the mobile menu on navigation */

  useEffect(() => {
    setMobileOpen(false);
    setHidden(false);
    setScrolled(window.scrollY > 24);
  }, [pathname]);

  /* Escape closes the mobile menu */

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <>
      <Nav
        cartCount={count}
        mobileOpen={mobileOpen}
        scrolled={scrolled}
        hidden={hidden && !mobileOpen}
        onToggleMobile={() => setMobileOpen((open) => !open)}
        onCloseMobile={() => setMobileOpen(false)}
        onOpenCart={() => {
          setMobileOpen(false);
          openDrawer();
        }}
      />

      <main className="pt-20">{children}</main>

      <Footer />

      <CartDrawer
        open={drawerOpen}
        lines={lines}
        onClose={closeDrawer}
        onIncrease={increase}
        onDecrease={decrease}
        onRemove={remove}
      />
    </>
  );
}
