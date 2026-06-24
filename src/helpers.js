import { DEFAULT_SETTINGS, IN_PRODUCTION_STATUSES } from './constants';

export function generateOrderId(prefix, existingOrders) {
  const nums = existingOrders
    .map((o) => {
      const match = o.orderId?.match(new RegExp(`^${prefix}-(\\d+)$`));
      return match ? parseInt(match[1], 10) : 0;
    })
    .filter((n) => n > 0);

  const next = nums.length > 0 ? Math.max(...nums) + 1 : 1;
  return `${prefix}-${String(next).padStart(4, '0')}`;
}

export function formatCurrency(
  amount,
  symbol = DEFAULT_SETTINGS.currencySymbol
) {
  return `${symbol}${Number(amount).toLocaleString('en-PK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  })}`;
}

export function formatDate(dateStr) {
  if (!dateStr) return '—';
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatOrderDate(isoStr) {
  if (!isoStr) return '—';
  const date = new Date(isoStr);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDeliveredDateTime(isoStr) {
  if (!isoStr) return '—';
  const date = new Date(isoStr);
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function isSameDay(dateStr, targetDate) {
  if (!dateStr) return false;
  const d = new Date(dateStr + 'T00:00:00');
  return (
    d.getFullYear() === targetDate.getFullYear() &&
    d.getMonth() === targetDate.getMonth() &&
    d.getDate() === targetDate.getDate()
  );
}

export function getMonthDays(year, month) {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days = [];

  for (let i = 0; i < firstDay.getDay(); i++) {
    days.push(null);
  }

  for (let d = 1; d <= lastDay.getDate(); d++) {
    days.push(new Date(year, month, d));
  }

  return days;
}

export function sortOrdersByDate(orders, field = 'createdAt', desc = true) {
  return [...orders].sort((a, b) => {
    const aVal = a[field] || '';
    const bVal = b[field] || '';
    return desc ? bVal.localeCompare(aVal) : aVal.localeCompare(bVal);
  });
}

export function calculateStats(orders) {
  const active = orders.filter((o) => o.status !== 'Cancelled');
  const revenue = active
    .filter((o) => o.status === 'Delivered')
    .reduce((sum, o) => sum + (Number(o.price) || 0) * (Number(o.quantity) || 1), 0);

  return {
    total: orders.length,
    pending: orders.filter(
      (o) => o.status !== 'Delivered' && o.status !== 'Cancelled'
    ).length,
    new: orders.filter((o) => o.status === 'New Order').length,
    inProduction: orders.filter((o) =>
      IN_PRODUCTION_STATUSES.includes(o.status)
    ).length,
    ready: orders.filter((o) => o.status === 'Ready').length,
    delivered: orders.filter((o) => o.status === 'Delivered').length,
    onHold: orders.filter((o) => o.status === 'On Hold').length,
    cancelled: orders.filter((o) => o.status === 'Cancelled').length,
    revenue,
    pendingRevenue: active
      .filter((o) => o.status !== 'Delivered')
      .reduce((sum, o) => sum + (Number(o.price) || 0) * (Number(o.quantity) || 1), 0),
  };
}

export function getTodayPendingDeliveries(orders, today = new Date()) {
  return orders.filter(
    (o) =>
      o.deliveryDate &&
      isSameDay(o.deliveryDate, today) &&
      o.status !== 'Delivered' &&
      o.status !== 'Cancelled'
  );
}

export function getUpcomingOrders(orders) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return orders
    .filter((o) => {
      if (!o.deliveryDate || o.status === 'Cancelled' || o.status === 'Delivered') {
        return false;
      }
      const delivery = new Date(o.deliveryDate + 'T00:00:00');
      return delivery >= today;
    })
    .sort((a, b) => a.deliveryDate.localeCompare(b.deliveryDate));
}

export function getPopularGiftTypes(orders, limit = 5) {
  const counts = {};

  orders.forEach((order) => {
    const type = order.giftType || 'Other';
    counts[type] = (counts[type] || 0) + 1;
  });

  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([type, count]) => ({ type, count }));
}

export function getGiftTypeStats(orders, giftTypes) {
  const stats = {};
  giftTypes.forEach((type) => {
    stats[type] = { count: 0, revenue: 0 };
  });

  orders.forEach((order) => {
    const type = order.giftType || 'Other';
    if (!stats[type]) stats[type] = { count: 0, revenue: 0 };
    stats[type].count += 1;
    if (order.status === 'Delivered') {
      stats[type].revenue +=
        (Number(order.price) || 0) * (Number(order.quantity) || 1);
    }
  });

  return stats;
}
