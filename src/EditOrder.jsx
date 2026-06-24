import { useNavigate, useParams, useOutletContext, Link } from 'react-router-dom';
import Header from './Header';
import OrderForm from './OrderForm';
import { useApp } from './AppContext';

export default function EditOrder() {
  const { id } = useParams();
  const { openSidebar } = useOutletContext();
  const { orders, giftTypes, updateOrder, addGiftType, settings } = useApp();
  const navigate = useNavigate();

  const order = orders.find((o) => o.id === id);

  if (!order) {
    return (
      <>
        <Header title="Order Not Found" onMenuClick={openSidebar} />
        <div className="page-content">
          <div className="card">
            <p style={{ textAlign: 'center', color: '#8b7fa8' }}>
              This order could not be found.{' '}
              <Link to="/orders" style={{ color: '#6b4fa0' }}>
                Back to orders
              </Link>
            </p>
          </div>
        </div>
      </>
    );
  }

  const handleSubmit = (formData, { isNewGiftType } = {}) => {
    if (isNewGiftType) {
      addGiftType(formData.giftType);
    }
    updateOrder(id, formData);
    navigate('/orders');
  };

  return (
    <>
      <Header
        title={`Edit Order ${order.orderId}`}
        subtitle={order.customerName}
        onMenuClick={openSidebar}
      />
      <div className="page-content">
        <div className="card">
          <OrderForm
            initialData={order}
            giftTypes={giftTypes}
            currencySymbol={settings.currencySymbol}
            allowCustomGiftType
            onSubmit={handleSubmit}
            onCancel={() => navigate('/orders')}
            submitLabel="Update Order"
          />
        </div>
      </div>
    </>
  );
}
