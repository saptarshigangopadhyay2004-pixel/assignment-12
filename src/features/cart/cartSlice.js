import { createSlice, createSelector } from '@reduxjs/toolkit';
import { placeOrder } from '../orders/ordersSlice';

export const TAX_RATE = 0.08;
export const COUPONS = { SAVE10: 0.1 };
export const BULK_THRESHOLD = 200; // auto 5% off above this subtotal

const round = (n) => Math.round(n * 100) / 100;

export function calcTotals(items, coupon) {
  const subtotal = round(items.reduce((s, i) => s + i.price * i.qty, 0));
  const rate = (COUPONS[coupon] ?? 0) + (subtotal >= BULK_THRESHOLD ? 0.05 : 0);
  const discount = round(subtotal * rate);
  const tax = round((subtotal - discount) * TAX_RATE);
  const total = round(subtotal - discount + tax);
  return { subtotal, discount, tax, total, count: items.reduce((s, i) => s + i.qty, 0) };
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], coupon: null },
  reducers: {
    addToCart(state, { payload }) {
      const found = state.items.find((i) => i.id === payload.id);
      if (found) found.qty += 1;
      else state.items.push({ id: payload.id, title: payload.title, price: payload.price, image: payload.image, qty: 1 });
    },
    setQuantity(state, { payload: { id, qty } }) {
      const item = state.items.find((i) => i.id === id);
      if (!item) return;
      if (qty <= 0) state.items = state.items.filter((i) => i.id !== id);
      else item.qty = qty;
    },
    removeFromCart(state, { payload }) { state.items = state.items.filter((i) => i.id !== payload); },
    applyCoupon(state, { payload }) { state.coupon = payload; },
    clearCart(state) { state.items = []; state.coupon = null; },
  },
  extraReducers: (builder) => {
    builder.addCase(placeOrder.fulfilled, (state) => { state.items = []; state.coupon = null; });
  },
});

export const { addToCart, setQuantity, removeFromCart, applyCoupon, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

export const selectCartItems = (s) => s.cart.items;
export const selectCoupon = (s) => s.cart.coupon;
export const selectCartTotals = createSelector([selectCartItems, selectCoupon], calcTotals);
