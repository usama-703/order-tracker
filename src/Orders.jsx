import { useState, useMemo } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import Header from './Header';
import OrderFilters from './OrderFilters';
import OrdersTable from './OrdersTable';
import OrderDetailsDrawer from './OrderDetailsDrawer';
import ConfirmModal from './ConfirmModal';
import { useApp } from './AppContext';
import { sortOrdersByDate } from './helpers';

export default function Orders() {
  const { openSidebar } = useOutletContext();
  const {
    orders,
    giftTypes,
    settings,
    deleteOrder,
    markOrderAsDelivered,
    updateOrder,
    showToast,
  } = useApp();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [giftTypeFilter, setGiftTypeFilter] = useState('');
  const [sortValue, setSortValue] = useState('deliveryDate-asc');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deliverTarget, setDeliverTarget] = useState(null);
  const [deliveringId, setDeliveringId] = useState(null);
  const [recentlyDeliveredId, setRecentlyDeliveredId] = useState(null);

  const filteredOrders = useMemo(() => {
    let result = [...orders];

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (o) =>
          o.customerName?.toLowerCase().includes(q) ||
          o.orderId?.toLowerCase().includes(q) ||
          o.phone?.includes(q) ||
          o.giftType?.toLowerCase().includes(q)
      );
    }

    if (statusFilter) {
      result = result.filter((o) => o.status === statusFilter);
    }

    if (giftTypeFilter) {
      result = result.filter((o) => o.giftType === giftTypeFilter);
    }

    const [field, direction] = sortValue.split('-');
    return sortOrdersByDate(result, field, direction === 'desc');
  }, [orders, search, statusFilter, giftTypeFilter, sortValue]);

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

  const handleMarkDeliveredClick = (order) => {
    setDeliverTarget(order);
  };

  const handleConfirmDeliver = async () => {
    if (!deliverTarget) return;

    setDeliveringId(deliverTarget.id);
    await markOrderAsDelivered(deliverTarget.id);
    setDeliveringId(null);
    setDeliverTarget(null);
    setRecentlyDeliveredId(deliverTarget.id);
    showToast('Order successfully marked as delivered');
    window.setTimeout(() => setRecentlyDeliveredId(null), 900);
  };

  const handleDrawerDelete = (order) => {
    setDeleteTarget(order);
  };

  const handleUpdateStatus = async (orderId, status) => {
    updateOrder(orderId, { status });
    if (status === 'Delivered') {
      showToast('Order successfully marked as delivered');
    } else {
      showToast(`Status updated to ${status}`);
    }
  };

  return (
    <>
      <Header
        title="Orders"
        subtitle={`${orders.length} total orders`}
        onMenuClick={openSidebar}
        actions={
          <Link to="/orders/new" className="btn btn--primary">
            + New Order
          </Link>
        }
      />
      <div className="page-content">
        <div className="card">
          <OrderFilters
            search={search}
            onSearchChange={setSearch}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
            giftTypeFilter={giftTypeFilter}
            onGiftTypeChange={setGiftTypeFilter}
            sortValue={sortValue}
            onSortChange={setSortValue}
            giftTypes={giftTypes}
          />
          <OrdersTable
            orders={filteredOrders}
            currencySymbol={settings.currencySymbol}
            onViewDetails={setSelectedOrder}
            onDelete={setDeleteTarget}
            onMarkDelivered={handleMarkDeliveredClick}
            deliveringId={deliveringId}
            recentlyDeliveredId={recentlyDeliveredId}
          />
        </div>
      </div>

      <OrderDetailsDrawer
        order={drawerOrder}
        currencySymbol={settings.currencySymbol}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateStatus}
        onMarkDelivered={handleMarkDeliveredClick}
        onDelete={handleDrawerDelete}
        deliveringId={deliveringId}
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

      <ConfirmModal
        isOpen={!!deliverTarget}
        title="Mark as Delivered"
        message="Are you sure you want to mark this order as delivered?"
        confirmLabel="Confirm"
        cancelLabel="Cancel"
        onConfirm={handleConfirmDeliver}
        onCancel={() => !deliveringId && setDeliverTarget(null)}
        loading={!!deliveringId}
      />
    </>
  );
}
