import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type CartItem = {
  id: number | string;
  name: string;
  price: number;
  imageUrl?: string;
  quantity: number;
};

export type CartState = {
  items: Record<string, CartItem>;
};

const initialState: CartState = {
  items: {},
};

type AddToCartPayload = {
  id: number | string;
  name: string;
  price: number;
  imageUrl?: string;
  quantity?: number;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<AddToCartPayload>) => {
      const { id, name, price, imageUrl, quantity = 1 } = action.payload;
      const key = String(id);
      const existing = state.items[key];
      if (existing) {
        existing.quantity += quantity;
      } else {
        state.items[key] = {
          id,
          name,
          price,
          imageUrl,
          quantity,
        };
      }
    },
    removeFromCart: (state, action: PayloadAction<{ id: number | string }>) => {
      const key = String(action.payload.id);
      delete state.items[key];
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ id: number | string; quantity: number }>
    ) => {
      const key = String(action.payload.id);
      const item = state.items[key];
      if (!item) return;
      const next = Math.max(0, Math.floor(action.payload.quantity));
      if (next === 0) {
        delete state.items[key];
      } else {
        item.quantity = next;
      }
    },
    clearCart: (state) => {
      state.items = {};
    },
  },
});

export const { addToCart, removeFromCart, updateQuantity, clearCart } = cartSlice.actions;
export default cartSlice.reducer;


