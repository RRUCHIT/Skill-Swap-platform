import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';

const Login = ({ onLoginSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errors, setErrors] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);
    setLoading(true);

    try {
      const response = await axios.post('/api/auth/login', formData);
      if (response.data.success) {
        onLoginSuccess(response.data.user);
        navigate(response.data.user.role === 'admin' ? '/admin/dashboard' : '/dashboard');
      }
    } catch (err) {
      if (err.response && err.response.data && err.response.data.errors) {
        setErrors(err.response.data.errors);
      } else {
        setErrors([{ msg: 'An unexpected error occurred. Please try again.' }]);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="card shadow border-0" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <h2 className="h3 fw-bold" style={{ color: '#8b4513' }}>Welcome Back</h2>
                <p className="text-muted">Sign in to your Skill Swap account</p>
              </div>

              {errors.length > 0 && (
                <div className="alert alert-danger" style={{ borderRadius: '10px' }}>
                  <ul className="list-unstyled mb-0">
                    {errors.map((error, index) => (
                      <li key={index}>
                        <i className="fas fa-exclamation-circle me-2"></i>
                        {error.msg}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label fw-semibold">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    className="form-control"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    style={{ borderRadius: '8px', padding: '10px 15px' }}
                  />
                </div>

                <div className="mb-4">
                  <label htmlFor="password" className="form-label fw-semibold">Password</label>
                  <input
                    type="password"
                    id="password"
                    name="password"
                    className="form-control"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    placeholder="Enter your password"
                    style={{ borderRadius: '8px', padding: '10px 15px' }}
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn w-100 py-2 fw-bold text-white" 
                  disabled={loading}
                  style={{ 
                    backgroundColor: '#8b4513', 
                    borderRadius: '8px',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 4px 6px rgba(139, 69, 19, 0.2)'
                  }}
                >
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  ) : (
                    <i className="fas fa-sign-in-alt me-2"></i>
                  )}
                  {loading ? 'Signing In...' : 'Sign In'}
                </button>
              </form>

              <hr className="my-4" />
              <div className="text-center">
                <p className="mb-0">
                  Don't have an account? <Link to="/register" className="fw-bold text-decoration-none" style={{ color: '#8b4513' }}>Sign up here</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
