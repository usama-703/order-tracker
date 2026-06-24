import { STATUS_COLORS } from './constants';

export default function StatusBadge({ status }) {
  const colors = STATUS_COLORS[status] || STATUS_COLORS['New Order'];

  return (
    <span
      className="status-badge"
      style={{
        backgroundColor: colors.bg,
        color: colors.text,
        borderColor: colors.border,
      }}
    >
      {status}
    </span>
  );
}

export function CompletedBadge() {
  return (
    <span className="completed-badge" aria-label="Order completed">
      Completed
    </span>
  );
}
