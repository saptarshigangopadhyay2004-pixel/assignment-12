import reducer, { addToCart, setQuantity, removeFromCart, applyCoupon, calcTotals, selectCartTotals } from './cartSlice';

const p = { id: 1, title: 'A', price: 50, image: '' };
const empty = { items: [], coupon: null };

describe('cartSlice', () => {
  it('adds a product and increments quantity on repeat', () => {
    let s = reducer(empty, addToCart(p));
    s = reducer(s, addToCart(p));
    expect(s.items).toHaveLength(1);
    expect(s.items[0].qty).toBe(2);
  });

  it('updates quantity and removes at 0', () => {
    let s = reducer(empty, addToCart(p));
    s = reducer(s, setQuantity({ id: 1, qty: 5 }));
    expect(s.items[0].qty).toBe(5);
    s = reducer(s, setQuantity({ id: 1, qty: 0 }));
    expect(s.items).toHaveLength(0);
  });

  it('removes an item', () => {
    const s = reducer(reducer(empty, addToCart(p)), removeFromCart(1));
    expect(s.items).toEqual([]);
  });

  it('calculates subtotal, discount, tax and total', () => {
    const t = calcTotals([{ ...p, qty: 2 }], 'SAVE10'); // 100, 10% off, 8% tax
    expect(t).toMatchObject({ subtotal: 100, discount: 10, tax: 7.2, total: 97.2, count: 2 });
  });

  it('applies the automatic bulk discount', () => {
    expect(calcTotals([{ ...p, qty: 4 }], null).discount).toBe(10); // 200 * 5%
  });

  it('memoized selector returns the same object for the same state', () => {
    const state = { cart: reducer(reducer(empty, addToCart(p)), applyCoupon('SAVE10')) };
    expect(selectCartTotals(state)).toBe(selectCartTotals(state));
  });
});
