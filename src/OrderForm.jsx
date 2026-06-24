import { useState, useEffect } from 'react';
import { ORDER_STATUSES } from './constants';
import { validateOrder } from './validators';
const EMPTY_FORM = {
  customerName: '',
  phone: '',
  email: '',
  giftType: '',
  quantity: 1,
  price: '',
  deliveryDate: '',
  status: 'New Order',
  customMessage: '',
  notes: '',
};

export default function OrderForm({
  initialData,
  giftTypes,
  currencySymbol,
  allowCustomGiftType = false,
  onSubmit,
  onCancel,
  submitLabel = 'Save Order',
}) {
  const [form, setForm] = useState(initialData || EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [usingCustomGiftType, setUsingCustomGiftType] = useState(false);
  const [customGiftType, setCustomGiftType] = useState('');

  useEffect(() => {
    if (initialData) {
      setForm(initialData);
      const typeNotInList =
        initialData.giftType &&
        !giftTypes.some(
          (t) => t.toLowerCase() === initialData.giftType.toLowerCase()
        );
      setUsingCustomGiftType(!!typeNotInList);
      setCustomGiftType(typeNotInList ? initialData.giftType : '');
    }
  }, [initialData, giftTypes]);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const resolvedGiftType = usingCustomGiftType
      ? customGiftType.trim()
      : form.giftType.trim();

    const payload = {
      ...form,
      giftType: resolvedGiftType,
      quantity: Number(form.quantity),
      price: Number(form.price),
    };

    const validationErrors = validateOrder(payload);
    if (usingCustomGiftType && resolvedGiftType.length < 2) {
      validationErrors.giftType = 'Gift type must be at least 2 characters';
    }

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const isNewGiftType =
      allowCustomGiftType &&
      usingCustomGiftType &&
      !giftTypes.some(
        (t) => t.toLowerCase() === resolvedGiftType.toLowerCase()
      );

    onSubmit(payload, { isNewGiftType });
  };

  return (
    <form className="order-form" onSubmit={handleSubmit} noValidate>
      <div className="order-form__grid">
        <div className="form-group">
          <label htmlFor="customerName">Customer Name *</label>
          <input
            id="customerName"
            type="text"
            value={form.customerName}
            onChange={(e) => handleChange('customerName', e.target.value)}
            className={errors.customerName ? 'input--error' : ''}
            placeholder="Enter customer name"
          />
          {errors.customerName && (
            <span className="form-error">{errors.customerName}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="phone">Phone Number *</label>
          <input
            id="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            className={errors.phone ? 'input--error' : ''}
            placeholder="03XX XXXXXXX"
          />
          {errors.phone && <span className="form-error">{errors.phone}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            value={form.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="customer@email.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="giftType">Gift Type *</label>
          {usingCustomGiftType ? (
            <div className="order-form__gift-custom">
              <input
                id="giftType"
                type="text"
                value={customGiftType}
                onChange={(e) => {
                  setCustomGiftType(e.target.value);
                  if (errors.giftType) {
                    setErrors((prev) => ({ ...prev, giftType: undefined }));
                  }
                }}
                className={errors.giftType ? 'input--error' : ''}
                placeholder="Enter new gift type"
              />
              <button
                type="button"
                className="order-form__gift-switch"
                onClick={() => {
                  setUsingCustomGiftType(false);
                  setCustomGiftType('');
                  handleChange('giftType', '');
                }}
              >
                Choose from list
              </button>
            </div>
          ) : (
            <div className="order-form__gift-select">
              <select
                id="giftType"
                value={form.giftType}
                onChange={(e) => handleChange('giftType', e.target.value)}
                className={errors.giftType ? 'input--error' : ''}
              >
                <option value="">Select gift type</option>
                {giftTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
              {allowCustomGiftType && (
                <button
                  type="button"
                  className="order-form__gift-switch"
                  onClick={() => {
                    setUsingCustomGiftType(true);
                    handleChange('giftType', '');
                  }}
                >
                  Gift type not listed? Add your own
                </button>
              )}
            </div>
          )}
          {errors.giftType && (
            <span className="form-error">{errors.giftType}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="quantity">Quantity *</label>
          <input
            id="quantity"
            type="number"
            min="1"
            value={form.quantity}
            onChange={(e) => handleChange('quantity', e.target.value)}
            className={errors.quantity ? 'input--error' : ''}
          />
          {errors.quantity && (
            <span className="form-error">{errors.quantity}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="price">Unit Price ({currencySymbol}) *</label>
          <input
            id="price"
            type="number"
            min="0"
            step="1"
            value={form.price}
            onChange={(e) => handleChange('price', e.target.value)}
            className={errors.price ? 'input--error' : ''}
            placeholder="0"
          />
          {errors.price && <span className="form-error">{errors.price}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="deliveryDate">Delivery Date *</label>
          <input
            id="deliveryDate"
            type="date"
            value={form.deliveryDate}
            onChange={(e) => handleChange('deliveryDate', e.target.value)}
            className={errors.deliveryDate ? 'input--error' : ''}
          />
          {errors.deliveryDate && (
            <span className="form-error">{errors.deliveryDate}</span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="status">Order Status *</label>
          <select
            id="status"
            value={form.status}
            onChange={(e) => handleChange('status', e.target.value)}
            className={errors.status ? 'input--error' : ''}
          >
            {ORDER_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          {errors.status && <span className="form-error">{errors.status}</span>}
        </div>
      </div>

      <div className="form-group form-group--full">
        <label htmlFor="customMessage">Custom Message</label>
        <textarea
          id="customMessage"
          value={form.customMessage}
          onChange={(e) => handleChange('customMessage', e.target.value)}
          placeholder="Personalized message for the gift..."
          rows={3}
        />
      </div>

      <div className="form-group form-group--full">
        <label htmlFor="notes">Notes</label>
        <textarea
          id="notes"
          value={form.notes}
          onChange={(e) => handleChange('notes', e.target.value)}
          placeholder="Special instructions, color preferences, etc."
          rows={3}
        />
      </div>

      <div className="order-form__actions">
        {onCancel && (
          <button type="button" className="btn btn--secondary" onClick={onCancel}>
            Cancel
          </button>
        )}
        <button type="submit" className="btn btn--primary">
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
