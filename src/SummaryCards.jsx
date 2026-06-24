import { formatCurrency } from './helpers';
const CARD_CONFIG = [
  { key: 'total', label: 'Total Orders', icon: '📦', color: '#6b4fa0', bg: '#ede4f7' },
  { key: 'pending', label: 'Pending Orders', icon: '⏳', color: '#1976D2', bg: '#E8F4FD' },
  { key: 'inProduction', label: 'In Production', icon: '🔨', color: '#7B1FA2', bg: '#F3E5F5' },
  { key: 'delivered', label: 'Delivered', icon: '🚚', color: '#00695C', bg: '#E0F2F1' },
  { key: 'revenue', label: 'Total Revenue', icon: '💰', color: '#E65100', bg: '#FFF3E0', isRevenue: true },
];

export default function SummaryCards({ stats, currencySymbol }) {
  return (
    <div className="summary-cards">
      {CARD_CONFIG.map((card) => (
        <div key={card.key} className="summary-card" style={{ '--card-bg': card.bg }}>
          <div className="summary-card__icon" style={{ background: card.bg, color: card.color }}>
            {card.icon}
          </div>
          <div className="summary-card__content">
            <p className="summary-card__label">{card.label}</p>
            <p className="summary-card__value" style={{ color: card.color }}>
              {card.isRevenue
                ? formatCurrency(stats.revenue, currencySymbol)
                : stats[card.key]}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
