import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <article className="card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.title} loading="lazy" />
        <h3>{product.title}</h3>
      </Link>
      <p className="muted">{product.category} · ⭐ {product.rating?.rate}</p>
      <div className="row">
        <strong>${product.price.toFixed(2)}</strong>
        <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
      </div>
    </article>
  );
}
