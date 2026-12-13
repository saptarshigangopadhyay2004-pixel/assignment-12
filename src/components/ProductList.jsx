import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts, selectFilteredProducts, selectProductsStatus, selectProductsError,
  selectCategories, selectSearch, selectPrefs, setSearch, setCategory, setSort,
} from '../features/products/productsSlice';
import ProductCard from './ProductCard';
import { Loader, ErrorBox, Empty } from './Status';

export default function ProductList() {
  const dispatch = useDispatch();
  const products = useSelector(selectFilteredProducts);
  const status = useSelector(selectProductsStatus);
  const error = useSelector(selectProductsError);
  const categories = useSelector(selectCategories);
  const search = useSelector(selectSearch);
  const { category, sort } = useSelector(selectPrefs);

  return (
    <>
      <div className="toolbar">
        <input type="search" placeholder="Search products…" value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))} />
        <select value={sort} onChange={(e) => dispatch(setSort(e.target.value))}>
          <option value="default">Sort: Featured</option>
          <option value="price-asc">Price: low → high</option>
          <option value="price-desc">Price: high → low</option>
          <option value="rating">Top rated</option>
          <option value="name">Name A–Z</option>
        </select>
      </div>
      <div className="chips">
        {['all', ...categories].map((c) => (
          <button key={c} className={c === category ? 'chip active' : 'chip'}
            onClick={() => dispatch(setCategory(c))}>{c}</button>
        ))}
      </div>

      {(status === 'loading' || status === 'idle') && <Loader text="Loading products…" />}
      {status === 'failed' && <ErrorBox message={error} onRetry={() => dispatch(fetchProducts())} />}
      {status === 'succeeded' && products.length === 0 && <Empty text="No products match your search or filters." />}
      <div className="grid">{products.map((p) => <ProductCard key={p.id} product={p} />)}</div>
    </>
  );
}
