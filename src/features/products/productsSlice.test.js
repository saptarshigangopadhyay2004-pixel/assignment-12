import { makeStore } from '../../app/store.js';
import {
  fetchProducts, selectFilteredProducts, setSearch, setCategory, setSort, selectProductsStatus,
} from './productsSlice';

const data = [
  { id: 1, title: 'Red Shirt', description: 'cotton', category: 'clothing', price: 20, rating: { rate: 4 } },
  { id: 2, title: 'Gold Ring', description: 'shiny', category: 'jewelery', price: 300, rating: { rate: 5 } },
  { id: 3, title: 'Blue Shirt', description: 'linen', category: 'clothing', price: 10, rating: { rate: 3 } },
];

afterEach(() => vi.restoreAllMocks());

describe('products async + selectors', () => {
  it('handles pending → fulfilled', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => data }));
    const store = makeStore();
    const p = store.dispatch(fetchProducts());
    expect(selectProductsStatus(store.getState())).toBe('loading');
    await p;
    expect(selectProductsStatus(store.getState())).toBe('succeeded');
    expect(selectFilteredProducts(store.getState())).toHaveLength(3);
  });

  it('handles rejected requests', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    const store = makeStore();
    await store.dispatch(fetchProducts());
    expect(store.getState().products.status).toBe('failed');
    expect(store.getState().products.error).toMatch(/500/);
  });

  it('filters, searches and sorts', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: true, json: async () => data }));
    const store = makeStore();
    await store.dispatch(fetchProducts());
    store.dispatch(setCategory('clothing'));
    store.dispatch(setSort('price-asc'));
    expect(selectFilteredProducts(store.getState()).map((p) => p.id)).toEqual([3, 1]);
    store.dispatch(setSearch('red'));
    expect(selectFilteredProducts(store.getState()).map((p) => p.id)).toEqual([1]);
    store.dispatch(setSearch('zzz'));
    expect(selectFilteredProducts(store.getState())).toEqual([]);
  });
});
