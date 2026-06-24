export const ORDER_STATUSES = [
  'New Order',
  'Designing',
  'Making',
  'Ready',
  'Delivered',
  'On Hold',
  'Cancelled',
];

export const IN_PRODUCTION_STATUSES = ['Designing', 'Making'];

export const STATUS_COLORS = {
  'New Order': { bg: '#E8F4FD', text: '#1976D2', border: '#BBDEFB' },
  Designing: { bg: '#FFF3E0', text: '#E65100', border: '#FFE0B2' },
  Making: { bg: '#F3E5F5', text: '#7B1FA2', border: '#E1BEE7' },
  Ready: { bg: '#E8F5E9', text: '#2E7D32', border: '#C8E6C9' },
  Delivered: { bg: '#E0F2F1', text: '#00695C', border: '#B2DFDB' },
  'On Hold': { bg: '#FFF8E1', text: '#F57F17', border: '#FFECB3' },
  Cancelled: { bg: '#FFEBEE', text: '#C62828', border: '#FFCDD2' },
};

export const DEFAULT_GIFT_TYPES = [
  'Customized Mug',
  'Photo Frame',
  'Gift Basket',
  'Handmade Card',
  'Scrapbook',
  'Customized Cushion',
  'Keychain',
  'Chocolate Box',
  'Explosion Box',
  'Wall Art',
  'Name Plate',
  'Flower Bouquet',
  'Memory Frame',
  'Birthday Hamper',
  'Wedding Gift Set',
];

export const CURRENCY_OPTIONS = [
  { code: 'PKR', symbol: '₨', label: 'PKR (₨)' },
  { code: 'USD', symbol: '$', label: 'USD ($)' },
  { code: 'EUR', symbol: '€', label: 'EUR (€)' },
  { code: 'GBP', symbol: '£', label: 'GBP (£)' },
];

export const DEFAULT_SETTINGS = {
  businessName: '',
  currency: 'PKR',
  currencySymbol: '₨',
  orderIdPrefix: 'HG',
  darkMode: false,
};

export const SORT_OPTIONS = [
  { value: 'deliveryDate-asc', label: 'Delivery Date (Soonest)' },
  { value: 'deliveryDate-desc', label: 'Delivery Date (Latest)' },
  { value: 'createdAt-desc', label: 'Newest First' },
  { value: 'createdAt-asc', label: 'Oldest First' },
];

export function getCurrencySymbol(currencyCode) {
  const match = CURRENCY_OPTIONS.find((c) => c.code === currencyCode);
  return match?.symbol ?? DEFAULT_SETTINGS.currencySymbol;
}

export const STORAGE_KEYS = {
  ORDERS: 'handcraft_orders',
  GIFT_TYPES: 'handcraft_gift_types',
  SETTINGS: 'handcraft_settings',
};

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊', path: '/' },
  { id: 'orders', label: 'Orders', icon: '📋', path: '/orders' },
  { id: 'add-order', label: 'Add New Order', icon: '➕', path: '/orders/new' },
  { id: 'gift-types', label: 'Gift Types', icon: '🎁', path: '/gift-types' },
  { id: 'calendar', label: 'Calendar', icon: '📅', path: '/calendar' },
  { id: 'reports', label: 'Reports', icon: '📈', path: '/reports' },
  { id: 'settings', label: 'Settings', icon: '⚙️', path: '/settings' },
];
