import {
  createSlice, createAsyncThunk, createEntityAdapter, createSelector,
} from '@reduxjs/toolkit';

const API = 'https://fakestoreapi.com';

async function getJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed (HTTP ${res.status})`);
  return res.json();
}

export const fetchProducts = createAsyncThunk('products/fetchAll', async (_, { rejectWithValue }) => {
  try { return await getJson(`${API}/products`); }
  catch (e) { return rejectWithValue(e.message || 'Network error'); }
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
  try { return await getJson(`${API}/products/categories`); }
  catch (e) { return rejectWithValue(e.message || 'Network error'); }
});

const adapter = createEntityAdapter(); // normalizes by `id`

const initialState = adapter.getInitialState({
  status: 'idle', // idle | loading | succeeded | failed
  error: null,
  categories: [],
  filters: { search: '' },
  prefs: { category: 'all', sort: 'default' }, // persisted preferences
});

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearch(state, { payload }) { state.filters.search = payload; },
    setCategory(state, { payload }) { state.prefs.category = payload; },
    setSort(state, { payload }) { state.prefs.sort = payload; },
    restorePrefs(state, { payload }) { state.prefs = { ...state.prefs, ...payload }; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => { s.status = 'loading'; s.error = null; })
      .addCase(fetchProducts.fulfilled, (s, { payload }) => { s.status = 'succeeded'; adapter.setAll(s, payload); })
      .addCase(fetchProducts.rejected, (s, a) => { s.status = 'failed'; s.error = a.payload || a.error.message; })
      .addCase(fetchCategories.fulfilled, (s, { payload }) => { s.categories = payload; });
  },
});

export const { setSearch, setCategory, setSort, restorePrefs } = productsSlice.actions;
export default productsSlice.reducer;

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById,
} = adapter.getSelectors((state) => state.products);

export const selectProductsStatus = (s) => s.products.status;
export const selectProductsError = (s) => s.products.error;
export const selectCategories = (s) => s.products.categories;
export const selectSearch = (s) => s.products.filters.search;
export const selectPrefs = (s) => s.products.prefs;

// Memoized: search + category + sort
export const selectFilteredProducts = createSelector(
  [selectAllProducts, selectSearch, selectPrefs],
  (products, search, { category, sort }) => {
    const q = search.trim().toLowerCase();
    let out = products.filter((p) =>
      (category === 'all' || p.category === category) &&
      (!q || p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q))
    );
    const sorters = {
      'price-asc': (a, b) => a.price - b.price,
      'price-desc': (a, b) => b.price - a.price,
      rating: (a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0),
      name: (a, b) => a.title.localeCompare(b.title),
    };
    return sorters[sort] ? [...out].sort(sorters[sort]) : out;
  }
);
