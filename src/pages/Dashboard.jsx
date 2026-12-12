import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await axios.get('/api/users/dashboard');
        if (response.data.success) {
          setData(response.data);
        }
      } catch (err) {
        console.error('Failed to fetch dashboard data', err);
        setError('Failed to load dashboard data. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  const { user, swapStats, incomingRequests, outgoingRequests, announcements } = data;

  return (
    <div className="container py-4">
      {/* Welcome Section */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="card text-white border-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)', borderRadius: '20px' }}>
            <div className="card-body p-4 p-md-5">
              <div className="row align-items-center">
                <div className="col-md-8">
                  <h1 className="display-6 fw-bold mb-2">Welcome back, {user.name}!</h1>
                  <p className="lead mb-0 opacity-90">Ready to continue your skill-sharing journey?</p>
                </div>
                <div className="col-md-4 text-md-end mt-4 mt-md-0">
                  {user.skillsOffered && user.skillsOffered.length > 0 ? (
                    <div className="d-flex flex-wrap justify-content-md-end gap-2">
                      <Link to="/search" className="btn btn-light btn-lg fw-bold px-4" style={{ color: '#8b4513', borderRadius: '12px' }}>
                        <i className="fas fa-search me-2"></i>
                        Find Skills
                      </Link>
                      <Link to="/profile" className="btn btn-outline-light btn-lg fw-bold px-4" style={{ borderRadius: '12px' }}>
                        <i className="fas fa-user me-2"></i>
                        Profile
                      </Link>
                    </div>
                  ) : (
                    <div className="d-flex flex-wrap justify-content-md-end gap-2">
                      <Link to="/profile/edit" className="btn btn-warning btn-lg fw-bold px-4" style={{ borderRadius: '12px' }}>
                        <i className="fas fa-plus me-2"></i>
                        Add Skills
                      </Link>
                      <Link to="/profile" className="btn btn-outline-light btn-lg fw-bold px-4" style={{ borderRadius: '12px' }}>
                        <i className="fas fa-user me-2"></i>
                        Complete
                      </Link>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Announcements */}
      {announcements && announcements.length > 0 && (
        <div className="row mb-4">
          <div className="col-12">
            {announcements.map((announcement, index) => (
              <div key={index} className={`alert alert-${announcement.type === 'important' ? 'danger' : announcement.type} alert-dismissible fade show`} role="alert">
                <h5 className="alert-heading fw-bold">{announcement.title}</h5>
                <p className="mb-0">{announcement.content}</p>
                <button type="button" className="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Stats Overview */}
      <div className="row g-4 mb-5">
        {[
          { icon: 'fa-clock', color: '#daa520', value: swapStats.pending, label: 'Pending Requests' },
          { icon: 'fa-handshake', color: '#a69769', value: swapStats.accepted, label: 'Active Swaps' },
          { icon: 'fa-check-circle', color: '#6b8e23', value: swapStats.completed, label: 'Completed Swaps' },
          { icon: 'fa-chart-bar', color: '#8b4513', value: swapStats.total, label: 'Total Interactions' }
        ].map((stat, index) => (
          <div key={index} className="col-sm-6 col-lg-3">
            <div className="card border-0 shadow-sm h-100" style={{ borderRadius: '20px', transition: 'transform 0.3s ease' }}>
              <div className="card-body p-4 d-flex align-items-center">
                <div className="rounded-circle d-flex align-items-center justify-content-center me-3 shadow-sm" style={{ width: '60px', height: '60px', backgroundColor: `${stat.color}15`, color: stat.color }}>
                  <i className={`fas ${stat.icon} fs-3`}></i>
                </div>
                <div>
                  <h2 className="h3 fw-bold mb-0" style={{ color: '#2c3e50' }}>{stat.value}</h2>
                  <p className="text-muted mb-0 fw-medium small text-uppercase" style={{ letterSpacing: '0.5px' }}>{stat.label}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skills Management Section */}
      <div className="row mb-5 justify-content-center">
        <div className="col-lg-10 col-xl-9">
          <div className="card shadow-lg border-0" style={{ borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(139, 69, 19, 0.1) !important' }}>
            <div className="card-header text-white text-center py-4" style={{ background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)', borderBottom: 'none' }}>
              <h3 className="mb-0 fw-bold">
                <i className="fas fa-graduation-cap me-3"></i>
                Complete Your Profile
              </h3>
            </div>
            <div className="card-body p-4 p-md-5" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #fdfbf7 100%)' }}>
              {(!user.skillsOffered || user.skillsOffered.length === 0 || !user.skillsWanted || user.skillsWanted.length === 0) && (
                <div className="text-center mb-5">
                  <div className="mb-4 d-inline-block p-4 rounded-circle bg-warning bg-opacity-10">
                    <i className="fas fa-lightbulb text-warning" style={{ fontSize: '3.5rem' }}></i>
                  </div>
                  <h4 className="fw-bold mb-3">Almost there!</h4>
                  <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>Add your skills to start connecting with other learners and teachers in the community.</p>
                </div>
              )}

              <div className="row g-4">
                {/* Skills I Can Teach */}
                <div className="col-md-6">
                  <div className="p-4 rounded-4 h-100" style={{ backgroundColor: 'rgba(25, 135, 84, 0.05)', border: '1px solid rgba(25, 135, 84, 0.1)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 className="fw-bold text-success mb-0">
                        <i className="fas fa-chalkboard-teacher me-2"></i>
                        I Can Teach
                      </h5>
                      <span className="badge rounded-pill bg-success px-3 py-2">{user.skillsOffered ? user.skillsOffered.length : 0}</span>
                    </div>
                    {user.skillsOffered && user.skillsOffered.length > 0 ? (
                      <div className="d-flex flex-wrap gap-2">
                        {user.skillsOffered.slice(0, 10).map((skill, index) => (
                          <span key={index} className="badge bg-white text-success border border-success-subtle p-2 px-3 rounded-3 shadow-sm">{skill}</span>
                        ))}
                        {user.skillsOffered.length > 10 && (
                          <span className="badge bg-secondary rounded-3 p-2 px-3">+{user.skillsOffered.length - 10} more</span>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-4 px-3 bg-white rounded-3 border border-dashed">
                        <i className="fas fa-plus-circle text-muted mb-2 fs-3"></i>
                        <p className="text-muted small mb-0">No skills added yet</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Skills I Want to Learn */}
                <div className="col-md-6">
                  <div className="p-4 rounded-4 h-100" style={{ backgroundColor: 'rgba(13, 202, 240, 0.05)', border: '1px solid rgba(13, 202, 240, 0.1)' }}>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <h5 className="fw-bold text-info mb-0">
                        <i className="fas fa-book-reader me-2"></i>
                        I Want to Learn
                      </h5>
                      <span className="badge rounded-pill bg-info px-3 py-2">{user.skillsWanted ? user.skillsWanted.length : 0}</span>
                    </div>
                    {user.skillsWanted && user.skillsWanted.length > 0 ? (
                      <div className="d-flex flex-wrap gap-2">
                        {user.skillsWanted.slice(0, 10).map((skill, index) => (
                          <span key={index} className="badge bg-white text-info border border-info-subtle p-2 px-3 rounded-3 shadow-sm">{skill}</span>
                        ))}
                        {user.skillsWanted.length > 10 && (
                          <span className="badge bg-secondary rounded-3 p-2 px-3">+{user.skillsWanted.length - 10} more</span>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-4 px-3 bg-white rounded-3 border border-dashed">
                        <i className="fas fa-plus-circle text-muted mb-2 fs-3"></i>
                        <p className="text-muted small mb-0">No skills added yet</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="row g-4">
        {/* Incoming Requests */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            <div className="card-header text-white d-flex align-items-center" style={{ background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)' }}>
              <i className="fas fa-inbox me-2"></i>
              <h5 className="mb-0">Incoming Requests</h5>
            </div>
            <div className="card-body" style={{ background: 'linear-gradient(135deg, #fdfbf7 0%, #f7f1e3 100%)' }}>
              {incomingRequests && incomingRequests.length > 0 ? (
                <>
                  <div className="request-list">
                    {incomingRequests.map((request) => (
                      <div key={request._id} className="request-item p-3 mb-3 border rounded shadow-sm" style={{ background: 'white', transition: 'transform 0.2s' }}>
                        <div className="d-flex align-items-center mb-2">
                          {request.requester.profilePhoto ? (
                            <img src={`/uploads/${request.requester.profilePhoto}`} alt={request.requester.name} className="rounded-circle me-3" style={{ width: '45px', height: '45px', objectFit: 'cover' }} />
                          ) : (
                            <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center me-3" style={{ width: '45px', height: '45px' }}>
                              <i className="fas fa-user text-white"></i>
                            </div>
                          )}
                          <div className="flex-grow-1">
                            <h6 className="mb-0 fw-bold">{request.requester.name}</h6>
                            <small className="text-muted">
                              <i className="fas fa-calendar me-1"></i>
                              {new Date(request.createdAt).toLocaleDateString()}
                            </small>
                          </div>
                        </div>
                        <p className="mb-3 small text-muted">
                          <strong>Offers:</strong> {request.skillsOffered.join(', ')}
                        </p>
                        <div className="text-end">
                          <Link to={`/swaps/${request._id}`} className="btn btn-sm text-white" style={{ background: '#8b4513', borderRadius: '6px' }}>
                            View Details
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                  {incomingRequests.length > 3 && (
                    <div className="text-center mt-3">
                      <Link to="/swaps?type=incoming&status=pending" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
                        View All Incoming
                      </Link>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-5">
                  <i className="fas fa-inbox text-muted" style={{ fontSize: '3rem', marginBottom: '1rem' }}></i>
                  <h6 className="text-muted">No incoming requests</h6>
                  <p className="text-muted small">When someone wants to swap skills with you, their requests will appear here.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Outgoing Requests */}
        <div className="col-md-6">
          <div className="card shadow-sm border-0 h-100" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            <div className="card-header text-white d-flex align-items-center" style={{ background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)' }}>
              <i className="fas fa-paper-plane me-2"></i>
              <h5 className="mb-0">Outgoing Requests</h5>
            </div>
            <div className="card-body" style={{ background: 'linear-gradient(135deg, #fdfbf7 0%, #f7f1e3 100%)' }}>
              {outgoingRequests && outgoingRequests.length > 0 ? (
                <>
                  <div className="request-list">
                    {outgoingRequests.map((request) => (
                      <div key={request._id} className="request-item p-3 mb-3 border rounded shadow-sm" style={{ background: 'white', transition: 'transform 0.2s' }}>
                        <div className="d-flex align-items-center mb-2">
                          {request.recipient.profilePhoto ? (
                            <img src={`/uploads/${request.recipient.profilePhoto}`} alt={request.recipient.name} className="rounded-circle me-3" style={{ width: '45px', height: '45px', objectFit: 'cover' }} />
                          ) : (
                            <div className="rounded-circle bg-secondary d-flex align-items-center justify-content-center me-3" style={{ width: '45px', height: '45px' }}>
                              <i className="fas fa-user text-white"></i>
                            </div>
                          )}
                          <div className="flex-grow-1">
                            <h6 className="mb-0 fw-bold">{request.recipient.name}</h6>
                            <small className="text-muted">
                              <i className="fas fa-calendar me-1"></i>
                              {new Date(request.createdAt).toLocaleDateString()}
                            </small>
                          </div>
                        </div>
                        <p className="mb-3 small text-muted">
                          <strong>Wants:</strong> {request.skillsWanted.join(', ')}
                        </p>
                        <div className="text-end">
                          <Link to={`/swaps/${request._id}`} className="btn btn-sm text-white" style={{ background: '#8b4513', borderRadius: '6px' }}>
                            View Details
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                  {outgoingRequests.length > 3 && (
                    <div className="text-center mt-3">
                      <Link to="/swaps?type=outgoing&status=pending" className="btn btn-outline-secondary btn-sm rounded-pill px-3">
                        View All Outgoing
                      </Link>
                    </div>
                  )}
                </>
              ) : (
                <div className="text-center py-5">
                  <i className="fas fa-paper-plane text-muted" style={{ fontSize: '3rem', marginBottom: '1rem' }}></i>
                  <h6 className="text-muted">No outgoing requests</h6>
                  <p className="text-muted small">Start exploring and send skill swap requests to other users!</p>
                  <Link to="/search" className="btn btn-sm px-3" style={{ background: '#d4a574', color: '#8b4513', border: '1px solid #8b4513', fontWeight: '500', borderRadius: '6px' }}>
                    <i className="fas fa-search me-1"></i>
                    Find Skills
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
