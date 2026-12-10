"use client";

import { create } from "zustand";
import { CartItem } from "@/lib/types";
import { normalizeQty } from "@/lib/quantity";
import {
  getCart,
  saveCart,
  addToCart as addToCartLS,
  removeFromCart as removeFromCartLS,
  updateCartItemQuantity as updateCartItemQuantityLS,
  clearCart as clearCartLS,
} from "@/lib/localStorage";

interface CartStore {
  cart: CartItem[];
  isLoaded: boolean;
  loadCart: () => void;
  addItem: (item: CartItem) => void;
  removeItem: (productId: string, type: "product" | "offer") => void;
  updateQuantity: (
    productId: string,
    type: "product" | "offer",
    quantity: number,
  ) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  cart: [],
  isLoaded: false,

  loadCart: () => {
    const cart = getCart();
    set({ cart, isLoaded: true });
  },

  addItem: (item) => {
    const step = item.step ?? 1;
    const minQty = Math.max(item.minQty ?? step, step);

    addToCartLS({
      ...item,
      quantity: normalizeQty(item.quantity, step, minQty),
    });
    set({ cart: getCart() });
  },

  removeItem: (productId, type) => {
    removeFromCartLS(productId, type);
    set({ cart: getCart() });
  },

  updateQuantity: (productId, type, quantity) => {
    const item = get().cart.find(
      (cartItem) => cartItem.productId === productId && cartItem.type === type,
    );
    const step = item?.step ?? 1;
    const minQty = Math.max(item?.minQty ?? step, step);

    if (quantity < minQty) {
      get().removeItem(productId, type);
    } else {
      updateCartItemQuantityLS(
        productId,
        type,
        normalizeQty(quantity, step, minQty),
      );
      set({ cart: getCart() });
    }
  },

  clearCart: () => {
    clearCartLS();
    set({ cart: [] });
  },

  getTotal: () => {
    const { cart } = get();
    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    return Math.round((total + Number.EPSILON) * 100) / 100;
  },

  getItemCount: () => {
    const { cart } = get();
    return cart.reduce((count, item) => count + item.quantity, 0);
  },
}));
