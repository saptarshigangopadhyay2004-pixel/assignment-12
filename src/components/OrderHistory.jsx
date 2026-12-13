import { useSelector } from 'react-redux';
import { selectOrdersForUser } from '../features/orders/ordersSlice';
import { Empty } from './Status';

export default function OrderHistory() {
  const orders = useSelector(selectOrdersForUser);
  if (orders.length === 0) return <Empty text="You haven't placed any orders yet." />;
  return (
    <>
      <h2>Order history</h2>
      {orders.map((o) => (
        <section className="card order" key={o.id}>
          <div className="row">
            <strong>{o.id}</strong>
            <span className="muted">{new Date(o.date).toLocaleString()}</span>
            <strong>${o.totals.total.toFixed(2)}</strong>
          </div>
          <ul>{o.items.map((i) => <li key={i.id}>{i.qty} × {i.title}</li>)}</ul>
        </section>
      ))}
    </>
  );
}
