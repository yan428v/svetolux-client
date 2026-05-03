import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import type { CartItem, Product } from "../types";

type CartContextValue = {
  items: CartItem[];
  add: (product: Product, quantity: number) => void;
  setQuantity: (productId: number, quantity: number) => void;
  remove: (productId: number) => void;
  clear: () => void;
  total: number;
};

const STORAGE_KEY = "svetolux-cart";

const CartContext = createContext<CartContextValue | null>(null);

function readStorage(): CartItem[] {
  const raw: string | null = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed as CartItem[];
    return [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readStorage());

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const value: CartContextValue = useMemo(() => {
    const add = (product: Product, quantity: number): void => {
      setItems((prev) => {
        const existing: CartItem | undefined = prev.find((i) => i.product.id === product.id);
        if (existing) {
          return prev.map((i) =>
            i.product.id === product.id ? { product: i.product, quantity: i.quantity + quantity } : i,
          );
        }
        return [...prev, { product, quantity }];
      });
    };

    const setQuantity = (productId: number, quantity: number): void => {
      if (quantity <= 0) {
        setItems((prev) => prev.filter((i) => i.product.id !== productId));
        return;
      }
      setItems((prev) => prev.map((i) => (i.product.id === productId ? { product: i.product, quantity } : i)));
    };

    const remove = (productId: number): void => {
      setItems((prev) => prev.filter((i) => i.product.id !== productId));
    };

    const clear = (): void => setItems([]);

    const total: number = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

    return { items, add, setQuantity, remove, clear, total };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx: CartContextValue | null = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
