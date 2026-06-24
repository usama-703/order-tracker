import StatusBadge from './StatusBadge';
import { formatCurrency, formatDate } from './helpers';
export default function RecentOrders({ orders, currencySymbol, onViewDetails }) {
  if (orders.length === 0) {
    return (
      <div className="card recent-orders">
        <div className="card__header">
          <h3 className="card__title">Recent Orders</h3>
        </div>
        <p className="recent-orders__empty">No orders yet. Create your first order!</p>
      </div>
    );
  }

  return (
    <div className="card recent-orders">
      <div className="card__header">
        <h3 className="card__title">Recent Orders</h3>
      </div>
      <div className="recent-orders__list">
        {orders.map((order) => (
          <button
            key={order.id}
            type="button"
            className="recent-orders__item recent-orders__item--clickable"
            onClick={() => onViewDetails?.(order)}
          >
            <div className="recent-orders__info">
              <span className="recent-orders__id">{order.orderId}</span>
              <span className="recent-orders__customer">{order.customerName}</span>
            </div>
            <div className="recent-orders__meta">
              <StatusBadge status={order.status} />
              <span className="recent-orders__price">
                {formatCurrency(
                  (Number(order.price) || 0) * (Number(order.quantity) || 1),
                  currencySymbol
                )}
              </span>
              <span className="recent-orders__date">{formatDate(order.deliveryDate)}</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
