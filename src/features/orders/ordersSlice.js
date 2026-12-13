import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';

// Simulated checkout request (fails when the name is "fail" to demo error handling).
export const placeOrder = createAsyncThunk('orders/place', async (payload, { rejectWithValue }) => {
  await new Promise((r) => setTimeout(r, 900));
  if (payload.shipping.name.trim().toLowerCase() === 'fail') {
    return rejectWithValue('Payment declined (demo failure). Change the name and retry.');
  }
  return {
    id: 'ORD-' + Math.random().toString(36).slice(2, 8).toUpperCase(),
    date: new Date().toISOString(),
    ...payload,
  };
});

const ordersSlice = createSlice({
  name: 'orders',
  initialState: { list: [], status: 'idle', error: null },
  reducers: { resetOrderStatus(s) { s.status = 'idle'; s.error = null; } },
  extraReducers: (b) => {
    b.addCase(placeOrder.pending, (s) => { s.status = 'loading'; s.error = null; })
     .addCase(placeOrder.fulfilled, (s, { payload }) => { s.status = 'succeeded'; s.list.unshift(payload); })
     .addCase(placeOrder.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload || a.error.message; });
  },
});

export const { resetOrderStatus } = ordersSlice.actions;
export default ordersSlice.reducer;

export const selectOrders = (s) => s.orders.list;
export const selectOrderStatus = (s) => s.orders.status;
export const selectOrderError = (s) => s.orders.error;
export const selectOrderById = (id) => (s) => s.orders.list.find((o) => o.id === id);
export const selectOrdersForUser = createSelector(
  [selectOrders, (s) => s.auth.user?.username],
  (orders, user) => orders.filter((o) => o.user === user)
);
