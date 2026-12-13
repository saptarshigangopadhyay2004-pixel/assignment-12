import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectCartItems, selectCartTotals, selectCoupon, setQuantity, removeFromCart,
  applyCoupon, clearCart, COUPONS, BULK_THRESHOLD,
} from '../features/cart/cartSlice';
import OrderSummary from './OrderSummary';
import { Empty } from './Status';

export default function Cart() {
  const dispatch = useDispatch();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const coupon = useSelector(selectCoupon);
  const [code, setCode] = useState('');
  const [msg, setMsg] = useState('');

  if (items.length === 0) return <Empty text="Your cart is empty. Browse products to add some!" />;

  const submitCoupon = (e) => {
    e.preventDefault();
    const c = code.trim().toUpperCase();
    if (COUPONS[c]) { dispatch(applyCoupon(c)); setMsg(`Coupon ${c} applied`); }
    else setMsg('Invalid coupon');
  };

  return (
    <>
      <h2>Your cart</h2>
      {items.map((i) => (
        <div className="cart-row" key={i.id}>
          <img src={i.image} alt={i.title} />
          <span className="grow">{i.title}</span>
          <input type="number" min="0" value={i.qty} aria-label="Quantity"
            onChange={(e) => dispatch(setQuantity({ id: i.id, qty: Number(e.target.value) }))} />
          <strong>${(i.price * i.qty).toFixed(2)}</strong>
          <button onClick={() => dispatch(removeFromCart(i.id))}>Remove</button>
        </div>
      ))}
      <form className="row" onSubmit={submitCoupon}>
        <input placeholder="Coupon (try SAVE10)" value={code} onChange={(e) => setCode(e.target.value)} />
        <button>Apply</button>
        {msg && <span className="muted">{msg}</span>}
      </form>
      <p className="muted">Extra 5% off automatically for subtotals of ${BULK_THRESHOLD}+{coupon && ` · Active coupon: ${coupon}`}</p>
      <OrderSummary totals={totals} />
      <div className="row">
        <button onClick={() => dispatch(clearCart())}>Clear cart</button>
        <Link to="/checkout" className="btn">Proceed to checkout</Link>
      </div>
    </>
  );
}
