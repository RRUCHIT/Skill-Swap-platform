import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/admin/stats', { withCredentials: true });
      if (response.data.success) {
        setData(response.data);
      }
    } catch (err) {
      setError('Failed to fetch admin stats. Please make sure you are logged in as admin.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="container py-5 text-center"><div className="spinner-border text-primary"></div></div>;
  if (error) return <div className="container py-5"><div className="alert alert-danger">{error}</div></div>;

  const { stats, recentUsers, recentSwaps, recentFeedback } = data;

  return (
    <div className="container py-4 mt-4">
      {/* Welcome Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #2c3e50 0%, #34495e 100%)', color: 'white' }}>
            <div className="card-body text-center py-5">
              <h1 className="display-5 fw-bold mb-2">
                <i className="fas fa-shield-alt me-3" style={{ color: '#d4af37' }}></i>
                Admin Dashboard
              </h1>
              <p className="lead mb-0 opacity-75">Platform Management & Oversight</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="row g-4 mb-5">
        {[
          { label: 'Total Users', value: stats.totalUsers, icon: 'fa-users', color: '#3498db' },
          { label: 'Total Swaps', value: stats.totalSwaps, icon: 'fa-handshake', color: '#2ecc71' },
          { label: 'Reviews', value: stats.totalFeedback, icon: 'fa-star', color: '#f1c40f' },
          { label: 'New This Week', value: stats.newUsersThisWeek, icon: 'fa-calendar-check', color: '#9b59b6' }
        ].map((stat, idx) => (
          <div key={idx} className="col-lg-3 col-md-6">
            <div className="card h-100 border-0 shadow-sm text-center p-3">
              <div className="card-body">
                <div className="mb-3">
                  <i className={`fas ${stat.icon} fs-1`} style={{ color: stat.color }}></i>
                </div>
                <h2 className="fw-bold mb-1">{stat.value}</h2>
                <p className="text-muted mb-0">{stat.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="row g-4 mb-5">
        {[
          { title: 'User Management', text: 'Manage users and status', link: '/admin/users', icon: 'fa-users-cog', color: 'primary' },
          { title: 'Swap Oversight', text: 'Monitor exchange requests', link: '/admin/swaps', icon: 'fa-exchange-alt', color: 'success' },
          { title: 'Contact Messages', text: 'Manage user submissions', link: '/admin/contacts', icon: 'fa-envelope', color: 'info' },
          { title: 'Announcements', text: 'Manage platform updates', link: '/admin/announcements', icon: 'fa-bullhorn', color: 'warning' }
        ].map((action, idx) => (
          <div key={idx} className="col-lg-3 col-md-6">
            <div className="card h-100 border-0 shadow-sm text-center">
              <div className="card-body">
                <div className="mb-3">
                  <i className={`fas ${action.icon} fs-2 text-${action.color}`}></i>
                </div>
                <h5>{action.title}</h5>
                <p className="small text-muted mb-3">{action.text}</p>
                <Link to={action.link} className={`btn btn-outline-${action.color} btn-sm w-100`}>
                  Manage
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="mb-0 fw-bold text-primary">
                <i className="fas fa-users me-2"></i>Recent Users
              </h5>
            </div>
            <div className="card-body p-0">
              <div className="list-group list-group-flush">
                {recentUsers.map(user => (
                  <div key={user._id} className="list-group-item py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <h6 className="mb-0 fw-bold">{user.name}</h6>
                        <small className="text-muted">{user.email}</small>
                        <div className="mt-1 small text-muted">Joined: {new Date(user.createdAt).toLocaleDateString()}</div>
                      </div>
                      <span className={`badge rounded-pill bg-${user.isBanned ? 'danger' : 'success'}`}>
                        {user.isBanned ? 'Banned' : 'Active'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-header bg-white border-0 py-3">
              <h5 className="mb-0 fw-bold text-success">
                <i className="fas fa-sync-alt me-2"></i>Recent Swaps
              </h5>
            </div>
            <div className="card-body p-0">
              <div className="list-group list-group-flush">
                {recentSwaps.map(swap => (
                  <div key={swap._id} className="list-group-item py-3">
                    <div className="d-flex justify-content-between align-items-center">
                      <div>
                        <p className="mb-0 small">
                          <strong>{swap.requester?.name || 'Unknown'}</strong> &rarr; <strong>{swap.recipient?.name || 'Unknown'}</strong>
                        </p>
                        <div className="small text-muted mt-1">{new Date(swap.createdAt).toLocaleDateString()}</div>
                      </div>
                      <span className={`badge rounded-pill bg-${
                        swap.status === 'pending' ? 'warning text-dark' : 
                        swap.status === 'accepted' ? 'success' : 
                        swap.status === 'completed' ? 'primary' : 'secondary'
                      }`}>
                        {swap.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
