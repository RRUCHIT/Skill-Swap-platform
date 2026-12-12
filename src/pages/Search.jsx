import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import axios from 'axios';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    q: searchParams.get('q') || '',
    skill: searchParams.get('skill') || '',
    availability: searchParams.getAll('availability') || []
  });

  const fetchResults = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/users/search', { params: searchParams });
      if (response.data.success) {
        setUsers(response.data.users);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      console.error('Search failed', err);
      setError('Failed to fetch search results.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchResults();
  }, [searchParams]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      const newAvail = checked
        ? [...formData.availability, value]
        : formData.availability.filter(a => a !== value);
      setFormData({ ...formData, availability: newAvail });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (formData.q) params.set('q', formData.q);
    if (formData.skill) params.set('skill', formData.skill);
    formData.availability.forEach(a => params.append('availability', a));
    setSearchParams(params);
  };

  const handlePageChange = (newPage) => {
    const params = new URLSearchParams(searchParams);
    params.set('page', newPage);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFormData({ q: '', skill: '', availability: [] });
    setSearchParams({});
  };

  return (
    <div className="container py-4 mt-4">
      {/* Search Header */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card border-0 shadow-sm" style={{ background: 'linear-gradient(135deg, #f7f1e3 0%, #e8dcc6 25%, #d4c5a9 50%, #c0b283 75%, #a69769 100%)', borderRadius: '15px' }}>
            <div className="card-body text-center py-5">
              <h1 className="display-5 fw-bold mb-3" style={{ color: '#2c3e50' }}>Find Your Perfect Skill Partner</h1>
              <p className="lead mb-0" style={{ color: '#2c3e50' }}>Discover people who can teach you new skills or learn from what you offer</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Filters */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card shadow-sm border-0" style={{ borderRadius: '12px' }}>
            <div className="card-body">
              <form onSubmit={handleSubmit} className="search-form">
                <div className="row g-3">
                  <div className="col-lg-4 col-md-6">
                    <label htmlFor="q" className="form-label fw-medium">Search</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="q" 
                      name="q" 
                      value={formData.q} 
                      onChange={handleInputChange}
                      placeholder="Search by name, skills, or location"
                      style={{ borderRadius: '8px' }}
                    />
                  </div>
                  <div className="col-lg-3 col-md-6">
                    <label htmlFor="skill" className="form-label fw-medium">Specific Skill</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      id="skill" 
                      name="skill" 
                      value={formData.skill} 
                      onChange={handleInputChange}
                      placeholder="e.g., JavaScript, Guitar"
                      style={{ borderRadius: '8px' }}
                    />
                  </div>
                  <div className="col-lg-3 col-md-8">
                    <label className="form-label fw-medium">Availability</label>
                    <div className="d-flex flex-wrap gap-3">
                      {['weekdays', 'weekends', 'evenings'].map(avail => (
                        <div key={avail} className="form-check">
                          <input 
                            className="form-check-input" 
                            type="checkbox" 
                            id={avail} 
                            name="availability" 
                            value={avail} 
                            checked={formData.availability.includes(avail)}
                            onChange={handleInputChange}
                          />
                          <label className="form-check-label small text-capitalize" htmlFor={avail}>{avail}</label>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="col-lg-2 col-md-4 d-flex align-items-end">
                    <button type="submit" className="btn text-white w-100 py-2 fw-bold" style={{ background: '#8b4513', borderRadius: '8px' }}>
                      <i className="fas fa-search me-1"></i> Search
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <div className="d-flex align-items-center">
              <h3 className="mb-0 me-3" style={{ color: '#8b4513' }}>
                <i className="fas fa-users me-2"></i>
                Search Results
              </h3>
              {!loading && (
                <span className="badge rounded-pill px-3 py-2" style={{ backgroundColor: '#8b4513', fontSize: '0.9rem' }}>
                  {pagination.total || 0} {pagination.total === 1 ? 'person' : 'people'} found
                </span>
              )}
            </div>
            {(searchParams.get('q') || searchParams.get('skill') || searchParams.get('availability')) && (
              <button onClick={clearFilters} className="btn btn-outline-secondary btn-sm rounded-pill px-3">
                <i className="fas fa-times me-1"></i> Clear Filters
              </button>
            )}
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : error ? (
            <div className="alert alert-danger">{error}</div>
          ) : users.length > 0 ? (
            <>
              <div className="row g-4">
                {users.map((user) => (
                  <div key={user._id} className="col-md-6 col-lg-4">
                    <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '15px', transition: 'transform 0.2s' }}>
                      <div className="card-body text-center p-4">
                        <div className="mb-3">
                          {user.profilePhoto ? (
                            <img src={`/uploads/${user.profilePhoto}`} alt={user.name} className="rounded-circle" width="80" height="80" style={{ objectFit: 'cover', border: '3px solid #f8f9fa' }} />
                          ) : (
                            <div className="bg-secondary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '80px', height: '80px' }}>
                              <i className="fas fa-user fs-2"></i>
                            </div>
                          )}
                        </div>

                        <h5 className="fw-bold mb-1" style={{ color: '#8b4513' }}>{user.name}</h5>
                        {user.location && (
                          <p className="text-muted small mb-2">
                            <i className="fas fa-map-marker-alt me-1"></i>
                            {user.location}
                          </p>
                        )}

                        {user.rating && user.rating.count > 0 && (
                          <div className="mb-3 d-flex justify-content-center align-items-center">
                            {[1, 2, 3, 4, 5].map(i => (
                              <i key={i} className={`fas fa-star ${user.rating.average >= i ? 'text-warning' : 'text-muted'} small`}></i>
                            ))}
                            <span className="ms-2 small text-muted">({user.rating.count})</span>
                          </div>
                        )}

                        <div className="mb-3">
                          <h6 className="small fw-bold text-success mb-2">Can Teach:</h6>
                          <div className="d-flex flex-wrap justify-content-center gap-1">
                            {user.skillsOffered && user.skillsOffered.length > 0 ? (
                              user.skillsOffered.slice(0, 3).map((skill, index) => (
                                <span key={index} className="badge bg-success-subtle text-success" style={{ backgroundColor: 'rgba(25, 135, 84, 0.1)' }}>{skill}</span>
                              ))
                            ) : (
                              <span className="text-muted small italic">No skills listed</span>
                            )}
                            {user.skillsOffered && user.skillsOffered.length > 3 && (
                              <span className="badge bg-secondary">+{user.skillsOffered.length - 3}</span>
                            )}
                          </div>
                        </div>

                        <div className="mb-4">
                          <h6 className="small fw-bold text-info mb-2">Wants to Learn:</h6>
                          <div className="d-flex flex-wrap justify-content-center gap-1">
                            {user.skillsWanted && user.skillsWanted.length > 0 ? (
                              user.skillsWanted.slice(0, 3).map((skill, index) => (
                                <span key={index} className="badge bg-info-subtle text-info" style={{ backgroundColor: 'rgba(13, 202, 240, 0.1)' }}>{skill}</span>
                              ))
                            ) : (
                              <span className="text-muted small italic">No skills listed</span>
                            )}
                            {user.skillsWanted && user.skillsWanted.length > 3 && (
                              <span className="badge bg-secondary">+{user.skillsWanted.length - 3}</span>
                            )}
                          </div>
                        </div>

                        <div className="d-flex gap-2 justify-content-center">
                          <Link to={`/profile/${user._id}`} className="btn btn-outline-primary btn-sm rounded-pill px-3">
                            <i className="fas fa-eye me-1"></i> View Profile
                          </Link>
                          <Link to={`/swaps/request/${user._id}`} className="btn btn-primary btn-sm rounded-pill px-3" style={{ background: '#8b4513', borderColor: '#8b4513' }}>
                            <i className="fas fa-handshake me-1"></i> Request Swap
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {pagination.total > 1 && (
                <nav className="mt-5">
                  <ul className="pagination justify-content-center">
                    {pagination.hasPrev && (
                      <li className="page-item">
                        <button className="page-link" onClick={() => handlePageChange(pagination.current - 1)}>
                          <i className="fas fa-chevron-left"></i>
                        </button>
                      </li>
                    )}
                    {[...Array(pagination.total)].map((_, i) => {
                      const pageNum = i + 1;
                      if (pageNum >= pagination.current - 2 && pageNum <= pagination.current + 2) {
                        return (
                          <li key={pageNum} className={`page-item ${pageNum === pagination.current ? 'active' : ''}`}>
                            <button className="page-link" onClick={() => handlePageChange(pageNum)}>{pageNum}</button>
                          </li>
                        );
                      }
                      return null;
                    })}
                    {pagination.hasNext && (
                      <li className="page-item">
                        <button className="page-link" onClick={() => handlePageChange(pagination.current + 1)}>
                          <i className="fas fa-chevron-right"></i>
                        </button>
                      </li>
                    )}
                  </ul>
                </nav>
              )}
            </>
          ) : (
            <div className="text-center py-5">
              <div className="mb-4">
                <i className="fas fa-search fs-1 text-muted"></i>
              </div>
              <h4 className="text-muted mb-3">No users found</h4>
              <p className="text-muted mb-4">Try adjusting your search criteria or browse all users</p>
              <button onClick={clearFilters} className="btn text-white" style={{ background: '#8b4513', borderRadius: '8px' }}>
                <i className="fas fa-users me-2"></i> Browse All Users
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Search;
