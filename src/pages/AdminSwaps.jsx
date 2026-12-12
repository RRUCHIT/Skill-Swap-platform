import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

const AdminSwaps = () => {
  const [swaps, setSwaps] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get('status') || 'all';
  const page = searchParams.get('page') || '1';

  useEffect(() => {
    fetchSwaps();
  }, [status, page]);

  const fetchSwaps = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/admin/swaps', {
        params: { status, page },
        withCredentials: true
      });
      if (response.data.success) {
        setSwaps(response.data.swaps);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setError('Failed to fetch swaps.');
      console.error(err);
    } finally {
      setLoading(false);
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
      <h2 className="fw-bold mb-4 text-success">
        <i className="fas fa-exchange-alt me-2"></i>
        Swap Oversight
      </h2>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row align-items-center">
            <div className="col-md-4">
              <label className="small text-muted mb-1">Filter by Status</label>
              <select 
                className="form-select" 
                value={status}
                onChange={(e) => updateFilters({ status: e.target.value })}
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card border-0 shadow-sm overflow-hidden">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="bg-light text-muted small text-uppercase">
              <tr>
                <th className="px-4 py-3">Requester</th>
                <th className="py-3">Recipient</th>
                <th className="py-3">Skills</th>
                <th className="py-3">Status</th>
                <th className="py-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="5" className="text-center py-5">
                    <div className="spinner-border text-success"></div>
                  </td>
                </tr>
              ) : swaps.length > 0 ? (
                swaps.map(swap => (
                  <tr key={swap._id}>
                    <td className="px-4">
                      <div className="fw-bold">{swap.requester?.name || 'Deleted User'}</div>
                      <div className="small text-muted">{swap.requester?.email}</div>
                    </td>
                    <td>
                      <div className="fw-bold">{swap.recipient?.name || 'Deleted User'}</div>
                      <div className="small text-muted">{swap.recipient?.email}</div>
                    </td>
                    <td>
                      <div className="small">
                        <span className="text-primary">{swap.skillOffered}</span>
                        <span className="text-muted mx-1">&harr;</span>
                        <span className="text-success">{swap.skillRequested}</span>
                      </div>
                    </td>
                    <td>
                      <span className={`badge rounded-pill bg-${
                        swap.status === 'pending' ? 'warning text-dark' : 
                        swap.status === 'accepted' ? 'success' : 
                        swap.status === 'completed' ? 'primary' : 'secondary'
                      }`}>
                        {swap.status.toUpperCase()}
                      </span>
                    </td>
                    <td>{new Date(swap.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center py-5 text-muted">No swaps found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {pagination.total > 1 && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${pagination.current === 1 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => updateFilters({ page: (pagination.current - 1).toString() })}>Previous</button>
            </li>
            {[...Array(pagination.total)].map((_, idx) => (
              <li key={idx} className={`page-item ${pagination.current === idx + 1 ? 'active' : ''}`}>
                <button className="page-link" onClick={() => updateFilters({ page: (idx + 1).toString() })}>{idx + 1}</button>
              </li>
            ))}
            <li className={`page-item ${pagination.current === pagination.total ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => updateFilters({ page: (pagination.current + 1).toString() })}>Next</button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default AdminSwaps;
