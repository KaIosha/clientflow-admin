import { useState , useEffect} from "react";
import { Routes, Route } from "react-router-dom";
import { PanelLeft } from "lucide-react";
import Dashboard from "./pages/Dashboard";
import AddCustomer from "./pages/AddCustomer";
import Customers from "./pages/Customers";
import CustomerDetail from "./pages/CustomerDetail";
import EditCustomer from "./pages/EditCustomer";
import Settings from "./pages/Settings";
import Sidebar from "./components/Sidebar";

import "./App.css";
import { getCustomers, mapUser } from "./services/customersApi";



function App() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getCustomers()
      .then((users) => setCustomers(users.map(mapUser)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const handleToggleSidebar = () => {
    if (window.innerWidth <= 768) {
      setMobileOpen((open) => !open);
    } else {
      setCollapsed((c) => !c);
    }
  };

  const addCustomer = (customer) => setCustomers((prev) => [customer, ...prev]);

  const updateCustomer = (id, updates) =>
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, ...updates } : c)),
    );

  const deleteCustomer = (id) =>
    setCustomers((prev) => prev.filter((c) => c.id !== id));

  return (
    <div className="app-layout">
      <div className="mobile-topbar">
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <PanelLeft size={20} />
        </button>
        <span className="mobile-brand">ClientFlow</span>
      </div>
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      {mobileOpen && (
        <div className="sidebar-overlay" onClick={() => setMobileOpen(false)} />
      )}
      <main className="main-content">
        {loading ? (
          <p className="app-status">Loading...</p>
        ) : error ? (
          <p className="app-status">Error: {error}</p>
        ) : (
          <Routes>
            <Route
              path="/"
              element={
                <Dashboard
                  customers={customers}
                  onDelete={deleteCustomer}
                  onToggleSidebar={handleToggleSidebar}
                />
              }
            />
            <Route
              path="/customers"
              element={
                <Customers customers={customers} onDelete={deleteCustomer} />
              }
            />
            <Route
              path="/customers/new"
              element={<AddCustomer onAdd={addCustomer} />}
            />
            <Route
              path="/customers/:id"
              element={
                <CustomerDetail
                  customers={customers}
                  onDelete={deleteCustomer}
                />
              }
            />
            <Route
              path="/customers/:id/edit"
              element={
                <EditCustomer customers={customers} onUpdate={updateCustomer} />
              }
            />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        )}
      </main>
    </div>
  );
}

export default App;
