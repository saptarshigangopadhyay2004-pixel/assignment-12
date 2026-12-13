import { useParams, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectProductById, selectProductsStatus } from '../features/products/productsSlice';
import { addToCart } from '../features/cart/cartSlice';
import { Loader, Empty } from './Status';

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const product = useSelector((s) => selectProductById(s, Number(id)));
  const status = useSelector(selectProductsStatus);

  if (!product) {
    return status === 'succeeded' ? <Empty text="Product not found." /> : <Loader text="Loading product…" />;
  }
  return (
    <div className="detail">
      <Link to="/">← Back to products</Link>
      <div className="detail-body">
        <img src={product.image} alt={product.title} />
        <div>
          <h2>{product.title}</h2>
          <p className="muted">{product.category} · ⭐ {product.rating?.rate} ({product.rating?.count} reviews)</p>
          <p>{product.description}</p>
          <h3>${product.price.toFixed(2)}</h3>
          <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
        </div>
      </div>
    </div>
  );
}
