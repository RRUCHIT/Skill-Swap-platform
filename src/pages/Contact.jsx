import { useState } from 'react';
import axios from 'axios';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'technical',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const response = await axios.post('/api/pages/contact', formData);
      if (response.data.success) {
        setSuccess('Thank you for your message! We will get back to you within 24 hours.');
        setFormData({ name: '', email: '', subject: 'technical', message: '' });
      }
    } catch (err) {
      setError(err.response?.data?.errors?.[0]?.msg || 'Failed to send message. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">
          <div className="text-center mb-5">
            <h1 className="display-4 fw-bold" style={{ color: '#8b4513' }}>
              <i className="fas fa-envelope me-3" style={{ color: '#d4af37' }}></i>
              Contact Us
            </h1>
            <p className="lead text-muted">Have a question or feedback? We'd love to hear from you.</p>
          </div>

          <div className="card shadow-sm border-0" style={{ borderRadius: '15px', overflow: 'hidden' }}>
            <div className="row g-0">
              <div className="col-md-5 p-5 text-white" style={{ background: '#8b4513' }}>
                <h3 className="fw-bold mb-4">Contact Information</h3>
                <p className="mb-5 opacity-75">Fill out the form and our team will get back to you within 24 hours.</p>
                
                <div className="d-flex mb-4">
                  <div className="me-3 fs-5"><i className="fas fa-phone"></i></div>
                  <div>
                    <h6 className="mb-0">Phone</h6>
                    <p className="opacity-75">7043535143</p>
                  </div>
                </div>

                <div className="d-flex mb-4">
                  <div className="me-3 fs-5"><i className="fas fa-envelope"></i></div>
                  <div>
                    <h6 className="mb-0">Email</h6>
                    <p className="opacity-75">vijaymudaliyar224@gmail.com</p>
                  </div>
                </div>

                <div className="d-flex">
                  <div className="me-3 fs-5"><i className="fas fa-clock"></i></div>
                  <div>
                    <h6 className="mb-0">Working Hours</h6>
                    <p className="opacity-75">Mon-Fri 9AM-6PM EST</p>
                  </div>
                </div>
              </div>

              <div className="col-md-7 p-5 bg-white">
                {success && (
                  <div className="alert alert-success alert-dismissible fade show border-0 mb-4" style={{ borderRadius: '10px' }}>
                    <i className="fas fa-check-circle me-2"></i>
                    {success}
                    <button type="button" className="btn-close" onClick={() => setSuccess('')}></button>
                  </div>
                )}

                {error && (
                  <div className="alert alert-danger alert-dismissible fade show border-0 mb-4" style={{ borderRadius: '10px' }}>
                    <i className="fas fa-exclamation-circle me-2"></i>
                    {error}
                    <button type="button" className="btn-close" onClick={() => setError('')}></button>
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-bold small text-uppercase" style={{ color: '#8b4513', letterSpacing: '1px' }}>Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-control border-0 bg-light p-3"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{ borderRadius: '10px' }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold small text-uppercase" style={{ color: '#8b4513', letterSpacing: '1px' }}>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      className="form-control border-0 bg-light p-3"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      style={{ borderRadius: '10px' }}
                    />
                  </div>

                  <div className="mb-3">
                    <label className="form-label fw-bold small text-uppercase" style={{ color: '#8b4513', letterSpacing: '1px' }}>Subject</label>
                    <select
                      name="subject"
                      className="form-select border-0 bg-light p-3"
                      value={formData.subject}
                      onChange={handleChange}
                      style={{ borderRadius: '10px' }}
                    >
                      <option value="technical">Technical Issue</option>
                      <option value="account">Account Support</option>
                      <option value="swap">Skill Swap Question</option>
                      <option value="feedback">Feedback</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="mb-4">
                    <label className="form-label fw-bold small text-uppercase" style={{ color: '#8b4513', letterSpacing: '1px' }}>Message</label>
                    <textarea
                      name="message"
                      className="form-control border-0 bg-light p-3"
                      rows="4"
                      placeholder="How can we help you?"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      style={{ borderRadius: '10px' }}
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-hero btn-hero-primary w-100 py-3 fw-bold shadow-lg"
                    disabled={loading}
                    style={{ borderRadius: '10px' }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Sending...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-paper-plane me-2"></i>
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
