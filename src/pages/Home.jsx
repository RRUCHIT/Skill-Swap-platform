import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const Home = ({ user }) => {
  const [recentUsers, setRecentUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecentUsers = async () => {
      try {
        const response = await axios.get('/api/users/recent');
        if (response.data.success) {
          setRecentUsers(response.data.users);
        }
      } catch (err) {
        console.error('Failed to fetch recent users', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRecentUsers();
  }, []);
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section" style={{ background: 'linear-gradient(135deg, #f7f1e3 0%, #e8dcc6 25%, #d4c5a9 50%, #c0b283 75%, #a69769 100%)', minHeight: '80vh', position: 'relative', overflow: 'hidden', marginTop: '-100px', paddingTop: '100px', border: 'none', outline: 'none', width: '100%' }}>
        <div className="container px-4">
          <div className="row align-items-center justify-content-center" style={{ minHeight: '80vh', margin: 0 }}>
            <div className="col-12 col-sm-11 col-md-10 col-lg-8 col-xl-6">
              <div className="hero-content text-center text-lg-start" style={{ color: '#2c3e50', padding: '0 15px' }}>
                <h1 className="fw-bold mb-4" style={{ lineHeight: 1.2, fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#2c3e50' }}>
                  Learn anything.<br />
                  <span style={{ color: '#8b4513' }}>Teach what you love.</span>
                </h1>
                <p className="lead mb-5" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.3rem)', lineHeight: 1.6, color: '#5a5a5a' }}>
                  Connect with a vibrant community, share knowledge, and unlock your potential together.
                </p>

                <div className="d-flex flex-column flex-sm-row justify-content-center justify-content-lg-start gap-3 mb-5">
                  {!user ? (
                    <>
                      <Link to="/register" className="btn btn-lg btn-hero btn-hero-primary shadow-lg">
                        Get Started for Free
                      </Link>
                      <Link to="/login" className="btn btn-lg btn-hero btn-hero-outline">
                        Sign In
                      </Link>
                    </>
                  ) : (
                    <>
                      <Link to="/dashboard" className="btn btn-lg btn-hero btn-hero-primary shadow-lg">
                        Go to Dashboard
                      </Link>
                      <Link to="/search" className="btn btn-lg btn-hero btn-hero-outline">
                        Find Skills
                      </Link>
                    </>
                  )}
                </div>

                {/* Stats */}
                <div className="row text-center g-2 g-md-3" style={{ margin: 0, maxWidth: '100%' }}>
                  <div className="col-4">
                    <div className="stat-item" style={{ padding: '0.5rem' }}>
                      <h2 className="fw-bold mb-1" style={{ color: '#8b4513', fontSize: 'clamp(1.2rem, 4vw, 2.5rem)' }}>10k+</h2>
                      <small style={{ color: '#5a5a5a', fontWeight: 500, fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)', lineHeight: 1.2 }}>Active Members</small>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-item" style={{ padding: '0.5rem' }}>
                      <h2 className="fw-bold mb-1" style={{ color: '#8b4513', fontSize: 'clamp(1.2rem, 4vw, 2.5rem)' }}>5k+</h2>
                      <small style={{ color: '#5a5a5a', fontWeight: 500, fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)', lineHeight: 1.2 }}>Skills Available</small>
                    </div>
                  </div>
                  <div className="col-4">
                    <div className="stat-item" style={{ padding: '0.5rem' }}>
                      <h2 className="fw-bold mb-1" style={{ color: '#8b4513', fontSize: 'clamp(1.2rem, 4vw, 2.5rem)' }}>15k+</h2>
                      <small style={{ color: '#5a5a5a', fontWeight: 500, fontSize: 'clamp(0.7rem, 1.5vw, 0.9rem)', lineHeight: 1.2 }}>Successful Swaps</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="hero-illustrations position-relative" style={{ height: '400px' }}>
                {/* Character Illustrations */}
                <div className="character-card floating-1" style={{ position: 'absolute', top: '20px', right: '50px' }}>
                  <div className="character-avatar" style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, #d4af37 0%, #ffd700 100%)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 15px 35px rgba(139, 69, 19, 0.2)', transform: 'rotate(-5deg)' }}>
                    <i className="fas fa-user-graduate" style={{ fontSize: '2.5rem', color: 'white' }}></i>
                  </div>
                </div>

                <div className="character-card floating-2" style={{ position: 'absolute', top: '20px', right: '200px' }}>
                  <div className="character-avatar" style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, #8b7355 0%, #a0522d 100%)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 15px 35px rgba(139, 69, 19, 0.2)', transform: 'rotate(5deg)' }}>
                    <i className="fas fa-user-tie" style={{ fontSize: '2.5rem', color: 'white' }}></i>
                  </div>
                </div>

                <div className="character-card floating-3" style={{ position: 'absolute', top: '180px', right: '50px' }}>
                  <div className="character-avatar" style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, #daa520 0%, #b8860b 100%)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 15px 35px rgba(139, 69, 19, 0.2)', transform: 'rotate(8deg)' }}>
                    <i className="fas fa-user-friends" style={{ fontSize: '2.5rem', color: 'white' }}></i>
                  </div>
                </div>

                <div className="character-card floating-4" style={{ position: 'absolute', top: '180px', right: '200px' }}>
                  <div className="character-avatar" style={{ width: '100px', height: '100px', background: 'linear-gradient(135deg, #cd853f 0%, #d2691e 100%)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 15px 35px rgba(139, 69, 19, 0.2)', transform: 'rotate(-8deg)' }}>
                    <i className="fas fa-user-cog" style={{ fontSize: '2.5rem', color: 'white' }}></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Skills Section */}
      <section className="py-5" style={{ backgroundColor: '#fdfbf7' }}>
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold h1" style={{ color: '#8b4513' }}>Recently Joined Members</h2>
            <p className="text-muted lead">Connect with people who have the skills you're looking for</p>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : (
            <div className="row g-4">
              {recentUsers.map((member) => (
                <div key={member._id} className="col-12 col-md-6 col-lg-4">
                  <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '20px', transition: 'transform 0.3s ease', cursor: 'pointer' }}>
                    <div className="card-body p-4">
                      <div className="d-flex align-items-center mb-3">
                        <div 
                          className="rounded-circle me-3" 
                          style={{ 
                            width: '60px', 
                            height: '60px', 
                            background: '#f7f1e3',
                            backgroundImage: member.profilePhoto ? `url(${member.profilePhoto.startsWith('/uploads/') ? member.profilePhoto : `/uploads/${member.profilePhoto}`})` : 'none',
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          {!member.profilePhoto && <i className="fas fa-user text-muted" style={{ fontSize: '1.5rem' }}></i>}
                        </div>
                        <div>
                          <h5 className="mb-0 fw-bold" style={{ color: '#8b4513' }}>{member.name}</h5>
                          <small className="text-muted"><i className="fas fa-map-marker-alt me-1"></i>{member.location || 'Remote'}</small>
                        </div>
                      </div>
                      <div className="mb-3">
                        <h6 className="fw-bold small text-uppercase mb-2" style={{ color: '#d4af37', letterSpacing: '1px' }}>Skills Offered</h6>
                        <div className="d-flex flex-wrap gap-2">
                          {member.skillsOffered && member.skillsOffered.length > 0 ? (
                            member.skillsOffered.slice(0, 3).map((skill, index) => (
                              <span key={index} className="badge rounded-pill" style={{ backgroundColor: 'rgba(139, 69, 19, 0.1)', color: '#8b4513', padding: '6px 12px' }}>
                                {skill}
                              </span>
                            ))
                          ) : (
                            <span className="text-muted small italic">No skills listed yet</span>
                          )}
                          {member.skillsOffered && member.skillsOffered.length > 3 && (
                            <span className="text-muted small">+{member.skillsOffered.length - 3} more</span>
                          )}
                        </div>
                      </div>
                      <Link to={`/users/${member._id}`} className="btn btn-outline-primary w-100 rounded-pill mt-2">
                        View Profile
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-5">
            <Link to="/search" className="btn btn-lg px-5 py-3 fw-bold text-white" style={{ backgroundColor: '#8b4513', borderRadius: '50px', boxShadow: '0 10px 20px rgba(139, 69, 19, 0.2)' }}>
              Find More Skills
            </Link>
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-5 bg-white">
        <div className="container py-4">
          <div className="row g-5 align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold h1 mb-4" style={{ color: '#8b4513' }}>How Skill Swap Works</h2>
              <div className="d-flex mb-4">
                <div className="me-4">
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', backgroundColor: '#f7f1e3', color: '#8b4513', fontWeight: 'bold' }}>1</div>
                </div>
                <div>
                  <h5 className="fw-bold">Create your profile</h5>
                  <p className="text-muted">List the skills you have and the skills you want to learn. Set your availability and location.</p>
                </div>
              </div>
              <div className="d-flex mb-4">
                <div className="me-4">
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', backgroundColor: '#f7f1e3', color: '#8b4513', fontWeight: 'bold' }}>2</div>
                </div>
                <div>
                  <h5 className="fw-bold">Find a match</h5>
                  <p className="text-muted">Search for members who have the skills you're looking for. Our platform matches you based on mutual interests.</p>
                </div>
              </div>
              <div className="d-flex">
                <div className="me-4">
                  <div className="rounded-circle d-flex align-items-center justify-content-center" style={{ width: '50px', height: '50px', backgroundColor: '#f7f1e3', color: '#8b4513', fontWeight: 'bold' }}>3</div>
                </div>
                <div>
                  <h5 className="fw-bold">Swap and grow</h5>
                  <p className="text-muted">Send a swap request, agree on the details, and start learning. It's that simple!</p>
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="p-5 rounded-4" style={{ backgroundColor: '#fdfbf7', border: '2px dashed #e8dcc6' }}>
                <img src="https://img.freepik.com/free-vector/learning-concept-illustration_114360-6186.jpg" alt="Learning" className="img-fluid rounded-4" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
