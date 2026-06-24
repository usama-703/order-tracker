import { ORDER_STATUSES, SORT_OPTIONS } from './constants';
export default function OrderFilters({
  search,
  onSearchChange,
  statusFilter,
  onStatusChange,
  giftTypeFilter,
  onGiftTypeChange,
  sortValue,
  onSortChange,
  giftTypes,
}) {
  return (
    <div className="order-filters">
      <div className="order-filters__search">
        <span className="order-filters__search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search by customer, order ID, phone..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="order-filters__input"
        />
      </div>
      <select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        className="order-filters__select"
      >
        <option value="">All Statuses</option>
        {ORDER_STATUSES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>
      <select
        value={giftTypeFilter}
        onChange={(e) => onGiftTypeChange(e.target.value)}
        className="order-filters__select"
      >
        <option value="">All Gift Types</option>
        {giftTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
      <select
        value={sortValue}
        onChange={(e) => onSortChange(e.target.value)}
        className="order-filters__select"
      >
        {SORT_OPTIONS.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    </div>
  );
}
