import { Link } from 'react-router-dom';
import StatusBadge, { CompletedBadge } from './StatusBadge';
import { formatCurrency, formatDate } from './helpers';
function DeliverAction({ order, onMarkDelivered, deliveringId }) {
  if (order.status === 'Delivered') {
    return <CompletedBadge />;
  }

  if (order.status === 'Ready') {
    const isLoading = deliveringId === order.id;
    return (
      <button
        type="button"
        className={`btn btn--sm btn--success orders-table__deliver-btn${isLoading ? ' btn--loading' : ''}`}
        disabled={isLoading}
        onClick={() => onMarkDelivered(order)}
      >
        {isLoading ? 'Updating...' : 'Mark as Delivered'}
      </button>
    );
  }

  return null;
}

function OrderActions({
  order,
  onViewDetails,
  onDelete,
  onMarkDelivered,
  deliveringId,
  layout = 'row',
}) {
  const stopProp = (e) => e.stopPropagation();

  return (
    <div
      className={`orders-table__actions${layout === 'stack' ? ' orders-table__actions--stack' : ''}`}
      onClick={stopProp}
    >
      <DeliverAction
        order={order}
        onMarkDelivered={onMarkDelivered}
        deliveringId={deliveringId}
      />
      <button
        type="button"
        className="btn btn--sm btn--secondary"
        onClick={() => onViewDetails(order)}
      >
        View Details
      </button>
      <Link
        to={`/orders/edit/${order.id}`}
        className="btn btn--sm btn--secondary"
      >
        Edit
      </Link>
      <button
        type="button"
        className="btn btn--sm btn--danger"
        onClick={() => onDelete(order)}
      >
        Delete
      </button>
    </div>
  );
}

export default function OrdersTable({
  orders,
  currencySymbol,
  onViewDetails,
  onDelete,
  onMarkDelivered,
  deliveringId,
  recentlyDeliveredId,
}) {
  if (orders.length === 0) {
    return (
      <div className="orders-table__empty">
        <span className="orders-table__empty-icon">📭</span>
        <p>No orders found matching your criteria.</p>
      </div>
    );
  }

  return (
    <>
      <div className="orders-table-wrapper orders-table-wrapper--desktop">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Phone</th>
              <th>Gift Type</th>
              <th>Qty</th>
              <th>Price</th>
              <th>Delivery</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className={`orders-table__row--clickable${order.status === 'Delivered' ? ' orders-table__row--delivered' : ''}${recentlyDeliveredId === order.id ? ' orders-table__row--just-delivered' : ''}`}
                onClick={() => onViewDetails(order)}
              >
                <td className="orders-table__id">{order.orderId}</td>
                <td className="orders-table__customer">{order.customerName}</td>
                <td>{order.phone}</td>
                <td>{order.giftType}</td>
                <td className="orders-table__center">{order.quantity}</td>
                <td className="orders-table__price">
                  {formatCurrency(
                    (Number(order.price) || 0) * (Number(order.quantity) || 1),
                    currencySymbol
                  )}
                </td>
                <td>{formatDate(order.deliveryDate)}</td>
                <td>
                  <StatusBadge status={order.status} />
                </td>
                <td>
                  <OrderActions
                    order={order}
                    onViewDetails={onViewDetails}
                    onDelete={onDelete}
                    onMarkDelivered={onMarkDelivered}
                    deliveringId={deliveringId}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="orders-mobile-list">
        {orders.map((order) => (
          <article
            key={order.id}
            className={`orders-mobile-card${recentlyDeliveredId === order.id ? ' orders-mobile-card--just-delivered' : ''}`}
            onClick={() => onViewDetails(order)}
          >
            <div className="orders-mobile-card__header">
              <span className="orders-mobile-card__id">{order.orderId}</span>
              <StatusBadge status={order.status} />
            </div>
            <div className="orders-mobile-card__body">
              <div className="orders-mobile-card__row">
                <span className="orders-mobile-card__label">Customer</span>
                <span className="orders-mobile-card__value">{order.customerName}</span>
              </div>
              <div className="orders-mobile-card__row">
                <span className="orders-mobile-card__label">Phone</span>
                <span className="orders-mobile-card__value">{order.phone}</span>
              </div>
              <div className="orders-mobile-card__row">
                <span className="orders-mobile-card__label">Gift Type</span>
                <span className="orders-mobile-card__value">{order.giftType}</span>
              </div>
              <div className="orders-mobile-card__row">
                <span className="orders-mobile-card__label">Delivery</span>
                <span className="orders-mobile-card__value">
                  {formatDate(order.deliveryDate)}
                </span>
              </div>
              <div className="orders-mobile-card__row">
                <span className="orders-mobile-card__label">Total</span>
                <span className="orders-mobile-card__value orders-mobile-card__value--price">
                  {formatCurrency(
                    (Number(order.price) || 0) * (Number(order.quantity) || 1),
                    currencySymbol
                  )}
                </span>
              </div>
            </div>
            <OrderActions
              order={order}
              onViewDetails={onViewDetails}
              onDelete={onDelete}
              onMarkDelivered={onMarkDelivered}
              deliveringId={deliveringId}
              layout="stack"
            />
          </article>
        ))}
      </div>
    </>
  );
}
