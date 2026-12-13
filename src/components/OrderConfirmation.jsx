import { Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectOrderById } from '../features/orders/ordersSlice';
import OrderSummary from './OrderSummary';
import { Empty } from './Status';

export default function OrderConfirmation() {
  const { id } = useParams();
  const order = useSelector(selectOrderById(id));
  if (!order) return <Empty text="Order not found." />;
  return (
    <div className="form">
      <h2>✅ Order confirmed!</h2>
      <p>Order <strong>{order.id}</strong> — thank you, {order.shipping.name}.</p>
      <OrderSummary totals={order.totals} />
      <div className="row"><Link to="/orders" className="btn">View order history</Link><Link to="/">Keep shopping</Link></div>
    </div>
  );
}
