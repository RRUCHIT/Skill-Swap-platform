import { Link } from 'react-router-dom';

const Footer = ({ user }) => {
  return (
    <footer className="footer-custom py-5 mt-auto" style={{ background: 'linear-gradient(135deg, #f7f1e3 0%, #e8dcc6 25%, #d4c5a9 50%, #c0b283 75%, #a69769 100%)' }}>
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand mb-3">
              <h5 className="fw-bold" style={{ color: '#8b4513' }}>
                <i className="fas fa-exchange-alt me-2" style={{ color: '#d4af37' }}></i>
                Skill Swap Platform
              </h5>
              <p className="mb-3" style={{ color: '#5a5a5a' }}>Connect, learn, and grow together through skill sharing. Join our community of learners and teachers.</p>
              <div className="social-links">
                <a href="#" className="text-muted me-3" title="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="#" className="text-muted me-3" title="Twitter">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="#" className="text-muted me-3" title="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>
                <a href="#" className="text-muted" title="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>
              </div>
            </div>
          </div>
          <div className="col-lg-2 col-md-6">
            <h6 className="fw-bold mb-3" style={{ color: '#8b4513' }}>Quick Links</h6>
            <ul className="list-unstyled footer-links">
              <li className="mb-2"><Link to="/" className="text-muted text-decoration-none">Home</Link></li>
              {user ? (
                <>
                  <li className="mb-2"><Link to="/search" className="text-muted text-decoration-none">Find Skills</Link></li>
                  <li className="mb-2"><Link to="/dashboard" className="text-muted text-decoration-none">Dashboard</Link></li>
                  <li className="mb-2"><Link to="/swaps" className="text-muted text-decoration-none">My Swaps</Link></li>
                </>
              ) : (
                <>
                  <li className="mb-2"><Link to="/register" className="text-muted text-decoration-none">Join Us</Link></li>
                  <li className="mb-2"><Link to="/login" className="text-muted text-decoration-none">Sign In</Link></li>
                </>
              )}
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3" style={{ color: '#8b4513' }}>Support</h6>
            <ul className="list-unstyled footer-links">
              <li className="mb-2"><Link to="/help" className="text-muted text-decoration-none">Help Center</Link></li>
              <li className="mb-2"><Link to="/contact" className="text-muted text-decoration-none">Contact Us</Link></li>
              <li className="mb-2"><Link to="/privacy" className="text-muted text-decoration-none">Privacy Policy</Link></li>
              <li className="mb-2"><Link to="/terms" className="text-muted text-decoration-none">Terms of Service</Link></li>
            </ul>
          </div>
          <div className="col-lg-3 col-md-6">
            <h6 className="fw-bold mb-3" style={{ color: '#8b4513' }}>Contact Info</h6>
            <ul className="list-unstyled footer-contact">
              <li className="mb-2 text-muted">
                <i className="fas fa-envelope me-2"></i>
                ruchitsolanki08@gmail.com
              </li>
              <li className="mb-2 text-muted">
                <i className="fas fa-phone me-2"></i>
                7043535143
              </li>
              <li className="mb-2 text-muted">
                <i className="fas fa-clock me-2"></i>
                Mon-Fri 9AM-6PM EST
              </li>
            </ul>
          </div>
        </div>
        <hr className="my-4" style={{ borderColor: 'rgba(139, 69, 19, 0.2)' }} />
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted mb-0">&copy; 2025 Skill Swap Platform. All rights reserved.</p>
          </div>
          <div className="col-md-6 text-md-end">
            <small className="text-muted">
              Made with <i className="fas fa-heart text-danger"></i> for the learning community
            </small>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
