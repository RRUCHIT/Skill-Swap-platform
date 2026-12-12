const express = require('express');
const userController = require('../controllers/userController');
const { upload, handleUploadError } = require('../middleware/upload');
const { requireApiAuth } = require('../middleware/auth');

const router = express.Router();

// GET /api/users/dashboard
router.get('/dashboard', requireApiAuth, userController.getDashboard);

// GET /api/users/recent
router.get('/recent', userController.getRecentUsers);

// GET /api/users/search
router.get('/search', userController.searchUsers);

// GET /api/users/profile - Get current user's profile for editing
router.get('/profile', requireApiAuth, userController.getProfile);

// GET /api/users/profile/:id - View any user's public profile
router.get('/profile/:id', userController.viewProfile);

// PUT /api/users/profile - Update current user's profile
router.put('/profile', requireApiAuth, userController.updateProfile);

// POST /api/users/profile/photo - Update current user's profile photo
router.post('/profile/photo', requireApiAuth, upload.single('profilePhoto'), handleUploadError, userController.updatePhoto);

module.exports = router;
