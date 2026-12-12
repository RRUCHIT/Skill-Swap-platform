import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import axios from 'axios';
axios.defaults.withCredentials = true;
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Search from './pages/Search';
import Profile from './pages/Profile';
import ProfileEdit from './pages/ProfileEdit';
import SwapList from './pages/SwapList';
import SwapRequest from './pages/SwapRequest';
import SwapDetails from './pages/SwapDetails';
import Help from './pages/Help';
import Contact from './pages/Contact';
import Privacy from './pages/Privacy';
import Terms from './pages/Terms';
import AdminDashboard from './pages/AdminDashboard';
import AdminUsers from './pages/AdminUsers';
import AdminSwaps from './pages/AdminSwaps';
import AdminContacts from './pages/AdminContacts';
import AdminAnnouncements from './pages/AdminAnnouncements';
import { Navigate } from 'react-router-dom';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in
    const checkAuth = async () => {
      try {
        const response = await axios.get('/api/auth/me');
        if (response.data.success) {
          setUser(response.data.user);
        }
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
  };

  const handleUpdateUser = (userData) => {
    setUser(prev => ({ ...prev, ...userData }));
  };

  const handleLogout = async () => {
    try {
      await axios.post('/api/auth/logout');
      setUser(null);
    } catch (err) {
      console.error('Logout failed', err);
    }
  };

  // Protected Route component
  const ProtectedRoute = ({ children }) => {
    if (!user) {
      return <Navigate to="/login" />;
    }
    return children;
  };

  // Admin Route component
  const AdminRoute = ({ children }) => {
    if (!user || user.role !== 'admin') {
      return <Navigate to="/dashboard" />;
    }
    return children;
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app-container d-flex flex-column min-vh-100" style={{ backgroundColor: '#f7f1e3' }}>
        <Header user={user} isAdmin={user?.role === 'admin'} onLogout={handleLogout} />
        <main className="flex-grow-1" style={{ paddingTop: '100px', paddingBottom: '40px' }}>
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            <Route path="/login" element={user ? <Navigate to="/dashboard" /> : <Login onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/register" element={user ? <Navigate to="/dashboard" /> : <Register onLoginSuccess={handleLoginSuccess} />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/search" element={<Search />} />
            <Route path="/profile" element={<ProtectedRoute><Profile currentUser={user} /></ProtectedRoute>} />
            <Route path="/profile/edit" element={<ProtectedRoute><ProfileEdit currentUser={user} onUpdate={handleUpdateUser} /></ProtectedRoute>} />
            <Route path="/profile/:id" element={<Profile currentUser={user} />} />
            <Route path="/swaps" element={<ProtectedRoute><SwapList currentUser={user} /></ProtectedRoute>} />
            <Route path="/swaps/request/:id" element={<ProtectedRoute><SwapRequest currentUser={user} /></ProtectedRoute>} />
            <Route path="/swaps/:id" element={<ProtectedRoute><SwapDetails currentUser={user} /></ProtectedRoute>} />
            <Route path="/help" element={<Help />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            
            {/* Admin Routes */}
            <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
            <Route path="/admin/users" element={<AdminRoute><AdminUsers /></AdminRoute>} />
            <Route path="/admin/swaps" element={<AdminRoute><AdminSwaps /></AdminRoute>} />
            <Route path="/admin/contacts" element={<AdminRoute><AdminContacts /></AdminRoute>} />
            <Route path="/admin/announcements" element={<AdminRoute><AdminAnnouncements /></AdminRoute>} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
