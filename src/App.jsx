import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './AppContext';
import ThemeEffect from './ThemeEffect';
import Layout from './Layout';
import Dashboard from './Dashboard';
import Orders from './Orders';
import AddOrder from './AddOrder';
import EditOrder from './EditOrder';
import GiftTypes from './GiftTypes';
import Calendar from './Calendar';
import Reports from './Reports';
import Settings from './Settings';

export default function App() {
  return (
    <AppProvider>
      <ThemeEffect />
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="orders" element={<Orders />} />
            <Route path="orders/new" element={<AddOrder />} />
            <Route path="orders/edit/:id" element={<EditOrder />} />
            <Route path="gift-types" element={<GiftTypes />} />
            <Route path="calendar" element={<Calendar />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
