"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { products, type Product } from "./data";

export type CartLine = Product & { quantity: number };

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  drawerOpen: boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  add: (product: Product, quantity?: number) => void;
  increase: (id: number) => void;
  decrease: (id: number) => void;
  remove: (id: number) => void;
  clear: () => void;
};

const STORAGE_KEY = "mounes-cart";

const CartContext = createContext<CartContextValue | null>(null);

type StoredLine = { id: number; quantity: number };

function findProduct(id: number) {
  return products.find((item) => item.id === id);
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const hydrated = useRef(false);

  /* Restore from localStorage on first mount */

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const stored = JSON.parse(raw) as StoredLine[];
        if (Array.isArray(stored)) {
          const restored = stored
            .map((entry) => {
              const product = findProduct(entry.id);
              if (!product || !Number.isFinite(entry.quantity)) return null;
              return {
                ...product,
                quantity: Math.min(99, Math.max(1, Math.trunc(entry.quantity))),
              };
            })
            .filter((line): line is CartLine => line !== null);

          if (restored.length) setLines(restored);
        }
      }
    } catch {
      /* ignore malformed storage */
    }

    hydrated.current = true;
  }, []);

  /* Persist after hydration */

  useEffect(() => {
    if (!hydrated.current) return;

    try {
      const stored: StoredLine[] = lines.map(({ id, quantity }) => ({
        id,
        quantity,
      }));
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
    } catch {
      /* storage unavailable */
    }
  }, [lines]);

  /* Lock page scroll while the drawer is open */

  useEffect(() => {
    if (!drawerOpen) return;

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setDrawerOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  const add = useCallback((product: Product, quantity = 1) => {
    setLines((current) => {
      const existing = current.find((line) => line.id === product.id);

      if (existing) {
        return current.map((line) =>
          line.id === product.id
            ? {
                ...line,
                quantity: Math.min(99, line.quantity + quantity),
              }
            : line,
        );
      }

      return [
        ...current,
        { ...product, quantity: Math.min(99, Math.max(1, quantity)) },
      ];
    });

    setDrawerOpen(true);
  }, []);

  const increase = useCallback((id: number) => {
    setLines((current) =>
      current.map((line) =>
        line.id === id
          ? { ...line, quantity: Math.min(99, line.quantity + 1) }
          : line,
      ),
    );
  }, []);

  const decrease = useCallback((id: number) => {
    setLines((current) =>
      current
        .map((line) =>
          line.id === id
            ? { ...line, quantity: line.quantity - 1 }
            : line,
        )
        .filter((line) => line.quantity > 0),
    );
  }, []);

  const remove = useCallback((id: number) => {
    setLines((current) => current.filter((line) => line.id !== id));
  }, []);

  const clear = useCallback(() => {
    setLines([]);
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const count = lines.reduce((total, line) => total + line.quantity, 0);
    const total = lines.reduce(
      (sum, line) => sum + line.price * line.quantity,
      0,
    );

    return {
      lines,
      count,
      total,
      drawerOpen,
      openDrawer: () => setDrawerOpen(true),
      closeDrawer: () => setDrawerOpen(false),
      add,
      increase,
      decrease,
      remove,
      clear,
    };
  }, [lines, drawerOpen, add, increase, decrease, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used inside <CartProvider>");
  }

  return context;
}
