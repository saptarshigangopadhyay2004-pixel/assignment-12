import { configureStore, combineReducers } from '@reduxjs/toolkit';
import productsReducer from '../features/products/productsSlice';
import cartReducer from '../features/cart/cartSlice';
import authReducer from '../features/auth/authSlice';
import ordersReducer from '../features/orders/ordersSlice';
import { actionLogger } from './middleware';
import { loadState, saveState } from './persist';

export const rootReducer = combineReducers({
  products: productsReducer,
  cart: cartReducer,
  auth: authReducer,
  orders: ordersReducer,
});

export function makeStore(preloadedState) {
  return configureStore({
    reducer: rootReducer,
    preloadedState,
    middleware: (getDefault) => getDefault().concat(actionLogger),
  });
}

const saved = loadState();
export const store = makeStore(
  saved && {
    cart: { ...saved.cart },
    auth: { ...saved.auth },
    orders: { ...saved.orders },
    products: undefined, // merged below via prefs
  }
);

// products slice has entity state; restore only saved preferences
if (saved?.products?.prefs) {
  store.dispatch({ type: 'products/restorePrefs', payload: saved.products.prefs });
}

let last = 0;
store.subscribe(() => {
  const now = Date.now();
  if (now - last > 200) { last = now; saveState(store.getState()); }
});
if (typeof window !== 'undefined') {
  window.addEventListener('beforeunload', () => saveState(store.getState()));
}
