import { Link } from 'react-router-dom';

const Help = () => {
  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          {/* Header */}
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold" style={{ color: '#8b4513' }}>
              <i className="fas fa-question-circle me-3" style={{ color: '#d4af37' }}></i>
              Help Center
            </h1>
            <p className="lead text-muted">Find answers to common questions and get support</p>
          </div>

          {/* FAQ Section */}
          <div className="card shadow-sm mb-4 border-0" style={{ borderRadius: '15px' }}>
            <div className="card-header border-0 py-3" style={{ background: '#8b4513', color: 'white', borderRadius: '15px 15px 0 0' }}>
              <h3 className="mb-0 h5">
                <i className="fas fa-list me-2"></i>
                Frequently Asked Questions
              </h3>
            </div>
            <div className="card-body p-0">
              <div className="accordion accordion-flush" id="faqAccordion">
                {/* FAQ 1 */}
                <div className="accordion-item border-bottom">
                  <h2 className="accordion-header" id="faq1">
                    <button className="accordion-button fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapse1" style={{ color: '#8b4513' }}>
                      How do I create a skill swap request?
                    </button>
                  </h2>
                  <div id="collapse1" class="accordion-collapse collapse show" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      <p>To create a skill swap request:</p>
                      <ol className="mb-0">
                        <li>Go to the <Link to="/search" className="fw-bold text-decoration-none" style={{ color: '#8b4513' }}>Find Skills</Link> page</li>
                        <li>Search for users who have the skills you want to learn</li>
                        <li>Click on a user's profile</li>
                        <li>Click <strong>"Request Skill Swap"</strong></li>
                        <li>Select the skills you can offer and want to learn</li>
                        <li>Add an optional message and submit</li>
                      </ol>
                    </div>
                  </div>
                </div>

                {/* FAQ 2 */}
                <div className="accordion-item border-bottom">
                  <h2 className="accordion-header" id="faq2">
                    <button className="accordion-button collapsed fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapse2" style={{ color: '#8b4513' }}>
                      How do I add skills to my profile?
                    </button>
                  </h2>
                  <div id="collapse2" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      <p>To add skills to your profile:</p>
                      <ol className="mb-0">
                        <li>Go to your <Link to="/dashboard" className="fw-bold text-decoration-none" style={{ color: '#8b4513' }}>Dashboard</Link></li>
                        <li>Click <strong>"Manage Skills"</strong></li>
                        <li>Add skills you can teach in <strong>"Skills I Can Teach"</strong></li>
                        <li>Add skills you want to learn in <strong>"Skills I Want to Learn"</strong></li>
                        <li>Save your changes</li>
                      </ol>
                    </div>
                  </div>
                </div>

                {/* FAQ 3 */}
                <div className="accordion-item border-bottom">
                  <h2 className="accordion-header" id="faq3">
                    <button className="accordion-button collapsed fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapse3" style={{ color: '#8b4513' }}>
                      What happens after I send a swap request?
                    </button>
                  </h2>
                  <div id="collapse3" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      <p>After sending a swap request:</p>
                      <ol className="mb-0">
                        <li>The recipient will receive a notification</li>
                        <li>They can <strong>accept</strong> or <strong>reject</strong> your request</li>
                        <li>If accepted, you can coordinate the skill exchange</li>
                        <li>Once completed, both parties can leave feedback</li>
                      </ol>
                    </div>
                  </div>
                </div>

                {/* FAQ 4 */}
                <div className="accordion-item border-0">
                  <h2 className="accordion-header" id="faq4">
                    <button className="accordion-button collapsed fw-bold py-3" type="button" data-bs-toggle="collapse" data-bs-target="#collapse4" style={{ color: '#8b4513' }}>
                      How do I leave feedback?
                    </button>
                  </h2>
                  <div id="collapse4" class="accordion-collapse collapse" data-bs-parent="#faqAccordion">
                    <div className="accordion-body text-muted">
                      <p>To leave feedback after a completed swap:</p>
                      <ol className="mb-0">
                        <li>Go to your <Link to="/dashboard" className="fw-bold text-decoration-none" style={{ color: '#8b4513' }}>Dashboard</Link> or <Link to="/swaps" className="fw-bold text-decoration-none" style={{ color: '#8b4513' }}>My Swaps</Link></li>
                        <li>Find the completed swap</li>
                        <li>Click <strong>"Leave Feedback"</strong></li>
                        <li>Rate your experience (1-5 stars)</li>
                        <li>Write an optional comment</li>
                        <li>Submit your feedback</li>
                      </ol>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Support */}
          <div className="card shadow-sm border-0" style={{ borderRadius: '15px' }}>
            <div className="card-header border-0 py-3" style={{ background: '#d4af37', color: 'white', borderRadius: '15px 15px 0 0' }}>
              <h3 className="mb-0 h5">
                <i className="fas fa-headset me-2"></i>
                Need More Help?
              </h3>
            </div>
            <div className="card-body text-center p-4">
              <p className="mb-4 text-muted">Can't find what you're looking for? Our support team is here to help!</p>
              <div className="row g-3">
                <div className="col-md-6">
                  <Link to="/contact" className="btn w-100 py-2 fw-bold text-white" style={{ background: '#8b4513', borderRadius: '10px' }}>
                    <i className="fas fa-envelope me-2"></i>
                    Contact Support
                  </Link>
                </div>
                <div className="col-md-6">
                  <a href="mailto:support@skillswap.com" className="btn w-100 py-2 fw-bold" style={{ border: '2px solid #8b4513', color: '#8b4513', borderRadius: '10px' }}>
                    <i className="fas fa-at me-2"></i>
                    Email Us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;
