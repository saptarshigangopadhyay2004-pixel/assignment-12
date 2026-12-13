export default function OrderSummary({ totals }) {
  const fmt = (n) => `$${n.toFixed(2)}`;
  return (
    <dl className="summary">
      <dt>Subtotal</dt><dd>{fmt(totals.subtotal)}</dd>
      <dt>Discount</dt><dd>-{fmt(totals.discount)}</dd>
      <dt>Tax (8%)</dt><dd>{fmt(totals.tax)}</dd>
      <dt className="total">Total</dt><dd className="total">{fmt(totals.total)}</dd>
    </dl>
  );
}
