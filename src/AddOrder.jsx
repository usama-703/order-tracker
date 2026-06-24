import { useNavigate, useOutletContext } from 'react-router-dom';
import Header from './Header';
import OrderForm from './OrderForm';
import { useApp } from './AppContext';

export default function AddOrder() {
  const { openSidebar } = useOutletContext();
  const { giftTypes, addOrder, addGiftType, settings } = useApp();
  const navigate = useNavigate();

  const handleSubmit = (formData, { isNewGiftType } = {}) => {
    if (isNewGiftType) {
      addGiftType(formData.giftType);
    }
    addOrder(formData);
    navigate('/orders');
  };

  return (
    <>
      <Header
        title="Add New Order"
        subtitle="Create a new customer order"
        onMenuClick={openSidebar}
      />
      <div className="page-content">
        <div className="card">
          <OrderForm
            giftTypes={giftTypes}
            currencySymbol={settings.currencySymbol}
            allowCustomGiftType
            onSubmit={handleSubmit}
            onCancel={() => navigate('/orders')}
            submitLabel="Create Order"
          />
        </div>
      </div>
    </>
  );
}
