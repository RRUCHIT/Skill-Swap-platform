import { Link } from 'react-router-dom';

const Privacy = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold" style={{ color: '#8b4513' }}>
              <i className="fas fa-shield-alt me-3" style={{ color: '#d4af37' }}></i>
              Privacy Policy
            </h1>
            <p className="lead text-muted">How we protect and use your information</p>
            <small className="text-muted">Last updated: February 2026</small>
          </div>

          {/* Privacy Policy Content */}
          <div className="card shadow-sm border-0" style={{ borderRadius: '15px' }}>
            <div className="card-body p-5">
              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>1. Information We Collect</h3>
                <p className="text-muted">We collect information you provide directly to us, such as when you:</p>
                <ul className="text-muted">
                  <li>Create an account</li>
                  <li>Update your profile</li>
                  <li>Add skills to your profile</li>
                  <li>Send skill swap requests</li>
                  <li>Leave feedback and reviews</li>
                  <li>Contact our support team</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>2. How We Use Your Information</h3>
                <p className="text-muted">We use the information we collect to:</p>
                <ul className="text-muted">
                  <li>Provide and maintain our skill swap platform</li>
                  <li>Match you with other users based on skills</li>
                  <li>Send you notifications about swap requests</li>
                  <li>Improve our services and user experience</li>
                  <li>Respond to your support requests</li>
                  <li>Ensure platform safety and security</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>3. Information Sharing</h3>
                <p className="text-muted">We do not sell, trade, or rent your personal information to third parties. We may share your information only in the following circumstances:</p>
                <ul className="text-muted">
                  <li><strong>With other users:</strong> Your profile information and skills are visible to other platform users</li>
                  <li><strong>For safety:</strong> We may share information if required by law or to protect user safety</li>
                  <li><strong>Service providers:</strong> We may share information with trusted service providers who help us operate the platform</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>4. Data Security</h3>
                <p className="text-muted">We implement appropriate security measures to protect your personal information, including:</p>
                <ul className="text-muted">
                  <li>Encrypted data transmission</li>
                  <li>Secure password storage</li>
                  <li>Regular security audits</li>
                  <li>Limited access to personal data</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>5. Your Rights</h3>
                <p className="text-muted">You have the right to:</p>
                <ul className="text-muted">
                  <li>Access your personal information</li>
                  <li>Update or correct your information</li>
                  <li>Delete your account and associated data</li>
                  <li>Opt out of certain communications</li>
                  <li>Request a copy of your data</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>6. Cookies and Tracking</h3>
                <p className="text-muted">We use cookies and similar technologies to:</p>
                <ul className="text-muted">
                  <li>Keep you logged in</li>
                  <li>Remember your preferences</li>
                  <li>Analyze platform usage</li>
                  <li>Improve user experience</li>
                </ul>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>7. Children's Privacy</h3>
                <p className="text-muted">Our platform is not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13.</p>
              </section>

              <section className="mb-5">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>8. Changes to This Policy</h3>
                <p className="text-muted">We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date.</p>
              </section>

              <section className="mb-0">
                <h3 className="fw-bold mb-3" style={{ color: '#8b4513' }}>9. Contact Us</h3>
                <p className="text-muted">If you have any questions about this privacy policy, please contact us:</p>
                <ul className="list-unstyled text-muted">
                  <li><i className="fas fa-envelope me-2" style={{ color: '#d4af37' }}></i> Email: privacy@skillswap.com</li>
                  <li><i className="fas fa-phone me-2" style={{ color: '#d4af37' }}></i> Phone: 7043535143</li>
                  <li><i className="fas fa-map-marker-alt me-2" style={{ color: '#d4af37' }}></i> Address: 123 Skill Street, Learning City, LC 12345</li>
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
            <Link to="/help" className="btn btn-hero btn-hero-outline px-4">
              <i className="fas fa-question-circle me-2"></i>
              Help Center
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy;
