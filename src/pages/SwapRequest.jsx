import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const SwapRequest = ({ currentUser }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [recipient, setRecipient] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    skillOffered: '',
    skillWanted: '',
    message: ''
  });

  useEffect(() => {
    const fetchRecipient = async () => {
      try {
        const response = await axios.get(`/api/users/profile/${id}`);
        if (response.data.success) {
          setRecipient(response.data.user);
          // Set default skill wanted if they have any
          if (response.data.user.skillsOffered && response.data.user.skillsOffered.length > 0) {
            setFormData(prev => ({ ...prev, skillWanted: response.data.user.skillsOffered[0] }));
          }
        }
      } catch (err) {
        console.error('Failed to fetch recipient', err);
        setError('User not found.');
      } finally {
        setLoading(false);
      }
    };

    if (currentUser && currentUser.skillsOffered && currentUser.skillsOffered.length > 0) {
      setFormData(prev => ({ ...prev, skillOffered: currentUser.skillsOffered[0] }));
    }

    fetchRecipient();
  }, [id, currentUser]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.skillOffered || !formData.skillWanted) {
      alert('Please select both skills');
      return;
    }

    setSubmitting(true);
    try {
      const response = await axios.post('/api/swaps', {
        recipientId: id,
        skillOffered: formData.skillOffered,
        skillWanted: formData.skillWanted,
        message: formData.message
      });

      if (response.data.success) {
        alert('Swap request sent successfully!');
        navigate('/swaps?type=outgoing');
      }
    } catch (err) {
      console.error('Failed to send swap request', err);
      alert(err.response?.data?.message || 'Failed to send swap request');
    } finally {
      setSubmitting(false);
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

  if (error || !recipient) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger">{error || 'User not found'}</div>
        <Link to="/search" className="btn btn-primary">Back to Search</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="card shadow-lg border-0" style={{ borderRadius: '20px', overflow: 'hidden' }}>
            <div className="card-header text-white text-center py-4" style={{ background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)', borderBottom: 'none' }}>
              <h3 className="mb-0 fw-bold">
                <i className="fas fa-handshake me-3"></i>
                Request Skill Swap
              </h3>
            </div>
            <div className="card-body p-4 p-md-5" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #fdfbf7 100%)' }}>
              
              <div className="d-flex align-items-center mb-5 p-3 rounded-4 bg-light">
                <div className="me-3">
                  {recipient.profilePhoto ? (
                    <img src={`/uploads/${recipient.profilePhoto}`} alt={recipient.name} className="rounded-circle" width="70" height="70" style={{ objectFit: 'cover' }} />
                  ) : (
                    <div className="bg-secondary text-white rounded-circle d-flex align-items-center justify-content-center" style={{ width: '70px', height: '70px' }}>
                      <i className="fas fa-user fs-3"></i>
                    </div>
                  )}
                </div>
                <div>
                  <h4 className="mb-1 fw-bold">{recipient.name}</h4>
                  <p className="text-muted mb-0 small">
                    <i className="fas fa-map-marker-alt me-1"></i> {recipient.location || 'Location not set'}
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="row g-4">
                  {/* Centralized Exchange Selection Box */}
                  <div className="col-12">
                    <div className="p-4 p-md-5 rounded-4 shadow-sm" style={{ background: 'rgba(139, 69, 19, 0.03)', border: '1px solid rgba(139, 69, 19, 0.1)' }}>
                      <div className="row align-items-center g-4 text-center">
                        {/* Skill I offer */}
                        <div className="col-md-5">
                          <div className="p-4 rounded-4 h-100" style={{ background: 'rgba(25, 135, 84, 0.08)', border: '1px solid rgba(25, 135, 84, 0.15)' }}>
                            <h6 className="text-uppercase fw-bold text-success mb-3 small tracking-wider d-flex align-items-center justify-content-center">
                              <i className="fas fa-chalkboard-teacher me-2 fs-5"></i>
                              Skill I Can Teach
                            </h6>
                            <div className="mb-0">
                              <select 
                                className="form-select border-0 shadow-sm p-3" 
                                name="skillOffered" 
                                value={formData.skillOffered} 
                                onChange={handleInputChange}
                                required
                                style={{ borderRadius: '15px', fontSize: '1rem' }}
                              >
                                <option value="">Select your skill...</option>
                                {currentUser && currentUser.skillsOffered && currentUser.skillsOffered.map((skill, index) => (
                                  <option key={index} value={skill}>{skill}</option>
                                ))}
                              </select>
                              {!currentUser?.skillsOffered?.length && (
                                <div className="mt-2 small text-danger">
                                  <i className="fas fa-exclamation-triangle me-1"></i>
                                  Add skills in <Link to="/profile/edit">profile</Link>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* Visual Separator */}
                        <div className="col-md-2">
                          <div className="bg-white rounded-circle shadow-sm d-inline-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px' }}>
                            <i className="fas fa-exchange-alt fs-4" style={{ color: '#d4af37' }}></i>
                          </div>
                        </div>

                        {/* Skill I want */}
                        <div className="col-md-5">
                          <div className="p-4 rounded-4 h-100" style={{ background: 'rgba(13, 202, 240, 0.08)', border: '1px solid rgba(13, 202, 240, 0.15)' }}>
                            <h6 className="text-uppercase fw-bold text-info mb-3 small tracking-wider d-flex align-items-center justify-content-center">
                              <i className="fas fa-graduation-cap me-2 fs-5"></i>
                              Skill I Want to Learn
                            </h6>
                            <div className="mb-0">
                              <select 
                                className="form-select border-0 shadow-sm p-3" 
                                name="skillWanted" 
                                value={formData.skillWanted} 
                                onChange={handleInputChange}
                                required
                                style={{ borderRadius: '15px', fontSize: '1rem' }}
                              >
                                <option value="">Select their skill...</option>
                                {recipient.skillsOffered && recipient.skillsOffered.map((skill, index) => (
                                  <option key={index} value={skill}>{skill}</option>
                                ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="col-12">
                    <div className="p-4 rounded-4" style={{ backgroundColor: 'rgba(139, 69, 19, 0.05)', border: '1px solid rgba(139, 69, 19, 0.1)' }}>
                      <h5 className="fw-bold mb-3" style={{ color: '#8b4513' }}>
                        <i className="fas fa-comment-dots me-2"></i>
                        Personal Message (Optional)
                      </h5>
                      <textarea 
                        className="form-control border-0 shadow-sm" 
                        name="message" 
                        value={formData.message} 
                        onChange={handleInputChange}
                        rows="4"
                        placeholder="Tell them why you'd like to swap skills..."
                        style={{ borderRadius: '10px' }}
                      ></textarea>
                    </div>
                  </div>

                  <div className="col-12 text-center mt-4">
                    <button 
                      type="submit" 
                      className="btn btn-primary btn-lg px-5 py-3 rounded-pill shadow"
                      disabled={submitting || !currentUser?.skillsOffered?.length}
                      style={{ background: 'linear-gradient(135deg, #8b4513 0%, #a0522d 100%)', border: 'none', fontWeight: 'bold' }}
                    >
                      {submitting ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Sending Request...
                        </>
                      ) : (
                        <>
                          <i className="fas fa-paper-plane me-2"></i>
                          Send Swap Request
                        </>
                      )}
                    </button>
                    <div className="mt-3">
                      <Link to={`/profile/${id}`} className="text-muted text-decoration-none small">
                        <i className="fas fa-times me-1"></i> Cancel and return to profile
                      </Link>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SwapRequest;
