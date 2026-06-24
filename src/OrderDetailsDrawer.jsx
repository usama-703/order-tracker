import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatusBadge, { CompletedBadge } from './StatusBadge';
import { ORDER_STATUSES } from './constants';
import {
  formatCurrency,
  formatDate,
  formatOrderDate,
  formatDeliveredDateTime,
} from './helpers';

function DetailRow({ label, value, highlight }) {
  return (
    <div className="order-drawer__row">
      <span className="order-drawer__label">{label}</span>
      <span className={`order-drawer__value${highlight ? ' order-drawer__value--highlight' : ''}`}>
        {value || '—'}
      </span>
    </div>
  );
}

export default function OrderDetailsDrawer({
  order,
  currencySymbol,
  onClose,
  onUpdateStatus,
  onMarkDelivered,
  onDelete,
  deliveringId,
}) {
  const [showStatusUpdate, setShowStatusUpdate] = useState(false);
  const [newStatus, setNewStatus] = useState('');
  const [savingStatus, setSavingStatus] = useState(false);

  const orderId = order?.id ?? null;
  const orderStatus = order?.status ?? '';

  useEffect(() => {
    if (!orderId) return;
    setShowStatusUpdate(false);
    setNewStatus(orderStatus);
    setSavingStatus(false);
  }, [orderId, orderStatus]);

  useEffect(() => {
    if (!orderId) return;

    const handleKeyDown = (e) => {
      if (e.key !== 'Escape') return;
      if (showStatusUpdate) {
        setShowStatusUpdate(false);
        setNewStatus(orderStatus);
      } else {
        onClose();
      }
    };

    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [orderId, orderStatus, onClose, showStatusUpdate]);

  if (!order) return null;

  const lineTotal = (Number(order.price) || 0) * (Number(order.quantity) || 1);

  const handleStatusSave = async () => {
    if (!newStatus || newStatus === order.status) {
      setShowStatusUpdate(false);
      return;
    }

    setSavingStatus(true);
    await onUpdateStatus(order.id, newStatus);
    setSavingStatus(false);
    setShowStatusUpdate(false);
  };

  const handleDelete = () => {
    onDelete(order);
    onClose();
  };

  return (
    <div className="order-drawer" role="dialog" aria-modal="true" aria-label={`Order ${order.orderId} details`}>
      <div className="order-drawer__backdrop" onClick={onClose} />
      <aside className="order-drawer__panel">
        <div className="order-drawer__header">
          <div className="order-drawer__header-info">
            <span className="order-drawer__order-id">{order.orderId}</span>
            <StatusBadge status={order.status} />
          </div>
          <button type="button" className="order-drawer__close" onClick={onClose} aria-label="Close drawer">
            ✕
          </button>
        </div>

        <div className="order-drawer__body">
          <section className="order-drawer__section">
            <h4 className="order-drawer__section-title">Customer Information</h4>
            <div className="order-drawer__card">
              <DetailRow label="Customer Name" value={order.customerName} highlight />
              <DetailRow label="Phone Number" value={order.phone} />
              <DetailRow label="Email" value={order.email} />
            </div>
          </section>

          <section className="order-drawer__section">
            <h4 className="order-drawer__section-title">Order Details</h4>
            <div className="order-drawer__card">
              <DetailRow label="Gift Type" value={order.giftType} />
              <DetailRow label="Quantity" value={order.quantity} />
              <DetailRow label="Unit Price" value={formatCurrency(order.price, currencySymbol)} />
              <DetailRow label="Total Price" value={formatCurrency(lineTotal, currencySymbol)} highlight />
            </div>
          </section>

          <section className="order-drawer__section">
            <h4 className="order-drawer__section-title">Schedule</h4>
            <div className="order-drawer__card">
              <DetailRow label="Order Date" value={formatOrderDate(order.createdAt)} />
              <DetailRow label="Delivery Date" value={formatDate(order.deliveryDate)} highlight />
              <DetailRow label="Current Status" value={order.status} />
              {order.deliveredDate && (
                <DetailRow
                  label="Delivered Date"
                  value={formatDeliveredDateTime(order.deliveredDate)}
                  highlight
                />
              )}
            </div>
          </section>

          <section className="order-drawer__section">
            <h4 className="order-drawer__section-title">Additional Information</h4>
            <div className="order-drawer__card">
              {order.customMessage ? (
                <div className="order-drawer__text-block">
                  <span className="order-drawer__label">Custom Message</span>
                  <p className="order-drawer__text">{order.customMessage}</p>
                </div>
              ) : null}
              {order.notes ? (
                <div className="order-drawer__text-block">
                  <span className="order-drawer__label">Notes</span>
                  <p className="order-drawer__text">{order.notes}</p>
                </div>
              ) : null}
              {!order.customMessage && !order.notes && (
                <p className="order-drawer__empty-text">No custom message or notes for this order.</p>
              )}
            </div>
          </section>
        </div>

        {showStatusUpdate ? (
          <div className="order-drawer__footer order-drawer__footer--status">
            <label className="order-drawer__status-label" htmlFor="drawer-status-select">
              Change status to
            </label>
            <select
              id="drawer-status-select"
              className="order-drawer__status-select"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value)}
              disabled={savingStatus}
            >
              {ORDER_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <div className="order-drawer__status-actions">
              <button
                type="button"
                className="btn btn--secondary"
                onClick={() => {
                  setShowStatusUpdate(false);
                  setNewStatus(order.status);
                }}
                disabled={savingStatus}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn--primary"
                onClick={handleStatusSave}
                disabled={savingStatus || newStatus === order.status}
              >
                {savingStatus ? 'Saving...' : 'Save Status'}
              </button>
            </div>
          </div>
        ) : (
          <div className="order-drawer__footer">
            {order.status === 'Delivered' ? (
              <CompletedBadge />
            ) : order.status === 'Ready' && onMarkDelivered ? (
              <button
                type="button"
                className="btn btn--success"
                disabled={deliveringId === order.id}
                onClick={() => onMarkDelivered(order)}
              >
                {deliveringId === order.id ? 'Updating...' : 'Mark as Delivered'}
              </button>
            ) : null}
            <Link to={`/orders/edit/${order.id}`} className="btn btn--secondary" onClick={onClose}>
              Edit Order
            </Link>
            {order.status !== 'Delivered' && (
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => setShowStatusUpdate(true)}
              >
                Update Status
              </button>
            )}
            <button type="button" className="btn btn--danger" onClick={handleDelete}>
              Delete Order
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
