import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const SwapDetails = ({ currentUser }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [swap, setSwap] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [canLeaveFeedback, setCanLeaveFeedback] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [actionLoading, setActionLoading] = useState(false);
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackComment, setFeedbackComment] = useState('');
  const [feedbackSubmitting, setFeedbackSubmitting] = useState(false);

  useEffect(() => {
    const fetchSwap = async () => {
      setLoading(true);
      try {
        const response = await axios.get(`/api/swaps/${id}`);
        if (response.data.success) {
          setSwap(response.data.swap);
          setFeedback(response.data.feedback || []);
          setCanLeaveFeedback(response.data.canLeaveFeedback);
        }
      } catch (err) {
        console.error('Failed to fetch swap details', err);
        setError('Swap request not found or access denied.');
      } finally {
        setLoading(false);
      }
    };
    fetchSwap();
  }, [id]);

  const submitFeedback = async (e) => {
    e.preventDefault();
    setFeedbackSubmitting(true);
    try {
      const response = await axios.post(`/api/swaps/${id}/feedback`, {
        rating: feedbackRating,
        comment: feedbackComment
      });
      if (response.data.success) {
        // Refresh swap details to show new feedback
        const refreshResponse = await axios.get(`/api/swaps/${id}`);
        if (refreshResponse.data.success) {
          setSwap(refreshResponse.data.swap);
          setFeedback(refreshResponse.data.feedback || []);
          setCanLeaveFeedback(refreshResponse.data.canLeaveFeedback);
        }
        alert('Feedback submitted successfully!');
      }
    } catch (err) {
      console.error('Feedback submission failed', err);
      alert(err.response?.data?.message || 'Failed to submit feedback');
    } finally {
      setFeedbackSubmitting(false);
    }
  };

  const handleAction = async (action, reason = '') => {
    setActionLoading(true);
    try {
      const response = await axios.post(`/api/swaps/${id}/${action}`, { reason });
      if (response.data.success) {
        setSwap(response.data.swap);
        alert(`Request ${action}ed successfully!`);
      }
    } catch (err) {
      console.error(`Action ${action} failed`, err);
      alert(err.response?.data?.message || `Action failed`);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !swap) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger mb-4">{error || 'Swap request not found'}</div>
        <Link to="/swaps" className="btn btn-primary">Back to My Swaps</Link>
      </div>
    );
  }

  const isRequester = currentUser && swap.requester._id === currentUser.id;
  const partner = isRequester ? swap.recipient : swap.requester;
  const statusColors = {
    pending: 'warning',
    accepted: 'info',
    completed: 'success',
    rejected: 'danger',
    cancelled: 'secondary'
  };

  return (
    <div className="container py-5 mt-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Back Link */}
          <div className="mb-4">
            <Link to="/swaps" className="text-decoration-none text-muted">
              <i className="fas fa-arrow-left me-2"></i>Back to My Swaps
            </Link>
          </div>

          <div className="card shadow-lg border-0" style={{ borderRadius: '20px', overflow: 'hidden' }}>
            <div className={`card-header text-white py-4 d-flex justify-content-between align-items-center bg-${statusColors[swap.status] || 'primary'}`} style={{ borderBottom: 'none' }}>
              <h3 className="mb-0 fw-bold">
                <i className="fas fa-handshake me-3"></i>
                Swap Details
              </h3>
              <span className="badge bg-white text-dark text-capitalize px-3 py-2 rounded-pill shadow-sm">
                {swap.status}
              </span>
            </div>
            
            <div className="card-body p-4 p-md-5" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #fdfbf7 100%)' }}>
              
              {/* Partner Info */}
              <div className="text-center mb-5">
                <div className="mb-3">
                  {partner.profilePhoto ? (
                    <img src={partner.profilePhoto.startsWith('/uploads/') ? partner.profilePhoto : `/uploads/${partner.profilePhoto}`} alt={partner.name} className="rounded-circle shadow" width="100" height="100" style={{ objectFit: 'cover', border: '4px solid white' }} />
                  ) : (
                    <div className="bg-secondary text-white rounded-circle d-inline-flex align-items-center justify-content-center shadow" style={{ width: '100px', height: '100px', border: '4px solid white' }}>
                      <i className="fas fa-user fs-1"></i>
                    </div>
                  )}
                </div>
                <h4 className="fw-bold mb-1">{partner.name}</h4>
                <p className="text-muted small">
                  {isRequester ? 'You requested a swap with ' : 'Requested a swap with you'}
                </p>
                <Link to={`/profile/${partner._id}`} className="btn btn-outline-primary btn-sm rounded-pill px-3 mt-2">
                  View Profile
                </Link>
              </div>

              <hr className="my-5" style={{ opacity: 0.1 }} />

              {/* Centralized Exchange Box */}
              <div className="mb-5 p-4 p-md-5 rounded-4 shadow-sm" style={{ background: 'rgba(139, 69, 19, 0.03)', border: '1px solid rgba(139, 69, 19, 0.1)' }}>
                <div className="row align-items-center g-4">
                  <div className="col-md-5">
                    <div className="p-4 rounded-4 text-center h-100" style={{ background: 'rgba(25, 135, 84, 0.08)', border: '1px solid rgba(25, 135, 84, 0.15)' }}>
                      <h6 className="text-uppercase fw-bold text-success mb-3 small tracking-wider d-flex align-items-center justify-content-center">
                        <i className="fas fa-chalkboard-teacher me-2 fs-5"></i>
                        Skill Offered
                      </h6>
                      <div className="d-flex flex-wrap justify-content-center gap-2">
                        {(swap.skillsOffered || []).map((skill, i) => (
                          <span key={i} className="badge bg-white text-success border border-success-subtle p-3 px-4 fs-6 rounded-pill shadow-sm">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="col-md-2 text-center">
                    <div className="d-none d-md-block">
                      <div className="bg-white rounded-circle shadow-sm d-inline-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                        <i className="fas fa-exchange-alt fs-4" style={{ color: '#d4af37' }}></i>
                      </div>
                    </div>
                    <div className="d-md-none">
                      <div className="bg-white rounded-circle shadow-sm d-inline-flex align-items-center justify-content-center my-2" style={{ width: '40px', height: '40px' }}>
                        <i className="fas fa-exchange-alt fa-rotate-90 fs-5" style={{ color: '#d4af37' }}></i>
                      </div>
                    </div>
                  </div>

                  <div className="col-md-5">
                    <div className="p-4 rounded-4 text-center h-100" style={{ background: 'rgba(13, 202, 240, 0.08)', border: '1px solid rgba(13, 202, 240, 0.15)' }}>
                      <h6 className="text-uppercase fw-bold text-info mb-3 small tracking-wider d-flex align-items-center justify-content-center">
                        <i className="fas fa-graduation-cap me-2 fs-5"></i>
                        Skill Wanted
                      </h6>
                      <div className="d-flex flex-wrap justify-content-center gap-2">
                        {(swap.skillsWanted || []).map((skill, i) => (
                          <span key={i} className="badge bg-white text-info border border-info-subtle p-3 px-4 fs-6 rounded-pill shadow-sm">{skill}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {swap.message && (
                <div className="mb-5 p-4 rounded-4" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.1)' }}>
                  <h5 className="fw-bold mb-3" style={{ color: '#8b4513' }}>
                    <i className="fas fa-comment-dots me-2"></i>
                    Message
                  </h5>
                  <p className="mb-0 text-muted fst-italic">"{swap.message}"</p>
                </div>
              )}

              {/* Action Buttons */}
              <div className="text-center">
                {swap.status === 'pending' && (
                  <>
                    {!isRequester ? (
                      <div className="d-flex gap-3 justify-content-center flex-wrap">
                        <button 
                          className="btn btn-success btn-lg px-5 py-3 rounded-pill shadow"
                          onClick={() => handleAction('accept')}
                          disabled={actionLoading}
                        >
                          <i className="fas fa-check me-2"></i> Accept Request
                        </button>
                        <button 
                          className="btn btn-outline-danger btn-lg px-5 py-3 rounded-pill shadow-sm"
                          onClick={() => handleAction('reject')}
                          disabled={actionLoading}
                        >
                          <i className="fas fa-times me-2"></i> Reject
                        </button>
                      </div>
                    ) : (
                      <button 
                        className="btn btn-outline-secondary btn-lg px-5 py-3 rounded-pill"
                        onClick={() => handleAction('cancel')}
                        disabled={actionLoading}
                      >
                        <i className="fas fa-trash-alt me-2"></i> Cancel Request
                      </button>
                    )}
                  </>
                )}

                {swap.status === 'accepted' && (
                  <div className="d-flex flex-column align-items-center">
                    <div className="alert alert-info mb-4 w-100">
                      <i className="fas fa-info-circle me-2"></i>
                      This swap is active! You can now contact {partner.name} to arrange your skill exchange.
                    </div>
                    <button 
                      className="btn btn-success btn-lg px-5 py-3 rounded-pill shadow"
                      onClick={() => handleAction('complete')}
                      disabled={actionLoading}
                    >
                      <i className="fas fa-check-double me-2"></i> Mark as Completed
                    </button>
                  </div>
                )}

                {swap.status === 'completed' && (
                  <div className="mt-4">
                    <div className="alert alert-success py-4 rounded-4 mb-5">
                      <i className="fas fa-check-circle text-success me-2 fs-4"></i>
                      <h5 className="d-inline fw-bold">Swap Completed!</h5>
                      <p className="mt-2 mb-0">We hope you had a great learning experience.</p>
                    </div>

                    {/* Feedback Form */}
                    {canLeaveFeedback ? (
                      <div className="card border-0 shadow-sm rounded-4 overflow-hidden mb-5">
                        <div className="card-header bg-primary text-white py-3">
                          <h5 className="mb-0"><i className="fas fa-comment-alt me-2"></i>Leave Feedback for {partner.name}</h5>
                        </div>
                        <div className="card-body p-4">
                          <form onSubmit={submitFeedback}>
                            <div className="mb-4 text-center">
                              <label className="form-label d-block fw-bold mb-3">Rating</label>
                              <div className="d-flex justify-content-center gap-3">
                                {[1, 2, 3, 4, 5].map((star) => (
                                  <i 
                                    key={star}
                                    className={`fas fa-star fs-2 cursor-pointer transition-all ${feedbackRating >= star ? 'text-warning' : 'text-muted opacity-50'}`}
                                    onClick={() => setFeedbackRating(star)}
                                    style={{ cursor: 'pointer' }}
                                  ></i>
                                ))}
                              </div>
                            </div>
                            <div className="mb-4">
                              <label className="form-label fw-bold">Your Experience</label>
                              <textarea 
                                className="form-control border-0 bg-light p-3" 
                                rows="4" 
                                placeholder="Share how the skill swap went..."
                                value={feedbackComment}
                                onChange={(e) => setFeedbackComment(e.target.value)}
                                style={{ borderRadius: '15px' }}
                              ></textarea>
                            </div>
                            <div className="text-center">
                              <button 
                                type="submit" 
                                className="btn btn-primary px-5 py-3 rounded-pill shadow fw-bold"
                                disabled={feedbackSubmitting}
                              >
                                {feedbackSubmitting ? (
                                  <><span className="spinner-border spinner-border-sm me-2"></span>Submitting...</>
                                ) : (
                                  <><i className="fas fa-paper-plane me-2"></i>Submit Feedback</>
                                )}
                              </button>
                            </div>
                          </form>
                        </div>
                      </div>
                    ) : (
                      feedback.some(f => f.reviewer._id === currentUser.id) && (
                        <div className="alert alert-info py-3 rounded-4 mb-5">
                          <i className="fas fa-check-circle me-2"></i>
                          You have already submitted feedback for this swap.
                        </div>
                      )
                    )}

                    {/* Display Existing Feedback for this Swap */}
                    {feedback.length > 0 && (
                      <div className="mt-5">
                        <h5 className="fw-bold mb-4 border-bottom pb-2">
                          <i className="fas fa-comments me-2 text-primary"></i>
                          Swap Feedback
                        </h5>
                        <div className="row g-4">
                          {feedback.map((f) => (
                            <div key={f._id} className="col-md-6">
                              <div className="card h-100 border-0 shadow-sm rounded-4 p-4" style={{ background: '#fcfaf7' }}>
                                <div className="d-flex align-items-center mb-3">
                                  {f.reviewer.profilePhoto ? (
                                    <img src={`/uploads/${f.reviewer.profilePhoto}`} alt={f.reviewer.name} className="rounded-circle me-3" width="45" height="45" style={{ objectFit: 'cover' }} />
                                  ) : (
                                    <div className="bg-secondary text-white rounded-circle me-3 d-flex align-items-center justify-content-center" style={{ width: '45px', height: '45px' }}>
                                      <i className="fas fa-user small"></i>
                                    </div>
                                  )}
                                  <div>
                                    <h6 className="mb-0 fw-bold">{f.reviewer._id === currentUser.id ? 'Your Feedback' : f.reviewer.name}</h6>
                                    <div className="d-flex gap-1 text-warning small">
                                      {[1, 2, 3, 4, 5].map((star) => (
                                        <i key={star} className={`fas fa-star ${f.rating >= star ? '' : 'text-muted opacity-25'}`}></i>
                                      ))}
                                    </div>
                                  </div>
                                </div>
                                <p className="mb-0 text-muted small fst-italic">"{f.comment || 'No comment provided.'}"</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {(swap.status === 'rejected' || swap.status === 'cancelled') && (
                  <div className="alert alert-secondary py-4 rounded-4">
                    <i className="fas fa-info-circle me-2 fs-4"></i>
                    <h5 className="d-inline fw-bold">Request {swap.status}</h5>
                    <p className="mt-2 mb-0">This swap request is no longer active.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwapDetails;
