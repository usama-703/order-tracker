import { createContext, useContext, useCallback, useState } from 'react';
import { useLocalStorage, clearStorageKeys } from './useLocalStorage';
import { STORAGE_KEYS, DEFAULT_SETTINGS, DEFAULT_GIFT_TYPES } from './constants';
import { generateOrderId } from './helpers';

function Toast({ message, type = 'success', onClose }) {
  if (!message) return null;

  return (
    <div className={`toast toast--${type}`} role="status" aria-live="polite">
      <span className="toast__icon">{type === 'success' ? '✓' : '!'}</span>
      <span className="toast__message">{message}</span>
      <button type="button" className="toast__close" onClick={onClose} aria-label="Dismiss">
        ✕
      </button>
    </div>
  );
}

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [orders, setOrders] = useLocalStorage(STORAGE_KEYS.ORDERS, []);
  const [giftTypes, setGiftTypes] = useLocalStorage(
    STORAGE_KEYS.GIFT_TYPES,
    DEFAULT_GIFT_TYPES
  );
  const [settings, setSettings] = useLocalStorage(
    STORAGE_KEYS.SETTINGS,
    DEFAULT_SETTINGS
  );
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    window.setTimeout(() => setToast(null), 3200);
  }, []);

  const addOrder = useCallback(
    (orderData) => {
      const now = new Date().toISOString();
      const newOrder = {
        ...orderData,
        id: crypto.randomUUID(),
        orderId: generateOrderId(settings.orderIdPrefix, orders),
        createdAt: now,
        updatedAt: now,
        deliveredDate: null,
      };
      setOrders((prev) => [...prev, newOrder]);
      return newOrder;
    },
    [orders, settings.orderIdPrefix, setOrders]
  );

  const updateOrder = useCallback(
    (id, orderData) => {
      setOrders((prev) =>
        prev.map((o) => {
          if (o.id !== id) return o;
          const now = new Date().toISOString();
          const updates = { ...orderData, updatedAt: now };
          if (orderData.status === 'Delivered' && o.status !== 'Delivered') {
            updates.deliveredDate = now;
          }
          return { ...o, ...updates };
        })
      );
    },
    [setOrders]
  );

  const markOrderAsDelivered = useCallback(
    (id) =>
      new Promise((resolve) => {
        const now = new Date().toISOString();
        setOrders((prev) =>
          prev.map((o) =>
            o.id === id
              ? { ...o, status: 'Delivered', deliveredDate: now, updatedAt: now }
              : o
          )
        );
        window.setTimeout(resolve, 350);
      }),
    [setOrders]
  );

  const deleteOrder = useCallback(
    (id) => {
      setOrders((prev) => prev.filter((o) => o.id !== id));
    },
    [setOrders]
  );

  const addGiftType = useCallback(
    (name) => {
      const trimmed = name.trim();
      if (!trimmed) return;
      setGiftTypes((prev) => {
        if (prev.some((t) => t.toLowerCase() === trimmed.toLowerCase())) return prev;
        return [...prev, trimmed];
      });
    },
    [setGiftTypes]
  );

  const updateGiftType = useCallback(
    (index, name) => {
      const oldName = giftTypes[index];
      setGiftTypes((prev) => prev.map((t, i) => (i === index ? name.trim() : t)));
      setOrders((prev) =>
        prev.map((o) => (o.giftType === oldName ? { ...o, giftType: name.trim() } : o))
      );
    },
    [giftTypes, setGiftTypes, setOrders]
  );

  const deleteGiftType = useCallback(
    (index) => {
      setGiftTypes((prev) => prev.filter((_, i) => i !== index));
    },
    [setGiftTypes]
  );

  const updateSettings = useCallback(
    (newSettings) => {
      setSettings((prev) => ({ ...prev, ...newSettings }));
    },
    [setSettings]
  );

  const clearAllData = useCallback(() => {
    clearStorageKeys([
      STORAGE_KEYS.ORDERS,
      STORAGE_KEYS.GIFT_TYPES,
      STORAGE_KEYS.SETTINGS,
    ]);
    setOrders([]);
    setGiftTypes(DEFAULT_GIFT_TYPES);
    setSettings(DEFAULT_SETTINGS);
  }, [setOrders, setGiftTypes, setSettings]);

  const value = {
    orders,
    giftTypes,
    settings,
    addOrder,
    updateOrder,
    markOrderAsDelivered,
    deleteOrder,
    addGiftType,
    updateGiftType,
    deleteGiftType,
    updateSettings,
    clearAllData,
    showToast,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
      <Toast
        message={toast?.message}
        type={toast?.type}
        onClose={() => setToast(null)}
      />
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
