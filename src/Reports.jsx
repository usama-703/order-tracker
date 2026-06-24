import { useMemo } from 'react';
import { useOutletContext } from 'react-router-dom';
import Header from './Header';
import { useApp } from './AppContext';
import {
  calculateStats,
  getGiftTypeStats,
  getPopularGiftTypes,
  formatCurrency,
} from './helpers';
import { ORDER_STATUSES } from './constants';
export default function Reports() {
  const { openSidebar } = useOutletContext();
  const { orders, giftTypes, settings } = useApp();

  const stats = calculateStats(orders);
  const giftStats = getGiftTypeStats(orders, giftTypes);
  const popularGiftTypes = getPopularGiftTypes(orders);

  const statusBreakdown = useMemo(() => {
    return ORDER_STATUSES.map((status) => ({
      status,
      count: orders.filter((o) => o.status === status).length,
    }));
  }, [orders]);

  const monthlyRevenue = useMemo(() => {
    const months = {};
    orders
      .filter((o) => o.status === 'Delivered')
      .forEach((o) => {
        const date = new Date(o.updatedAt || o.createdAt);
        const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
        const label = date.toLocaleDateString('en-US', {
          month: 'short',
          year: 'numeric',
        });
        if (!months[key]) months[key] = { label, revenue: 0 };
        months[key].revenue +=
          (Number(o.price) || 0) * (Number(o.quantity) || 1);
      });
    return Object.entries(months)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([, data]) => data);
  }, [orders]);

  const maxMonthly = Math.max(...monthlyRevenue.map((m) => m.revenue), 1);
  const avgOrderValue =
    stats.delivered > 0 ? stats.revenue / stats.delivered : 0;

  return (
    <>
      <Header
        title="Reports"
        subtitle="Business analytics and insights"
        onMenuClick={openSidebar}
      />
      <div className="page-content">
        <div className="reports-summary-cards">
          <div className="reports-summary-card">
            <span className="reports-summary-card__label">Delivered Orders</span>
            <span className="reports-summary-card__value">{stats.delivered}</span>
          </div>
          <div className="reports-summary-card">
            <span className="reports-summary-card__label">Cancelled Orders</span>
            <span className="reports-summary-card__value reports-summary-card__value--danger">
              {stats.cancelled}
            </span>
          </div>
          <div className="reports-summary-card">
            <span className="reports-summary-card__label">Avg. Order Value</span>
            <span className="reports-summary-card__value">
              {formatCurrency(avgOrderValue, settings.currencySymbol)}
            </span>
          </div>
          <div className="reports-summary-card">
            <span className="reports-summary-card__label">Top Gift Type</span>
            <span className="reports-summary-card__value reports-summary-card__value--small">
              {popularGiftTypes[0]?.type || '—'}
            </span>
          </div>
        </div>

        <div className="reports-grid">
          <div className="card">
            <h3 className="card__title">Revenue Overview</h3>
            <div className="reports-stat-row">
              <div className="reports-stat">
                <span className="reports-stat__label">Total Revenue</span>
                <span className="reports-stat__value reports-stat__value--primary">
                  {formatCurrency(stats.revenue, settings.currencySymbol)}
                </span>
              </div>
              <div className="reports-stat">
                <span className="reports-stat__label">Pending Revenue</span>
                <span className="reports-stat__value">
                  {formatCurrency(stats.pendingRevenue, settings.currencySymbol)}
                </span>
              </div>
              <div className="reports-stat">
                <span className="reports-stat__label">Total Orders</span>
                <span className="reports-stat__value">{stats.total}</span>
              </div>
            </div>
          </div>

          <div className="card">
            <h3 className="card__title">Order Status Breakdown</h3>
            <div className="reports-status-list">
              {statusBreakdown.map(({ status, count }) => (
                <div key={status} className="reports-status-item">
                  <span className="reports-status-item__name">{status}</span>
                  <div className="reports-status-item__bar-track">
                    <div
                      className="reports-status-item__bar-fill"
                      style={{
                        width: `${orders.length ? (count / orders.length) * 100 : 0}%`,
                      }}
                    />
                  </div>
                  <span className="reports-status-item__count">{count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {monthlyRevenue.length > 0 && (
          <div className="card" style={{ marginTop: 20 }}>
            <h3 className="card__title">Monthly Sales Performance</h3>
            <div className="reports-monthly">
              {monthlyRevenue.map((month) => (
                <div key={month.label} className="reports-monthly__item">
                  <span className="reports-monthly__label">{month.label}</span>
                  <div className="reports-monthly__bar-track">
                    <div
                      className="reports-monthly__bar-fill"
                      style={{
                        width: `${(month.revenue / maxMonthly) * 100}%`,
                      }}
                    />
                  </div>
                  <span className="reports-monthly__value">
                    {formatCurrency(month.revenue, settings.currencySymbol)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="card" style={{ marginTop: 20 }}>
          <h3 className="card__title">Most Popular Gift Types</h3>
          {popularGiftTypes.length === 0 ? (
            <p className="reports-empty">No order data yet.</p>
          ) : (
            <div className="reports-popular-list">
              {popularGiftTypes.map(({ type, count }, index) => (
                <div key={type} className="reports-popular-item">
                  <span className="reports-popular-item__rank">#{index + 1}</span>
                  <span className="reports-popular-item__name">{type}</span>
                  <span className="reports-popular-item__count">{count} orders</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card" style={{ marginTop: 20 }}>
          <h3 className="card__title">Revenue by Gift Type</h3>
          <div className="reports-gift-table">
            <div className="reports-gift-table__header">
              <span>Gift Type</span>
              <span>Orders</span>
              <span>Revenue</span>
            </div>
            {Object.entries(giftStats)
              .sort((a, b) => b[1].revenue - a[1].revenue)
              .map(([type, data]) => (
                <div key={type} className="reports-gift-table__row">
                  <span>{type}</span>
                  <span>{data.count}</span>
                  <span>{formatCurrency(data.revenue, settings.currencySymbol)}</span>
                </div>
              ))}
          </div>
        </div>
      </div>
    </>
  );
}
