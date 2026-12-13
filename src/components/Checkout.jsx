import { useState, useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectCartItems, selectCartTotals, selectCoupon } from '../features/cart/cartSlice';
import { placeOrder, selectOrderStatus, selectOrderError, resetOrderStatus } from '../features/orders/ordersSlice';
import { selectUser } from '../features/auth/authSlice';
import OrderSummary from './OrderSummary';
import { ErrorBox } from './Status';

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const items = useSelector(selectCartItems);
  const totals = useSelector(selectCartTotals);
  const coupon = useSelector(selectCoupon);
  const user = useSelector(selectUser);
  const status = useSelector(selectOrderStatus);
  const error = useSelector(selectOrderError);
  const [shipping, setShipping] = useState({ name: '', address: '', city: '', zip: '' });
  const [step, setStep] = useState(1);

  useEffect(() => { dispatch(resetOrderStatus()); }, [dispatch]);

  if (items.length === 0 && status !== 'succeeded') return <Navigate to="/cart" replace />;

  const valid = Object.values(shipping).every((v) => v.trim());
  const set = (k) => (e) => setShipping({ ...shipping, [k]: e.target.value });

  const confirm = async () => {
    const res = await dispatch(placeOrder({ user: user.username, items, totals, coupon, shipping }));
    if (placeOrder.fulfilled.match(res)) navigate(`/order-confirmation/${res.payload.id}`, { replace: true });
  };

  return (
    <div className="form">
      <h2>Checkout — step {step} of 2</h2>
      {step === 1 && (
        <>
          <input placeholder="Full name (type 'fail' to demo an error)" value={shipping.name} onChange={set('name')} />
          <input placeholder="Address" value={shipping.address} onChange={set('address')} />
          <input placeholder="City" value={shipping.city} onChange={set('city')} />
          <input placeholder="ZIP" value={shipping.zip} onChange={set('zip')} />
          <button disabled={!valid} onClick={() => setStep(2)}>Review order</button>
        </>
      )}
      {step === 2 && (
        <>
          <p className="muted">Ship to: {shipping.name}, {shipping.address}, {shipping.city} {shipping.zip}</p>
          <ul>{items.map((i) => <li key={i.id}>{i.qty} × {i.title}</li>)}</ul>
          <OrderSummary totals={totals} />
          {status === 'failed' && <ErrorBox message={error} />}
          <div className="row">
            <button onClick={() => setStep(1)} disabled={status === 'loading'}>Back</button>
            <button onClick={confirm} disabled={status === 'loading'}>
              {status === 'loading' ? 'Placing order…' : 'Place order'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
