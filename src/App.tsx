import { NavLink, Navigate, Route, Routes } from 'react-router-dom';

import { useAuth } from './auth';
import { AdsPage } from './pages/Ads';
import { BrokersPage } from './pages/Brokers';
import { CustomerDetailPage } from './pages/CustomerDetail';
import { CustomersPage } from './pages/Customers';
import { DashboardPage } from './pages/Dashboard';
import { LoginPage } from './pages/Login';
import { ProceduresPage } from './pages/Procedures';

function Shell({ children }: { children: React.ReactNode }) {
  const { admin, logout } = useAuth();
  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">
          Rental<span> Admin</span>
        </div>
        <nav className="nav">
          <NavLink to="/" end>
            Dashboard
          </NavLink>
          <NavLink to="/customers">Customers</NavLink>
          <NavLink to="/brokers">Brokers</NavLink>
          <NavLink to="/procedures">Procedures</NavLink>
          <NavLink to="/ads">Advertising</NavLink>
        </nav>
        <div className="sidebar-footer">
          <div className="muted" style={{ fontSize: 13, marginBottom: 10 }}>
            {admin?.email}
          </div>
          <button className="secondary" onClick={logout} style={{ width: '100%' }}>
            Sign out
          </button>
        </div>
      </aside>
      <main className="content">{children}</main>
    </div>
  );
}

export default function App() {
  const { authenticated } = useAuth();

  if (!authenticated) {
    return (
      <Routes>
        <Route path="*" element={<LoginPage />} />
      </Routes>
    );
  }

  return (
    <Shell>
      <Routes>
        <Route path="/" element={<DashboardPage />} />
        <Route path="/customers" element={<CustomersPage />} />
        <Route path="/customers/:id" element={<CustomerDetailPage />} />
        <Route path="/brokers" element={<BrokersPage />} />
        <Route path="/procedures" element={<ProceduresPage />} />
        <Route path="/ads" element={<AdsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Shell>
  );
}
