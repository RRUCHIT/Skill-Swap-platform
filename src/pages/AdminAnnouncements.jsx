import { useState, useEffect } from 'react';
import axios from 'axios';

const AdminAnnouncements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    type: 'info',
    isActive: true
  });

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      const response = await axios.get('/api/admin/announcements', { withCredentials: true });
      if (response.data.success) {
        setAnnouncements(response.data.announcements);
      }
    } catch (err) {
      setError('Failed to fetch announcements.');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const response = await axios.post('/api/admin/announcements', formData, { withCredentials: true });
      if (response.data.success) {
        setShowModal(false);
        setFormData({ title: '', content: '', type: 'info', isActive: true });
        fetchAnnouncements();
      }
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create announcement');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this announcement?')) return;
    try {
      const response = await axios.delete(`/api/admin/announcements/${id}`, { withCredentials: true });
      if (response.data.success) {
        fetchAnnouncements();
      }
    } catch (err) {
      alert('Failed to delete announcement');
    }
  };

  return (
    <div className="container py-4 mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-warning">
          <i className="fas fa-bullhorn me-2"></i>
          Announcements
        </h2>
        <button className="btn btn-warning text-white px-4 py-2 rounded-pill shadow-sm fw-bold" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-2"></i>Create New
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Create Modal */}
      {showModal && (
        <div className="modal fade show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow-lg" style={{ borderRadius: '15px' }}>
              <div className="modal-header bg-warning text-white border-0" style={{ borderTopLeftRadius: '15px', borderTopRightRadius: '15px' }}>
                <h5 className="modal-title fw-bold">Create New Announcement</h5>
                <button type="button" className="btn-close btn-close-white" onClick={() => setShowModal(false)}></button>
              </div>
              <form onSubmit={handleSubmit}>
                <div className="modal-body p-4">
                  <div className="mb-3">
                    <label className="form-label fw-bold">Title</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      value={formData.title}
                      onChange={(e) => setFormData({...formData, title: e.target.value})}
                      required 
                      placeholder="e.g. Maintenance Scheduled"
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Type</label>
                    <select 
                      className="form-select" 
                      value={formData.type}
                      onChange={(e) => setFormData({...formData, type: e.target.value})}
                    >
                      <option value="info">Information (Blue)</option>
                      <option value="warning">Warning (Yellow)</option>
                      <option value="important">Important (Red)</option>
                    </select>
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Content</label>
                    <textarea 
                      className="form-control" 
                      rows="4" 
                      value={formData.content}
                      onChange={(e) => setFormData({...formData, content: e.target.value})}
                      required
                      placeholder="Enter the announcement details..."
                    ></textarea>
                  </div>
                  <div className="form-check form-switch">
                    <input 
                      className="form-check-input" 
                      type="checkbox" 
                      checked={formData.isActive}
                      onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                      id="isActive"
                    />
                    <label className="form-check-label" htmlFor="isActive">Active Immediately</label>
                  </div>
                </div>
                <div className="modal-footer border-0 p-4 pt-0">
                  <button type="button" className="btn btn-light px-4" onClick={() => setShowModal(false)}>Cancel</button>
                  <button type="submit" className="btn btn-warning text-white px-4 fw-bold" disabled={submitting}>
                    {submitting ? 'Creating...' : 'Create Announcement'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}

      <div className="row g-4">
        {loading ? (
          <div className="col-12 text-center py-5">
            <div className="spinner-border text-warning"></div>
          </div>
        ) : announcements.length > 0 ? (
          announcements.map(announcement => (
            <div key={announcement._id} className="col-md-6 col-lg-4">
              <div className="card h-100 border-0 shadow-sm" style={{ borderRadius: '15px', overflow: 'hidden' }}>
                <div className={`bg-${announcement.type === 'info' ? 'info' : announcement.type === 'warning' ? 'warning' : 'danger'} py-1`}></div>
                <div className="card-body p-4">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <span className={`badge bg-${announcement.type === 'info' ? 'info' : announcement.type === 'warning' ? 'warning' : 'danger'} text-uppercase`}>
                      {announcement.type}
                    </span>
                    <span className={`badge rounded-pill bg-${announcement.isActive ? 'success' : 'secondary'}`}>
                      {announcement.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <h5 className="card-title fw-bold mb-3">{announcement.title}</h5>
                  <p className="card-text text-muted small mb-0" style={{ minHeight: '60px' }}>{announcement.content}</p>
                </div>
                <div className="card-footer bg-light border-0 px-4 py-3 d-flex justify-content-between align-items-center">
                  <small className="text-muted">
                    <i className="far fa-calendar-alt me-1"></i>
                    {new Date(announcement.createdAt).toLocaleDateString()}
                  </small>
                  <div className="btn-group btn-group-sm">
                    <button className="btn btn-outline-danger border-0" onClick={() => handleDelete(announcement._id)}>
                      <i className="fas fa-trash-alt"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5 text-muted bg-light rounded-4">
            <i className="fas fa-bullhorn fs-1 mb-3 opacity-25"></i>
            <p>No announcements found. Create your first one!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminAnnouncements;
