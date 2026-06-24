import { useState } from 'react';
import { getMonthDays, isSameDay, formatDate } from './helpers';
import StatusBadge from './StatusBadge';
const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function DeliveryCalendar({ orders }) {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [selectedDate, setSelectedDate] = useState(null);

  const days = getMonthDays(currentYear, currentMonth);

  const prevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
    setSelectedDate(null);
  };

  const nextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
    setSelectedDate(null);
  };

  const getOrdersForDate = (date) => {
    if (!date) return [];
    const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
    return orders.filter((o) => o.deliveryDate === dateStr);
  };

  const selectedOrders = selectedDate ? getOrdersForDate(selectedDate) : [];

  return (
    <div className="delivery-calendar">
      <div className="card delivery-calendar__card">
        <div className="delivery-calendar__header">
          <button className="btn btn--icon" onClick={prevMonth} aria-label="Previous month">
            ‹
          </button>
          <h3 className="delivery-calendar__month">
            {MONTH_NAMES[currentMonth]} {currentYear}
          </h3>
          <button className="btn btn--icon" onClick={nextMonth} aria-label="Next month">
            ›
          </button>
        </div>

        <div className="delivery-calendar__grid">
          {DAY_NAMES.map((d) => (
            <div key={d} className="delivery-calendar__day-name">
              {d}
            </div>
          ))}
          {days.map((date, i) => {
            if (!date) {
              return <div key={`empty-${i}`} className="delivery-calendar__day delivery-calendar__day--empty" />;
            }

            const dayOrders = getOrdersForDate(date);
            const isToday = isSameDay(
              `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`,
              today
            );
            const isSelected =
              selectedDate &&
              date.getDate() === selectedDate.getDate() &&
              date.getMonth() === selectedDate.getMonth() &&
              date.getFullYear() === selectedDate.getFullYear();

            return (
              <button
                key={date.toISOString()}
                className={`delivery-calendar__day ${isToday ? 'delivery-calendar__day--today' : ''} ${isSelected ? 'delivery-calendar__day--selected' : ''} ${dayOrders.length > 0 ? 'delivery-calendar__day--has-orders' : ''}`}
                onClick={() => setSelectedDate(date)}
              >
                <span className="delivery-calendar__day-num">{date.getDate()}</span>
                {dayOrders.length > 0 && (
                  <span className="delivery-calendar__dot">{dayOrders.length}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="card delivery-calendar__details">
        <h3 className="card__title">
          {selectedDate
            ? `Deliveries — ${formatDate(`${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`)}`
            : 'Select a date'}
        </h3>
        {selectedDate && selectedOrders.length === 0 && (
          <p className="delivery-calendar__no-orders">No deliveries scheduled.</p>
        )}
        {selectedOrders.map((order) => (
          <div key={order.id} className="delivery-calendar__order">
            <div>
              <span className="delivery-calendar__order-id">{order.orderId}</span>
              <span className="delivery-calendar__order-name">{order.customerName}</span>
            </div>
            <StatusBadge status={order.status} />
          </div>
        ))}
      </div>
    </div>
  );
}
