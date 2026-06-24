import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import Header from './Header';
import ConfirmModal from './ConfirmModal';
import { useApp } from './AppContext';
import {
  CURRENCY_OPTIONS,
  DEFAULT_SETTINGS,
  STORAGE_KEYS,
  getCurrencySymbol,
} from './constants';
import { exportAppData } from './export';
export default function Settings() {
  const { openSidebar } = useOutletContext();
  const { settings, updateSettings, clearAllData, orders, giftTypes } = useApp();

  const [form, setForm] = useState({ ...DEFAULT_SETTINGS, ...settings });
  const [saved, setSaved] = useState(false);
  const [showClearModal, setShowClearModal] = useState(false);

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setForm({ ...DEFAULT_SETTINGS });
    updateSettings(DEFAULT_SETTINGS);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleClearData = () => {
    clearAllData();
    setShowClearModal(false);
    setForm({ ...DEFAULT_SETTINGS });
  };

  const handleExport = () => {
    exportAppData({ orders, giftTypes, settings: { ...DEFAULT_SETTINGS, ...settings, ...form } });
  };

  const storageSize = Math.round(
    (
      (localStorage.getItem(STORAGE_KEYS.ORDERS)?.length || 0) +
      (localStorage.getItem(STORAGE_KEYS.GIFT_TYPES)?.length || 0) +
      (localStorage.getItem(STORAGE_KEYS.SETTINGS)?.length || 0)
    ) / 1024 * 10
  ) / 10;

  return (
    <>
      <Header
        title="Settings"
        subtitle="Configure your business preferences"
        onMenuClick={openSidebar}
      />
      <div className="page-content">
        <div className="card settings-form">
          <h3 className="card__title">Business Settings</h3>
          <form onSubmit={handleSave}>
            <div className="settings-form__grid">
              <div className="form-group">
                <label htmlFor="businessName">Business Name</label>
                <input
                  id="businessName"
                  type="text"
                  value={form.businessName}
                  onChange={(e) => handleChange('businessName', e.target.value)}
                  placeholder="Your business name"
                />
              </div>
              <div className="form-group">
                <label htmlFor="orderIdPrefix">Order ID Prefix</label>
                <input
                  id="orderIdPrefix"
                  type="text"
                  value={form.orderIdPrefix}
                  onChange={(e) =>
                    handleChange('orderIdPrefix', e.target.value.toUpperCase())
                  }
                  maxLength={5}
                />
              </div>
              <div className="form-group">
                <label htmlFor="currency">Currency Code</label>
                <select
                  id="currency"
                  value={form.currency}
                  onChange={(e) => {
                    const code = e.target.value;
                    setForm((prev) => ({
                      ...prev,
                      currency: code,
                      currencySymbol: getCurrencySymbol(code),
                    }));
                    setSaved(false);
                  }}
                >
                  {CURRENCY_OPTIONS.map(({ code, label }) => (
                    <option key={code} value={code}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="form-group settings-toggle">
                <label htmlFor="darkMode">Dark Mode</label>
                <label className="settings-toggle__switch">
                  <input
                    id="darkMode"
                    type="checkbox"
                    checked={!!form.darkMode}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      handleChange('darkMode', checked);
                      updateSettings({ darkMode: checked });
                    }}
                  />
                  <span className="settings-toggle__slider" />
                </label>
              </div>
            </div>
            <div className="settings-form__actions">
              <button type="button" className="btn btn--secondary" onClick={handleReset}>
                Reset Defaults
              </button>
              <button type="submit" className="btn btn--primary">
                Save Settings
              </button>
            </div>
            {saved && <p className="settings-form__saved">Settings saved successfully!</p>}
          </form>
        </div>

        <div className="card settings-info">
          <h3 className="card__title">Data Storage</h3>
          <p className="settings-info__text">
            All your data is stored locally in your browser using localStorage.
            Your {orders.length} orders and settings are automatically saved
            and will persist when you close and reopen the browser.
          </p>
          <div className="settings-info__stats">
            <div className="settings-info__stat">
              <span className="settings-info__stat-value">{orders.length}</span>
              <span className="settings-info__stat-label">Orders</span>
            </div>
            <div className="settings-info__stat">
              <span className="settings-info__stat-value">{giftTypes.length}</span>
              <span className="settings-info__stat-label">Gift Types</span>
            </div>
            <div className="settings-info__stat">
              <span className="settings-info__stat-value">{storageSize}</span>
              <span className="settings-info__stat-label">Storage (approx KB)</span>
            </div>
          </div>
          <div className="settings-info__actions">
            <button type="button" className="btn btn--secondary" onClick={handleExport}>
              Export Data (JSON)
            </button>
          </div>
        </div>

        <div className="card settings-danger">
          <h3 className="card__title card__title--danger">Danger Zone</h3>
          <p className="settings-info__text">
            Permanently delete all orders, gift types, and reset settings to defaults.
            This action cannot be undone.
          </p>
          <button
            className="btn btn--danger"
            onClick={() => setShowClearModal(true)}
          >
            Clear All Data
          </button>
        </div>
      </div>

      <ConfirmModal
        isOpen={showClearModal}
        title="Clear All Data"
        message="Are you sure you want to delete ALL orders and reset all settings? This will permanently remove all your data from localStorage."
        confirmLabel="Clear Everything"
        onConfirm={handleClearData}
        onCancel={() => setShowClearModal(false)}
        danger
      />
    </>
  );
}
