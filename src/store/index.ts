import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "./productsSlice";
import categoriesReducer from "./categoriesSlice";
import cartReducer, { persistCart } from "./cartSlice";
import ordersReducer from "./ordersSlice";
import type { CartItem } from "../types";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    categories: categoriesReducer,
    cart: cartReducer,
    orders: ordersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

let lastCartItems: CartItem[] = store.getState().cart.items;
store.subscribe(() => {
  const items: CartItem[] = store.getState().cart.items;
  if (items !== lastCartItems) {
    lastCartItems = items;
    persistCart(items);
  }
});
