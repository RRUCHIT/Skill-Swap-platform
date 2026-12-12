// Middleware to check if user is authenticated via API
const requireApiAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  } else {
    return res.status(401).json({ 
      success: false, 
      message: 'Authentication required' 
    });
  }
};

// Middleware to check if user is admin
const requireAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.role === 'admin') {
    return next();
  } else {
    return res.status(403).json({ 
      success: false, 
      message: 'Admin access required' 
    });
  }
};

// Middleware to check if user is not banned
const checkBanned = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.isBanned) {
    req.session.destroy((err) => {
      if (err) {
        console.error('Session destruction error:', err);
      }
      return res.status(403).json({ 
        success: false, 
        message: 'Your account has been suspended. Please contact support.' 
      });
    });
  } else {
    return next();
  }
};

module.exports = {
  requireApiAuth,
  requireAdmin,
  checkBanned
};
