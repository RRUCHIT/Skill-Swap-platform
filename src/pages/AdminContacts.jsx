import { useState, useEffect } from 'react';
import axios from 'axios';
import { useSearchParams } from 'react-router-dom';

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();

  const status = searchParams.get('status') || 'all';
  const page = searchParams.get('page') || '1';

  useEffect(() => {
    fetchContacts();
  }, [status, page]);

  const fetchContacts = async () => {
    setLoading(true);
    try {
      const response = await axios.get('/api/admin/contacts', {
        params: { status, page },
        withCredentials: true
      });
      if (response.data.success) {
        setContacts(response.data.contacts);
        setPagination(response.data.pagination);
      }
    } catch (err) {
      setError('Failed to fetch contact messages.');
    } finally {
      setLoading(false);
    }
  };

  const updateFilters = (newFilters) => {
    const params = new URLSearchParams(searchParams);
    Object.keys(newFilters).forEach(key => {
      if (newFilters[key]) params.set(key, newFilters[key]);
      else params.delete(key);
    });
    params.set('page', '1');
    setSearchParams(params);
  };

  return (
    <div className="container py-4 mt-4">
      <h2 className="fw-bold mb-4 text-info">
        <i className="fas fa-envelope me-2"></i>
        Contact Messages
      </h2>

      <div className="card border-0 shadow-sm mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-3">
              <select 
                className="form-select" 
                value={status}
                onChange={(e) => updateFilters({ status: e.target.value })}
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        {loading ? (
          <div className="col-12 text-center py-5">
            <div className="spinner-border text-info"></div>
          </div>
        ) : contacts.length > 0 ? (
          contacts.map(contact => (
            <div key={contact._id} className="col-12">
              <div className="card border-0 shadow-sm">
                <div className="card-body">
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <h5 className="mb-1 fw-bold">{contact.subject.toUpperCase()}</h5>
                      <p className="text-muted mb-0">From: {contact.name} ({contact.email})</p>
                    </div>
                    <span className={`badge bg-${contact.status === 'new' ? 'primary' : contact.status === 'read' ? 'secondary' : 'success'}`}>
                      {contact.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="card-text bg-light p-3 rounded">{contact.message}</p>
                  <div className="d-flex justify-content-between align-items-center mt-3">
                    <small className="text-muted">Received: {new Date(contact.createdAt).toLocaleString()}</small>
                    <div className="btn-group">
                      <button className="btn btn-sm btn-outline-info">Mark Read</button>
                      <button className="btn btn-sm btn-info text-white">Reply</button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="col-12 text-center py-5 text-muted">No messages found.</div>
        )}
      </div>

      {pagination.total > 1 && (
        <nav className="mt-4">
          <ul className="pagination justify-content-center">
            <li className={`page-item ${pagination.current === 1 ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => updateFilters({ page: (pagination.current - 1).toString() })}>Previous</button>
            </li>
            {[...Array(pagination.total)].map((_, idx) => (
              <li key={idx} className={`page-item ${pagination.current === idx + 1 ? 'active' : ''}`}>
                <button className="page-link" onClick={() => updateFilters({ page: (idx + 1).toString() })}>{idx + 1}</button>
              </li>
            ))}
            <li className={`page-item ${pagination.current === pagination.total ? 'disabled' : ''}`}>
              <button className="page-link" onClick={() => updateFilters({ page: (pagination.current + 1).toString() })}>Next</button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default AdminContacts;
