import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const ProfileEdit = ({ currentUser, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    bio: '',
    skillsOffered: [],
    skillsWanted: [],
    availability: {
      weekdays: false,
      weekends: false,
      evenings: false
    },
    isPublic: true
  });
  const [profilePhoto, setProfilePhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get('/api/users/profile');
        if (response.data.success) {
          const { user: profile } = response.data;
          setFormData({
            name: profile.name || '',
            location: profile.location || '',
            bio: profile.bio || '',
            skillsOffered: profile.skillsOffered || [],
            skillsWanted: profile.skillsWanted || [],
            availability: {
              weekdays: profile.availability?.weekdays || false,
              weekends: profile.availability?.weekends || false,
              evenings: profile.availability?.evenings || false
            },
            isPublic: profile.isPublic ?? true
          });
          if (profile.profilePhoto) {
            setPhotoPreview(profile.profilePhoto.startsWith('/uploads/') ? profile.profilePhoto : `/uploads/${profile.profilePhoto}`);
          }
        }
      } catch (err) {
        setMessage({ type: 'danger', text: 'Failed to load profile data.' });
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (name.startsWith('availability.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        availability: { ...prev.availability, [field]: checked }
      }));
    } else if (type === 'checkbox' && name === 'isPublic') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSkillChange = (type, index, value) => {
    setFormData(prev => {
      const newSkills = [...prev[type]];
      newSkills[index] = value;
      return { ...prev, [type]: newSkills };
    });
  };

  const addSkill = (type) => {
    setFormData(prev => ({
      ...prev,
      [type]: [...prev[type], '']
    }));
  };

  const removeSkill = (type, index) => {
    setFormData(prev => ({
      ...prev,
      [type]: prev[type].filter((_, i) => i !== index)
    }));
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setProfilePhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => setPhotoPreview(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage({ type: '', text: '' });

    try {
      // First update basic profile info
      const response = await axios.put('/api/users/profile', formData);
      
      // Then upload photo if changed
      if (profilePhoto) {
        const photoData = new FormData();
        photoData.append('profilePhoto', profilePhoto);
        await axios.post('/api/users/profile/photo', photoData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
      }

      if (response.data.success) {
        setMessage({ type: 'success', text: 'Profile updated successfully!' });
        if (onUpdate) onUpdate(response.data.user);
      }
    } catch (err) {
      setMessage({ type: 'danger', text: err.response?.data?.message || 'Failed to update profile.' });
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card shadow-sm border-0">
            <div className="card-header bg-primary text-white p-3">
              <h3 className="mb-0">
                <i className="fas fa-user-edit me-2"></i>
                Edit My Profile
              </h3>
            </div>
            <div className="card-body p-4">
              {message.text && (
                <div className={`alert alert-${message.type} alert-dismissible fade show`} role="alert">
                  {message.text}
                  <button type="button" className="btn-close" onClick={() => setMessage({ type: '', text: '' })}></button>
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row mb-4">
                  <div className="col-md-3 text-center">
                    <div className="mb-3">
                      {photoPreview ? (
                        <img 
                          src={photoPreview} 
                          alt="Profile" 
                          className="rounded-circle img-fluid" 
                          width="120" 
                          height="120" 
                          style={{ objectFit: 'cover', border: '4px solid #e9ecef' }}
                        />
                      ) : (
                        <div className="bg-secondary text-white rounded-circle d-inline-flex align-items-center justify-content-center" style={{ width: '120px', height: '120px' }}>
                          <i className="fas fa-user fs-1"></i>
                        </div>
                      )}
                    </div>
                    <div className="mb-3 text-start">
                      <label htmlFor="profilePhoto" className="form-label small fw-bold">Profile Photo</label>
                      <input 
                        type="file" 
                        className="form-control form-control-sm" 
                        id="profilePhoto" 
                        accept="image/*"
                        onChange={handlePhotoChange}
                      />
                      <div className="form-text xsmall">Max size: 5MB. JPG, PNG, GIF</div>
                    </div>
                  </div>
                  
                  <div className="col-md-9">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label htmlFor="name" className="form-label fw-bold">Full Name *</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          id="name" 
                          name="name" 
                          value={formData.name} 
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label htmlFor="location" className="form-label fw-bold">Location</label>
                        <input 
                          type="text" 
                          className="form-control" 
                          id="location" 
                          name="location" 
                          value={formData.location} 
                          onChange={handleInputChange}
                          placeholder="City, Country" 
                        />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label htmlFor="bio" className="form-label fw-bold">Bio</label>
                      <textarea 
                        className="form-control" 
                        id="bio" 
                        name="bio" 
                        rows="3" 
                        value={formData.bio}
                        onChange={handleInputChange}
                        placeholder="Tell others about yourself..."
                      ></textarea>
                      <div className="form-text">Max 500 characters</div>
                    </div>
                  </div>
                </div>

                <div className="row mb-4">
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Skills I Can Teach</label>
                    <div className="border rounded p-3 bg-light">
                      {formData.skillsOffered.map((skill, index) => (
                        <div key={index} className="input-group mb-2">
                          <input 
                            type="text" 
                            className="form-control form-control-sm" 
                            value={skill} 
                            onChange={(e) => handleSkillChange('skillsOffered', index, e.target.value)}
                          />
                          <button 
                            type="button" 
                            className="btn btn-outline-danger btn-sm" 
                            onClick={() => removeSkill('skillsOffered', index)}
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      ))}
                      <button 
                        type="button" 
                        className="btn btn-outline-primary btn-sm mt-1" 
                        onClick={() => addSkill('skillsOffered')}
                      >
                        <i className="fas fa-plus me-1"></i>Add Skill
                      </button>
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Skills I Want to Learn</label>
                    <div className="border rounded p-3 bg-light">
                      {formData.skillsWanted.map((skill, index) => (
                        <div key={index} className="input-group mb-2">
                          <input 
                            type="text" 
                            className="form-control form-control-sm" 
                            value={skill} 
                            onChange={(e) => handleSkillChange('skillsWanted', index, e.target.value)}
                          />
                          <button 
                            type="button" 
                            className="btn btn-outline-danger btn-sm" 
                            onClick={() => removeSkill('skillsWanted', index)}
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      ))}
                      <button 
                        type="button" 
                        className="btn btn-outline-primary btn-sm mt-1" 
                        onClick={() => addSkill('skillsWanted')}
                      >
                        <i className="fas fa-plus me-1"></i>Add Skill
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="form-label fw-bold d-block">Availability</label>
                  <div className="row bg-light p-3 rounded border mx-0">
                    {['weekdays', 'weekends', 'evenings'].map(type => (
                      <div key={type} className="col-md-4">
                        <div className="form-check">
                          <input 
                            className="form-check-input" 
                            type="checkbox" 
                            id={type} 
                            name={`availability.${type}`}
                            checked={formData.availability[type]}
                            onChange={handleInputChange}
                          />
                          <label className="form-check-label text-capitalize" htmlFor={type}>
                            <i className={`fas fa-${type === 'evenings' ? 'moon' : 'calendar-alt'} me-1`}></i>
                            {type}
                          </label>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <div className="form-check form-switch p-3 border rounded bg-light">
                    <input 
                      className="form-check-input ms-0 me-2" 
                      type="checkbox" 
                      id="isPublic" 
                      name="isPublic"
                      checked={formData.isPublic}
                      onChange={handleInputChange}
                    />
                    <label className="form-check-label fw-bold" htmlFor="isPublic">
                      <i className="fas fa-globe me-1"></i> Make my profile public
                    </label>
                    <div className="form-text ms-4">When enabled, other users can find and view your profile</div>
                  </div>
                </div>

                <div className="d-flex gap-2 pt-3 border-top">
                  <button type="submit" className="btn btn-primary px-4" disabled={saving}>
                    {saving ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="fas fa-save me-2"></i>Save Changes
                      </>
                    )}
                  </button>
                  <Link to="/profile" className="btn btn-outline-secondary">
                    Cancel
                  </Link>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileEdit;
