const KEY = 'redux-shop-state-v1';

export function loadState() {
  try {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : undefined;
  } catch {
    return undefined;
  }
}

export function saveState(state) {
  try {
    const slice = {
      cart: { items: state.cart.items, coupon: state.cart.coupon },
      auth: { user: state.auth.user, status: 'idle', error: null },
      orders: { list: state.orders.list, status: 'idle', error: null },
      products: { prefs: state.products.prefs },
    };
    localStorage.setItem(KEY, JSON.stringify(slice));
  } catch {
    /* storage full or unavailable */
  }
}
