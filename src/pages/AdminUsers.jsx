import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

const AdminUsers = () => {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const search = searchParams.get('search') || '';
  const status = searchParams.get('status') || 'all';
  const role = searchParams.get('role') || 'all';
  const page = searchParams.get('page') || '1';

  useEffect(() => {
    fetchUsers();
  }, [search, status, role, page]);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/admin/users', {
        params: { search, status, role, page },
        withCredentials: true
      });
      if (response.data.success) {
        setUsers(response.data.users);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setError('Failed to fetch users.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleBan = async (userId) => {
    try {
      const response = await axios.post(`/api/admin/users/${userId}/toggle-ban`, {}, { withCredentials: true });
      if (response.data.success) {
        fetchUsers();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update user status');
    }
  };

  const updateFilters = (newFilters) => {
    const params = new URLSearchParams(searchParams);
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key]) params.set(key, newFilters[key]);
      else params.delete(key);
    });
    params.set('page', '1');
    setSearchParams(params);
  };

  return (
    <div className="container py-4 mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold">
          <i className="fas fa-users-cog me-2 text-primary"></i>
          User Management
        </h2>
      </div>

      {/* Filters */}
      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <form className="row g-3" onSubmit={(e) => e.preventDefault()}>
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Search by name or email..."
                value={search}
                onChange={(e) => updateFilters({ search: e.target.value })}
              />
            </div>
            <div className="col-md-3">
              <select 
                className="form-select" 
                value={status}
                onChange={(e) => updateFilters({ status: e.target.value })}
              >
                <option value="all">All Statuses</option>
                <option value="active">Active Only</option>
                <option value="banned">Banned Only</option>
              </select>
            </div>
            <div className="col-md-3">
              <select 
                className="form-select" 
                value={role}
                onChange={(e) => updateFilters({ role: e.target.value })}
              >
                <option value="all">All Roles</option>
                <option value="user">Users</option>
                <option value="admin">Admins</option>
              </select>
            </div>
            <div className="col-md-2">
              <button className="btn btn-primary w-100" onClick={fetchUsers}>
                Filter
              </button>
            </div>
          </form>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Users Table */}
      <div className="card border-0 shadow-sm overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light">
              <tr>
                <th className="px-4 py-3">User</th>
                <th className="py-3">Role</th>
                <th className="py-3">Joined</th>
                <th className="py-3">Status</th>
                <th className="py-3 text-end px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-5">
                    <div className="spinner-border text-primary"></div>
                  </td>
                </tr>
              ) : users.length > 0 ? (
                users.map(user => (
                  <tr key={user._id}>
                    <td className="px-4">
                      <div className="fw-bold">{user.name}</div>
                      <div className="small text-muted">{user.email}</div>
                    </td>
                    <td>
                      <span className={`badge rounded-pill bg-${user.role === 'admin' ? 'dark' : 'secondary'}`}>
                        {user.role}
                      </span>
                    </td>
                    <td>{new Date(user.createdAt).toLocaleDateString()}</td>
                    <td>
                      <span className={`badge rounded-pill bg-${user.isBanned ? 'danger' : 'success'}`}>
                        {user.isBanned ? 'Banned' : 'Active'}
                      </span>
                    </td>
                    <td className="text-end px-4">
                      {user.role !== 'admin' && (
                        <button 
                          className={`btn btn-sm btn-${user.isBanned ? 'success' : 'danger'}`}
                          onClick={() => handleToggleBan(user._id)}
                        >
                          {user.isBanned ? 'Unban' : 'Ban'}
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {pagination.total > 1 && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${pagination.current === 1 ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => updateFilters({ page: (pagination.current - 1).toString() })}
              >
                Previous
              </button>
            </li>
            {[...Array(pagination.total)].map((_, idx) => (
              <li key={idx} className={`page-item ${pagination.current === idx + 1 ? 'active' : ''}`}>
                <button 
                  className="page-link" 
                  onClick={() => updateFilters({ page: (idx + 1).toString() })}
                >
                  {idx + 1}
                </button>
              </li>
            ))}
            <li className={`page-item ${pagination.current === pagination.total ? 'disabled' : ''}`}>
              <button 
                className="page-link" 
                onClick={() => updateFilters({ page: (pagination.current + 1).toString() })}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default AdminUsers;
