export function validateOrder(form) {
  const errors = {};

  if (!form.customerName?.trim()) {
    errors.customerName = 'Customer name is required';
  }

  if (!form.phone?.trim()) {
    errors.phone = 'Phone number is required';
  } else if (!/^[\d\s\-+().]{7,20}$/.test(form.phone.trim())) {
    errors.phone = 'Enter a valid phone number';
  }

  if (!form.giftType?.trim()) {
    errors.giftType = 'Gift type is required';
  }

  if (!form.quantity || Number(form.quantity) < 1) {
    errors.quantity = 'Quantity must be at least 1';
  }

  if (form.price === '' || form.price === null || Number(form.price) < 0) {
    errors.price = 'Price must be 0 or greater';
  }

  if (!form.deliveryDate) {
    errors.deliveryDate = 'Delivery date is required';
  }

  if (!form.status) {
    errors.status = 'Status is required';
  }

  return errors;
}

export function validateGiftType(name, existingTypes, editingIndex = -1) {
  const errors = {};
  const trimmed = name?.trim();

  if (!trimmed) {
    errors.name = 'Gift type name is required';
  } else if (trimmed.length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else {
    const duplicate = existingTypes.findIndex(
      (t, i) => t.toLowerCase() === trimmed.toLowerCase() && i !== editingIndex
    );
    if (duplicate !== -1) {
      errors.name = 'This gift type already exists';
    }
  }

  return errors;
}
