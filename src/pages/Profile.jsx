import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

const Profile = ({ currentUser }) => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [feedback, setFeedback] = useState([]);
  const [feedbackStats, setFeedbackStats] = useState(null);
  const [canSendRequest, setCanSendRequest] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      try {
        const url = id ? `/api/users/profile/${id}` : '/api/users/profile';
        const response = await axios.get(url);
        if (response.data.success) {
          setProfile(response.data.user);
          setFeedback(response.data.feedback || []);
          setFeedbackStats(response.data.feedbackStats);
          setCanSendRequest(response.data.canSendRequest);
        }
      } catch (err) {
        console.error('Failed to fetch profile', err);
        setError('Profile not found or access denied.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="container py-5 text-center">
        <div className="alert alert-danger mb-4">{error || 'User not found'}</div>
        <Link to="/search" className="btn btn-primary">
          <i className="fas fa-arrow-left me-2"></i>Back to Search
        </Link>
      </div>
    );
  }

  const isOwnProfile = currentUser && currentUser.id === profile._id;

  return (
    <div className="container py-4 mt-4">
      <div className="row g-4">
        {/* Main Profile Content */}
        <div className="col-lg-8">
          {/* Profile Header */}
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-body p-4">
              <div className="row align-items-center">
                <div className="col-md-3 text-center mb-3 mb-md-0">
                  {profile.profilePhoto ? (
                    <img 
                      src={`/uploads/${profile.profilePhoto}`} 
                      alt={profile.name} 
                      className="rounded-circle img-fluid" 
                      width="150" 
                      height="150" 
                      style={{ objectFit: 'cover', border: '4px solid #e9ecef' }}
                    />
                  ) : (
                    <div className="bg-secondary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '150px', height: '150px' }}>
                      <i className="fas fa-user" style={{ fontSize: '4rem' }}></i>
                    </div>
                  )}
                </div>
                <div className="col-md-9">
                  <div className="d-flex justify-content-between align-items-start">
                    <h1 className="h2 fw-bold mb-2">{profile.name}</h1>
                    {isOwnProfile && (
                      <Link to="/profile/edit" className="btn btn-outline-primary btn-sm">
                        <i className="fas fa-edit me-1"></i> Edit Profile
                      </Link>
                    )}
                  </div>
                  
                  {profile.location && (
                    <p className="text-muted mb-2">
                      <i className="fas fa-map-marker-alt me-2"></i>
                      {profile.location}
                    </p>
                  )}

                  {/* Rating */}
                  {feedbackStats && feedbackStats.total > 0 && (
                    <div className="mb-3">
                      <div className="d-flex align-items-center">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <i 
                            key={star}
                            className={`fas fa-star ${feedbackStats.average >= star ? 'text-warning' : 'text-muted'}`}
                          ></i>
                        ))}
                        <span className="ms-2 fw-bold">{feedbackStats.average}</span>
                        <span className="ms-1 text-muted">({feedbackStats.total} reviews)</span>
                      </div>
                    </div>
                  )}

                  {/* Bio */}
                  {profile.bio && <p className="mb-3">{profile.bio}</p>}

                  {/* Availability */}
                  {profile.availability && (
                    <div className="mb-3">
                      <h6 className="fw-bold text-primary mb-2">
                        <i className="fas fa-clock me-1"></i>
                        Available:
                      </h6>
                      <div className="d-flex gap-2 flex-wrap">
                        {profile.availability.weekdays && <span className="badge bg-primary">Weekdays</span>}
                        {profile.availability.weekends && <span className="badge bg-primary">Weekends</span>}
                        {profile.availability.evenings && <span className="badge bg-primary">Evenings</span>}
                      </div>
                    </div>
                  )}

                  {/* Action Button */}
                  {canSendRequest && (
                    <Link to={`/swaps/request/${profile._id}`} className="btn btn-primary">
                      <i className="fas fa-handshake me-2"></i>
                      Request Skill Swap
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="row mb-4">
            <div className="col-md-6 mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-header bg-success text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-chalkboard-teacher me-2"></i>
                    Can Teach
                  </h5>
                </div>
                <div className="card-body">
                  {profile.skillsOffered && profile.skillsOffered.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {profile.skillsOffered.map((skill, index) => (
                        <span key={index} className="badge bg-success-subtle text-success p-2">{skill}</span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted mb-0">No skills listed yet</p>
                  )}
                </div>
              </div>
            </div>

            <div className="col-md-6 mb-3">
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-header bg-info text-white">
                  <h5 className="mb-0">
                    <i className="fas fa-graduation-cap me-2"></i>
                    Wants to Learn
                  </h5>
                </div>
                <div className="card-body">
                  {profile.skillsWanted && profile.skillsWanted.length > 0 ? (
                    <div className="d-flex flex-wrap gap-2">
                      {profile.skillsWanted.map((skill, index) => (
                        <span key={index} className="badge bg-info-subtle text-info p-2">{skill}</span>
                      ))}
                    </div>
                  ) : (
                    <p className="text-muted mb-0">No learning interests listed yet</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          {feedback && feedback.length > 0 && (
            <div className="card shadow-sm border-0">
              <div className="card-header bg-warning text-dark">
                <h5 className="mb-0">
                  <i className="fas fa-comments me-2"></i>
                  Recent Reviews
                </h5>
              </div>
              <div className="card-body">
                {feedback.map((review) => (
                  <div key={review._id} className="border-bottom pb-3 mb-3">
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div>
                        <h6 className="fw-bold mb-1">{review.reviewer.name}</h6>
                        <div className="d-flex align-items-center">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <i 
                              key={star}
                              className={`fas fa-star ${review.rating >= star ? 'text-warning' : 'text-muted'} small`}
                            ></i>
                          ))}
                          <span className="ms-2 small text-muted">
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    {review.comment && <p className="mb-0 text-muted">{review.comment}</p>}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 mb-4">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">
                <i className="fas fa-chart-bar me-2"></i>
                Profile Stats
              </h5>
            </div>
            <div className="card-body">
              <div className="row text-center">
                <div className="col-6 border-end">
                  <div className="h4 fw-bold text-success mb-1">
                    {profile.skillsOffered ? profile.skillsOffered.length : 0}
                  </div>
                  <div className="small text-muted">Skills Offered</div>
                </div>
                <div className="col-6">
                  <div className="h4 fw-bold text-info mb-1">
                    {profile.skillsWanted ? profile.skillsWanted.length : 0}
                  </div>
                  <div className="small text-muted">Skills Wanted</div>
                </div>
              </div>
              <hr />
              <div className="row text-center">
                <div className="col-6 border-end">
                  <div className="h4 fw-bold text-warning mb-1">
                    {feedbackStats ? feedbackStats.total : 0}
                  </div>
                  <div className="small text-muted">Reviews</div>
                </div>
                <div className="col-6">
                  <div className="h4 fw-bold text-primary mb-1">
                    {new Date(profile.createdAt).getFullYear()}
                  </div>
                  <div className="small text-muted">Member Since</div>
                </div>
              </div>
            </div>
          </div>

          {!isOwnProfile && (
            <div className="card shadow-sm border-0">
              <div className="card-body text-center">
                <button type="button" className="btn btn-outline-danger btn-sm">
                  <i className="fas fa-flag me-1"></i>
                  Report User
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;
