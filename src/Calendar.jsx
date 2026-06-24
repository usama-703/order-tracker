import { useOutletContext } from 'react-router-dom';
import Header from './Header';
import DeliveryCalendar from './DeliveryCalendar';
import { useApp } from './AppContext';

export default function Calendar() {
  const { openSidebar } = useOutletContext();
  const { orders } = useApp();

  const activeOrders = orders.filter((o) => o.status !== 'Cancelled');

  return (
    <>
      <Header
        title="Delivery Calendar"
        subtitle="View and manage upcoming deliveries"
        onMenuClick={openSidebar}
      />
      <div className="page-content">
        <DeliveryCalendar orders={activeOrders} />
      </div>
    </>
  );
}
