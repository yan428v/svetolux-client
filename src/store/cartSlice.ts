import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { CartItem, Product } from "../types";
import type { RootState } from "./index";

const STORAGE_KEY = "svetolux-cart";

function isValidItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  if (typeof item.quantity !== "number") return false;
  if (typeof item.product !== "object" || item.product === null) return false;
  const product = item.product as Record<string, unknown>;
  return (
    typeof product.id === "number" &&
    typeof product.name === "string" &&
    typeof product.price === "number" &&
    typeof product.stock === "number" &&
    "category_id" in product
  );
}

function readStorage(): CartItem[] {
  const raw: string | null = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    if (!parsed.every(isValidItem)) return [];
    return parsed;
  } catch {
    return [];
  }
}

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: readStorage(),
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    add(state, action: PayloadAction<{ product: Product; quantity: number }>) {
      const { product, quantity } = action.payload;
      const existing: CartItem | undefined = state.items.find(
        (i) => i.product.id === product.id,
      );
      const cap: number = product.stock;
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, cap);
        existing.product = product;
      } else {
        state.items.push({ product, quantity: Math.min(quantity, cap) });
      }
    },
    setQuantity(state, action: PayloadAction<{ productId: number; quantity: number }>) {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        state.items = state.items.filter((i) => i.product.id !== productId);
        return;
      }
      const item: CartItem | undefined = state.items.find((i) => i.product.id === productId);
      if (item) {
        item.quantity = Math.min(quantity, item.product.stock);
      }
    },
    remove(state, action: PayloadAction<number>) {
      state.items = state.items.filter((i) => i.product.id !== action.payload);
    },
    clear(state) {
      state.items = [];
    },
  },
});

export const cartActions = cartSlice.actions;
export default cartSlice.reducer;

export function persistCart(items: CartItem[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export const selectCartItems = (state: RootState): CartItem[] => state.cart.items;
export const selectCartCount = (state: RootState): number =>
  state.cart.items.reduce((sum, i) => sum + i.quantity, 0);
export const selectCartTotal = (state: RootState): number =>
  state.cart.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
