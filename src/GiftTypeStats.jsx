import { formatCurrency } from './helpers';
export default function GiftTypeStats({ stats, currencySymbol }) {
  const entries = Object.entries(stats).sort((a, b) => b[1].count - a[1].count);
  const maxCount = Math.max(...entries.map(([, s]) => s.count), 1);

  if (entries.length === 0) {
    return (
      <div className="card gift-stats">
        <div className="card__header">
          <h3 className="card__title">Gift Type Statistics</h3>
        </div>
        <p className="gift-stats__empty">No gift types configured yet.</p>
      </div>
    );
  }

  return (
    <div className="card gift-stats">
      <div className="card__header">
        <h3 className="card__title">Gift Type Statistics</h3>
      </div>
      <div className="gift-stats__list">
        {entries.map(([type, data]) => (
          <div key={type} className="gift-stats__item">
            <div className="gift-stats__header">
              <span className="gift-stats__name">{type}</span>
              <span className="gift-stats__count">{data.count} orders</span>
            </div>
            <div className="gift-stats__bar-track">
              <div
                className="gift-stats__bar-fill"
                style={{ width: `${(data.count / maxCount) * 100}%` }}
              />
            </div>
            <span className="gift-stats__revenue">
              Revenue: {formatCurrency(data.revenue, currencySymbol)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
