import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Menu, X as CloseIcon } from 'lucide-react';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Expenses from './pages/Expenses';
import Approvals from './pages/Approvals';
import AdminPanel from './pages/AdminPanel';
import Users from './pages/Users';
import Dashboard from './pages/Dashboard';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import Sidebar from './components/Sidebar';
import { useAuth } from './context/AuthContext';

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const location = useLocation();

  // Close sidebar when navigating on mobile
  React.useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-body)', flexDirection: 'column' }}>
      {/* Mobile Header */}
      <header className="mobile-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '32px', height: '32px', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '8px' }}>
            <Menu size={20} onClick={() => setIsSidebarOpen(true)} style={{ cursor: 'pointer' }}/>
          </div>
          <span style={{ fontWeight: '800', color: 'var(--primary)', fontSize: '18px' }}>ExpensePro</span>
        </div>
        <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#e0e7ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold', color: 'var(--primary)' }}>
          U
        </div>
      </header>

      <div style={{ display: 'flex', flex: 1 }}>
        {/* Overlay */}
        <div className={`sidebar-overlay ${isSidebarOpen ? 'show' : ''}`} onClick={() => setIsSidebarOpen(false)}></div>
        
        {/* Sidebar Container */}
        <div className={`sidebar-container ${isSidebarOpen ? 'open' : ''}`}>
           <Sidebar onClose={() => setIsSidebarOpen(false)} />
        </div>

        <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

const App = () => {
  const { user, loading } = useAuth();

  if (loading) return null;

  return (
    <Routes>
      <Route path="/login" element={!user ? <Login /> : <Navigate to="/dashboard" />} />
      <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/dashboard" />} />
      <Route path="/forgot-password" element={!user ? <ForgotPassword /> : <Navigate to="/dashboard" />} />
      <Route path="/reset-password" element={!user ? <ResetPassword /> : <Navigate to="/dashboard" />} />
      <Route path="/dashboard" element={user ? <DashboardLayout><Dashboard /></DashboardLayout> : <Navigate to="/login" />} />
      <Route path="/expenses" element={user ? <DashboardLayout><Expenses /></DashboardLayout> : <Navigate to="/login" />} />
      <Route path="/approvals" element={user ? <DashboardLayout><Approvals /></DashboardLayout> : <Navigate to="/login" />} />
      <Route path="/users" element={user?.role === 'admin' ? <DashboardLayout><Users /></DashboardLayout> : <Navigate to="/login" />} />
      <Route path="/settings" element={user?.role === 'admin' ? <DashboardLayout><AdminPanel /></DashboardLayout> : <Navigate to="/login" />} />
      <Route path="/" element={<Navigate to="/login" />} />
    </Routes>
  );
};

export default App;
