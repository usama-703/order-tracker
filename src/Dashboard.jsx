import { useState, useEffect } from 'react';
import { useOutletContext } from 'react-router-dom';
import Header from './Header';
import SummaryCards from './SummaryCards';
import RecentOrders from './RecentOrders';
import GiftTypeStats from './GiftTypeStats';
import DeliveryCalendar from './DeliveryCalendar';
import OrderDetailsDrawer from './OrderDetailsDrawer';
import ConfirmModal from './ConfirmModal';
import { useApp } from './AppContext';
import {
  calculateStats,
  getGiftTypeStats,
  getUpcomingOrders,
  getTodayPendingDeliveries,
  sortOrdersByDate,
} from './helpers';

function DashboardClock() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const dateLabel = now.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const timeLabel = now.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
  });

  return (
    <div className="dashboard-clock">
      <div className="dashboard-clock__time">{timeLabel}</div>
      <div className="dashboard-clock__date">{dateLabel}</div>
    </div>
  );
}

function DeliveryAlert({ orders, onViewOrder }) {
  if (orders.length === 0) return null;

  return (
    <div className="dashboard-alert" role="alert">
      <div className="dashboard-alert__header">
        <span className="dashboard-alert__icon">⚠️</span>
        <div>
          <h3 className="dashboard-alert__title">
            {orders.length} delivery{orders.length > 1 ? 's' : ''} due today
          </h3>
          <p className="dashboard-alert__subtitle">
            These orders are scheduled for today and are not yet delivered.
          </p>
        </div>
      </div>
      <ul className="dashboard-alert__list">
        {orders.map((order) => (
          <li key={order.id} className="dashboard-alert__item">
            <button
              type="button"
              className="dashboard-alert__order-btn"
              onClick={() => onViewOrder(order)}
            >
              <span className="dashboard-alert__order-id">{order.orderId}</span>
              <span className="dashboard-alert__customer">{order.customerName}</span>
              <span className="dashboard-alert__gift">{order.giftType}</span>
              <span className="dashboard-alert__status">{order.status}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Dashboard() {
  const { openSidebar } = useOutletContext();
  const { orders, giftTypes, settings, updateOrder, deleteOrder, showToast } = useApp();

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const stats = calculateStats(orders);
  const recentOrders = sortOrdersByDate(orders, 'createdAt').slice(0, 5);
  const giftStats = getGiftTypeStats(orders, giftTypes);
  const upcomingOrders = getUpcomingOrders(orders);
  const todayDeliveries = getTodayPendingDeliveries(orders);

  const drawerOrder = selectedOrder
    ? orders.find((o) => o.id === selectedOrder.id) || selectedOrder
    : null;

  const handleDelete = () => {
    if (deleteTarget) {
      deleteOrder(deleteTarget.id);
      if (selectedOrder?.id === deleteTarget.id) {
        setSelectedOrder(null);
      }
      setDeleteTarget(null);
    }
  };

  return (
    <>
      <Header
        title="Dashboard"
        subtitle={
          settings.businessName
            ? `Welcome back to ${settings.businessName}`
            : "Welcome back! Here's your business overview."
        }
        onMenuClick={openSidebar}
      />
      <div className="page-content">
        <DashboardClock />

        <DeliveryAlert orders={todayDeliveries} onViewOrder={setSelectedOrder} />

        <SummaryCards stats={stats} currencySymbol={settings.currencySymbol} />

        <div className="dashboard-grid">
          <RecentOrders
            orders={recentOrders}
            currencySymbol={settings.currencySymbol}
            onViewDetails={setSelectedOrder}
          />
          <GiftTypeStats
            stats={giftStats}
            currencySymbol={settings.currencySymbol}
          />
        </div>

        <div className="dashboard-calendar-section">
          <h3 className="section-title">Upcoming Deliveries</h3>
          <DeliveryCalendar
            orders={
              upcomingOrders.length
                ? upcomingOrders
                : orders.filter((o) => o.status !== 'Cancelled')
            }
          />
        </div>
      </div>

      <OrderDetailsDrawer
        order={drawerOrder}
        currencySymbol={settings.currencySymbol}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={async (orderId, status) => {
          updateOrder(orderId, { status });
          if (status === 'Delivered') {
            showToast('Order successfully marked as delivered');
          } else {
            showToast(`Status updated to ${status}`);
          }
        }}
        onDelete={setDeleteTarget}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete Order"
        message={`Are you sure you want to delete order ${deleteTarget?.orderId} for ${deleteTarget?.customerName}? This action cannot be undone.`}
        confirmLabel="Delete"
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        danger
      />
    </>
  );
}
