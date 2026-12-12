import { Link } from 'react-router-dom';

const Terms = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold" style={{ color: '#8b4513' }}>
              <i className="fas fa-file-contract me-3" style={{ color: '#d4af37' }}></i>
              Terms of Service
            </h1>
            <p className="lead text-muted">Rules and guidelines for using our platform</p>
            <small className="text-muted">Last updated: February 2026</small>
          </div>

          {/* Terms Content */}
          <div className="card shadow-sm border-0" style={{ borderRadius: '15px' }}>
            <div className="card-body p-5">
              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>1. Acceptance of Terms</h3>
                <p className="text-muted">By accessing and using the Skill Swap Platform, you accept and agree to be bound by the terms and provision of this agreement.</p>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>2. Platform Purpose</h3>
                <p className="text-muted">The Skill Swap Platform is designed to connect individuals who want to exchange skills and knowledge. Users can:</p>
                <ul className="text-muted">
                  <li>Create profiles showcasing their skills</li>
                  <li>Search for other users with desired skills</li>
                  <li>Request skill exchanges</li>
                  <li>Provide feedback and ratings</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>3. User Responsibilities</h3>
                <p className="text-muted">As a user of our platform, you agree to:</p>
                <ul className="text-muted">
                  <li>Provide accurate and truthful information</li>
                  <li>Respect other users and maintain professional conduct</li>
                  <li>Honor your skill exchange commitments</li>
                  <li>Report inappropriate behavior or content</li>
                  <li>Keep your account information secure</li>
                  <li>Not use the platform for commercial purposes without permission</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>4. Prohibited Activities</h3>
                <p className="text-muted">The following activities are strictly prohibited:</p>
                <ul className="text-muted">
                  <li>Harassment, bullying, or threatening behavior</li>
                  <li>Sharing false or misleading information</li>
                  <li>Attempting to scam or defraud other users</li>
                  <li>Posting inappropriate or offensive content</li>
                  <li>Violating intellectual property rights</li>
                  <li>Using automated tools to access the platform</li>
                  <li>Creating multiple accounts</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>5. Skill Exchanges</h3>
                <p className="text-muted">Regarding skill exchanges between users:</p>
                <ul className="text-muted">
                  <li>All exchanges are voluntary agreements between users</li>
                  <li>The platform facilitates connections but is not responsible for the quality of exchanges</li>
                  <li>Users are responsible for arranging meeting times and locations</li>
                  <li>Safety is the responsibility of individual users</li>
                  <li>Disputes should be resolved between users or reported to administrators</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>6. Content and Intellectual Property</h3>
                <p className="text-muted">Regarding content on the platform:</p>
                <ul className="text-muted">
                  <li>Users retain ownership of content they create</li>
                  <li>By posting content, users grant the platform a license to display and distribute it</li>
                  <li>Users must respect the intellectual property rights of others</li>
                  <li>The platform reserves the right to remove inappropriate content</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>7. Privacy and Data</h3>
                <p className="text-muted">Your privacy is important to us. Please review our <Link to="/privacy" className="text-decoration-none" style={{ color: '#8b4513' }}>Privacy Policy</Link> to understand how we collect, use, and protect your information.</p>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>8. Account Termination</h3>
                <p className="text-muted">We reserve the right to suspend or terminate accounts that:</p>
                <ul className="text-muted">
                  <li>Violate these terms of service</li>
                  <li>Engage in prohibited activities</li>
                  <li>Receive multiple user complaints</li>
                  <li>Remain inactive for extended periods</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>9. Limitation of Liability</h3>
                <p className="text-muted">The Skill Swap Platform is provided "as is" without warranties. We are not liable for:</p>
                <ul className="text-muted">
                  <li>The quality or outcome of skill exchanges</li>
                  <li>Actions or behavior of other users</li>
                  <li>Technical issues or service interruptions</li>
                  <li>Loss of data or content</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>10. Changes to Terms</h3>
                <p className="text-muted">We may update these terms from time to time. Users will be notified of significant changes, and continued use of the platform constitutes acceptance of the updated terms.</p>
              </section>

              <section className="mb-0">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>11. Contact Information</h3>
                <p className="text-muted">If you have questions about these terms, please contact us:</p>
                <ul className="list-unstyled text-muted">
                  <li><i className="fas fa-envelope me-2" style={{ color: '#d4af37' }}></i> Email: legal@skillswap.com</li>
                  <li><i className="fas fa-phone me-2" style={{ color: '#d4af37' }}></i> Phone: 7043535143</li>
                </ul>
              </section>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="text-center mt-5">
            <Link to="/contact" className="btn btn-hero btn-hero-primary me-3 px-4 shadow-lg">
              <i className="fas fa-envelope me-2"></i>
              Contact Us
            </Link>
            <Link to="/privacy" className="btn btn-hero btn-hero-outline px-4">
              <i className="fas fa-shield-alt me-2"></i>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
