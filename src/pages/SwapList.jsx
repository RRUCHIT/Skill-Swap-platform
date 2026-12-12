import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import axios from 'axios';

const SwapList = ({ currentUser }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [swaps, setSwaps] = useState([]);
  const [pagination, setPagination] = useState({ current: 1, total: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const status = searchParams.get('status') || 'all';
  const type = searchParams.get('type') || 'all';
  const page = searchParams.get('page') || '1';

  const fetchSwaps = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/swaps', {
        params: { status, type, page }
      });
      if (response.data.success) {
        setSwaps(response.data.swaps);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      console.error('Failed to fetch swaps', err);
      setError('Failed to load skill swaps.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSwaps();
  }, [status, type, page]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setSearchParams(prev => {
      const next = new URLSearchParams(prev);
      next.set(name, value);
      next.set('page', '1');
      return next;
    });
  };

  const handleAction = async (swapId, action, reason = '') => {
    try {
      const response = await axios.post(`/api/swaps/${swapId}/${action}`, { reason });
      if (response.data.success) {
        fetchSwaps(); // Refresh list
      }
    } catch (err) {
      alert('Action failed: ' + (err.response?.data?.message || 'Unknown error'));
    }
  };

  return (
    <div className="container py-4 mt-4">
      {/* Page Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card text-white border-0" style={{ background: 'linear-gradient(135deg, #f7f1e3 0%, #e8dcc6 25%, #d4c5a9 50%, #c0b283 75%, #a69769 100%)', color: '#2c3e50' }}>
            <div className="card-body text-center py-4">
              <h1 className="h2 fw-bold mb-2" style={{ color: '#2c3e50' }}>
                <i className="fas fa-handshake me-2"></i>
                My Skill Swaps
              </h1>
              <p className="mb-0" style={{ color: '#2c3e50', opacity: 0.8 }}>Manage your skill exchange requests and connections</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <div className="row g-3 align-items-end">
                <div className="col-md-3">
                  <label htmlFor="status" className="form-label small fw-bold">Status</label>
                  <select className="form-select" id="status" name="status" value={status} onChange={handleFilterChange}>
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="accepted">Accepted</option>
                    <option value="completed">Completed</option>
                    <option value="rejected">Rejected</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <label htmlFor="type" className="form-label small fw-bold">Type</label>
                  <select className="form-select" id="type" name="type" value={type} onChange={handleFilterChange}>
                    <option value="all">All Types</option>
                    <option value="incoming">Incoming</option>
                    <option value="outgoing">Outgoing</option>
                  </select>
                </div>
                <div className="col-md-3">
                  <button className="btn btn-primary w-100" onClick={fetchSwaps}>
                    <i className="fas fa-sync-alt me-1"></i> Refresh
                  </button>
                </div>
                <div className="col-md-3">
                  <Link to="/swaps" className="btn btn-outline-secondary w-100">
                    <i className="fas fa-times me-1"></i> Clear Filters
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Swaps List */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : error ? (
        <div className="alert alert-danger text-center">{error}</div>
      ) : swaps.length > 0 ? (
        <div className="row g-4">
          {swaps.map((swap) => {
            const isRequester = currentUser && swap.requester._id === currentUser.id;
            const partner = isRequester ? swap.recipient : swap.requester;
            
            return (
              <div key={swap._id} className="col-md-6 col-lg-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-header d-flex justify-content-between align-items-center bg-white border-bottom-0 pt-3 px-3">
                    <span className={`badge bg-${
                      swap.status === 'pending' ? 'warning' :
                      swap.status === 'accepted' ? 'info' :
                      swap.status === 'completed' ? 'success' :
                      swap.status === 'rejected' ? 'danger' :
                      'secondary'
                    } text-capitalize`}>
                      {swap.status}
                    </span>
                    <small className="text-muted">
                      {new Date(swap.createdAt).toLocaleDateString()}
                    </small>
                  </div>
                  <div className="card-body">
                    <div className="d-flex align-items-center mb-3">
                      {partner.profilePhoto ? (
                        <img src={`/uploads/${partner.profilePhoto}`} alt={partner.name} className="rounded-circle me-3" width="50" height="50" style={{ objectFit: 'cover' }} />
                      ) : (
                        <div className="bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: '50px', height: '50px' }}>
                          <i className="fas fa-user"></i>
                        </div>
                      )}
                      <div>
                        <h6 className="fw-bold mb-1">{partner.name}</h6>
                        <small className="text-muted">
                          {isRequester ? 'Outgoing to' : 'Incoming from'}
                        </small>
                      </div>
                    </div>

                    <div className="mb-3">
                      <h6 className="small fw-bold text-success mb-2">Skills Offered:</h6>
                      <div className="d-flex flex-wrap gap-1 mb-2">
                        {swap.skillsOffered.map((skill, i) => (
                          <span key={i} className="badge bg-success-subtle text-success">{skill}</span>
                        ))}
                      </div>
                      
                      <h6 className="small fw-bold text-info mb-2">Skills Wanted:</h6>
                      <div className="d-flex flex-wrap gap-1">
                        {swap.skillsWanted.map((skill, i) => (
                          <span key={i} className="badge bg-info-subtle text-info">{skill}</span>
                        ))}
                      </div>
                    </div>

                    {swap.message && (
                      <div className="mb-3">
                        <small className="text-muted fst-italic">
                          "{swap.message.length > 100 ? swap.message.substring(0, 100) + '...' : swap.message}"
                        </small>
                      </div>
                    )}
                  </div>
                  <div className="card-footer bg-white border-top-0 pb-3 px-3">
                    <div className="d-flex gap-2">
                      <Link to={`/swaps/${swap._id}`} className="btn btn-outline-primary btn-sm flex-fill">
                        <i className="fas fa-eye me-1"></i> Details
                      </Link>
                      {swap.status === 'pending' && !isRequester && (
                        <div className="btn-group" role="group">
                          <button 
                            className="btn btn-success btn-sm"
                            onClick={() => handleAction(swap._id, 'accept')}
                            title="Accept Request"
                          >
                            <i className="fas fa-check"></i>
                          </button>
                          <button 
                            className="btn btn-danger btn-sm"
                            onClick={() => {
                              const reason = prompt('Reason for rejection (optional):');
                              if (reason !== null) handleAction(swap._id, 'reject', reason);
                            }}
                            title="Reject Request"
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      )}
                      {swap.status === 'pending' && isRequester && (
                        <button 
                          className="btn btn-outline-danger btn-sm"
                          onClick={() => handleAction(swap._id, 'cancel')}
                        >
                          Cancel
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-5 card shadow-sm border-0">
          <div className="card-body">
            <div className="mb-4">
              <i className="fas fa-handshake fs-1 text-muted opacity-50"></i>
            </div>
            <h4 className="text-muted mb-3">No skill swaps found</h4>
            <p className="text-muted mb-4">
              {status !== 'all' || type !== 'all' ? 'Try adjusting your filters or ' : ''}
              Start by finding people to swap skills with!
            </p>
            <div className="d-flex gap-2 justify-content-center">
              <Link to="/search" className="btn btn-primary">
                <i className="fas fa-search me-2"></i>Find Skills
              </Link>
              {(status !== 'all' || type !== 'all') && (
                <Link to="/swaps" className="btn btn-outline-secondary">
                  <i className="fas fa-times me-2"></i>Clear Filters
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Pagination */}
      {pagination.total > 1 && (
        <nav className="mt-5">
          <ul className="pagination justify-content-center">
            {pagination.hasPrev && (
              <li className="page-item">
                <button 
                  className="page-link" 
                  onClick={() => setSearchParams(prev => {
                    const next = new URLSearchParams(prev);
                    next.set('page', (pagination.current - 1).toString());
                    return next;
                  })}
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
              </li>
            )}
            
            {[...Array(pagination.total)].map((_, i) => {
              const pageNum = i + 1;
              // Simple pagination: show current, first, last, and neighbors
              if (
                pageNum === 1 || 
                pageNum === pagination.total || 
                (pageNum >= pagination.current - 1 && pageNum <= pagination.current + 1)
              ) {
                return (
                  <li key={pageNum} className={`page-item ${pageNum === pagination.current ? 'active' : ''}`}>
                    <button 
                      className="page-link" 
                      onClick={() => setSearchParams(prev => {
                        const next = new URLSearchParams(prev);
                        next.set('page', pageNum.toString());
                        return next;
                      })}
                    >
                      {pageNum}
                    </button>
                  </li>
                );
              }
              return null;
            })}
            
            {pagination.hasNext && (
              <li className="page-item">
                <button 
                  className="page-link" 
                  onClick={() => setSearchParams(prev => {
                    const next = new URLSearchParams(prev);
                    next.set('page', (pagination.current + 1).toString());
                    return next;
                  })}
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              </li>
            )}
          </ul>
        </nav>
      )}
    </div>
  );
};

export default SwapList;
