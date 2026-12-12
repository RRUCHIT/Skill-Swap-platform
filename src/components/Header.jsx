import { Link, useNavigate } from 'react-router-dom';

const Header = ({ user, isAdmin, onLogout }) => {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top" style={{ background: 'linear-gradient(135deg, #f7f1e3 0%, #e8dcc6 100%)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)', borderBottom: '1px solid rgba(139, 69, 19, 0.1)', zIndex: 1030 }}>
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" style={{ fontSize: '1.5rem', color: '#8b4513' }}>
          <i className="fas fa-exchange-alt me-2" style={{ color: '#d4af37' }}></i>
          Skill Swap
        </Link>

        <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" style={{ boxShadow: 'none' }}>
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto">
            {user && (
              <>
                {!isAdmin && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link fw-medium px-3 py-2 rounded-3 mx-1 nav-hover" to="/dashboard" style={{ transition: 'all 0.3s ease', color: '#8b4513' }}>
                        <i className="fas fa-tachometer-alt me-2"></i>
                        Dashboard
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link fw-medium px-3 py-2 rounded-3 mx-1 nav-hover" to="/search" style={{ transition: 'all 0.3s ease', color: '#8b4513' }}>
                        <i className="fas fa-search me-2"></i>
                        Search
                      </Link>
                    </li>
                    <li className="nav-item">
                      <Link className="nav-link fw-medium px-3 py-2 rounded-3 mx-1 nav-hover" to="/swaps" style={{ transition: 'all 0.3s ease', color: '#8b4513' }}>
                        <i className="fas fa-handshake me-2"></i>
                        My Swaps
                      </Link>
                    </li>
                  </>
                )}
                {isAdmin && (
                  <li className="nav-item">
                    <Link className="nav-link fw-bold px-3 py-2 rounded-3 mx-1" to="/admin" style={{ background: 'rgba(139, 69, 19, 0.1)', color: '#8b4513', transition: 'all 0.3s ease' }}>
                      <i className="fas fa-cog me-2"></i>
                      Admin Panel
                    </Link>
                  </li>
                )}
              </>
            )}
          </ul>

          <ul className="navbar-nav">
            {user ? (
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle d-flex align-items-center fw-medium px-3 py-2 rounded-3" href="#" id="navbarDropdown" role="button" data-bs-toggle="dropdown" style={{ background: 'rgba(139, 69, 19, 0.1)', color: '#8b4513', transition: 'all 0.3s ease' }}>
                  {user.profilePhoto ? (
                    <img src={user.profilePhoto.startsWith('/uploads/') ? user.profilePhoto : `/uploads/${user.profilePhoto}`} alt="Profile" className="rounded-circle me-2" width="32" height="32" style={{ objectFit: 'cover', border: '2px solid rgba(139, 69, 19, 0.3)' }} />
                  ) : (
                    <i className="fas fa-user-circle me-2 fs-4" style={{ color: '#d4af37' }}></i>
                  )}
                  {user.name}
                </a>
                <ul className="dropdown-menu dropdown-menu-end shadow-lg border-0" style={{ borderRadius: '12px', background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(10px)' }}>
                  <li>
                    <Link className="dropdown-item py-2 px-3 rounded-3 mx-2 my-1" to="/profile" style={{ transition: 'all 0.3s ease' }}>
                      <i className="fas fa-user me-2 text-primary"></i>
                      My Profile
                    </Link>
                  </li>
                  <li><hr className="dropdown-divider mx-2" /></li>
                  <li>
                    <button onClick={onLogout} className="dropdown-item py-2 px-3 rounded-3 mx-2 my-1 border-0 bg-transparent w-100 text-start" style={{ transition: 'all 0.3s ease' }}>
                      <i className="fas fa-sign-out-alt me-2 text-danger"></i>
                      Logout
                    </button>
                  </li>
                </ul>
              </li>
            ) : (
              <>
                <li className="nav-item">
                  <Link className="nav-link fw-medium px-3 py-2 rounded-3 mx-1 nav-hover" to="/login" style={{ transition: 'all 0.3s ease', color: '#dc3545' }}>
                    <i className="fas fa-user-shield me-2"></i>
                    Admin Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link fw-medium px-3 py-2 rounded-3 mx-1 nav-hover" to="/login" style={{ transition: 'all 0.3s ease', color: '#8b4513' }}>
                    <i className="fas fa-sign-in-alt me-2"></i>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="btn btn-primary fw-bold px-4 py-2 ms-2 rounded-pill shadow-sm" to="/register">
                    <i className="fas fa-user-plus me-2"></i>
                    Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Header;
