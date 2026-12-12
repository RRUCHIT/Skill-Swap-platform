const User = require('../models/User');
const SkillSwap = require('../models/SkillSwap');
const Announcement = require('../models/Announcement');
const Feedback = require('../models/Feedback');
const mongoose = require('mongoose');

// Helper function to validate ObjectId
function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}
const { validationResult } = require('express-validator');

// Get dashboard data
exports.getDashboard = async (req, res) => {
  try {
    const userId = req.session.user.id;
    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Get swap statistics
    const swapStats = {
      total: await SkillSwap.countDocuments({ $or: [{ requester: userId }, { recipient: userId }] }),
      pending: await SkillSwap.countDocuments({ 
        $or: [
          { requester: userId, status: 'pending' },
          { recipient: userId, status: 'pending' }
        ] 
      }),
      completed: await SkillSwap.countDocuments({ 
        $or: [
          { requester: userId, status: 'completed' },
          { recipient: userId, status: 'completed' }
        ] 
      })
    };

    // Get incoming requests
    const incomingRequests = await SkillSwap.find({ recipient: userId, status: 'pending' })
      .populate('requester', 'name profilePhoto')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get outgoing requests
    const outgoingRequests = await SkillSwap.find({ requester: userId, status: 'pending' })
      .populate('recipient', 'name profilePhoto')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get active announcements
    const announcements = await Announcement.find({ isActive: true })
      .sort({ createdAt: -1 })
      .limit(3);

    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        skillsOffered: user.skillsOffered,
        skillsWanted: user.skillsWanted,
        profilePhoto: user.profilePhoto
      },
      swapStats,
      incomingRequests,
      outgoingRequests,
      announcements
    });
  } catch (error) {
    console.error('API Dashboard error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get recent users
exports.getRecentUsers = async (req, res) => {
  try {
    const users = await User.find({ role: 'user', isBanned: false })
      .select('name profilePhoto skillsOffered rating')
      .sort({ createdAt: -1 })
      .limit(8);

    res.json({ success: true, users });
  } catch (error) {
    console.error('API Recent users error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Search users
exports.searchUsers = async (req, res) => {
  try {
    const { q, skill, page = 1 } = req.query;
    const limit = 12;
    const skip = (page - 1) * limit;

    let query = { role: 'user', isBanned: false };

    if (q) {
      query.$or = [
        { name: { $regex: q, $options: 'i' } },
        { bio: { $regex: q, $options: 'i' } }
      ];
    }

    if (skill) {
      query.skillsOffered = { $regex: skill, $options: 'i' };
    }

    const users = await User.find(query)
      .select('name profilePhoto skillsOffered bio rating')
      .sort({ rating: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      users,
      pagination: {
        total,
        pages: Math.ceil(total / limit),
        current: parseInt(page)
      }
    });
  } catch (error) {
    console.error('API Search error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Get profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
    
    // Get feedback for current user
    const feedback = await Feedback.find({ reviewee: user._id })
      .populate('reviewer', 'name profilePhoto')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get feedback stats
    const feedbackStats = await Feedback.getUserFeedbackStats(user._id);

    res.json({ success: true, user, feedback, feedbackStats, canSendRequest: false });
  } catch (error) {
    console.error('API Get profile error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// View public profile
exports.viewProfile = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ success: false, message: 'Invalid user ID' });
    }

    const user = await User.findById(req.params.id)
      .select('name profilePhoto bio skillsOffered skillsWanted rating createdAt');
    
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Get feedback for this user
    const feedback = await Feedback.find({ reviewee: user._id })
      .populate('reviewer', 'name profilePhoto')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get feedback stats
    const feedbackStats = await Feedback.getUserFeedbackStats(user._id);

    // Check if current user can send a swap request
    let canSendRequest = false;
    if (req.session.user && req.session.user.id !== user._id.toString()) {
      const existingSwap = await SkillSwap.findOne({
        $or: [
          { requester: req.session.user.id, recipient: user._id, status: { $in: ['pending', 'accepted'] } },
          { requester: user._id, recipient: req.session.user.id, status: { $in: ['pending', 'accepted'] } }
        ]
      });
      if (!existingSwap) {
        canSendRequest = true;
      }
    }

    res.json({ success: true, user, feedback, feedbackStats, canSendRequest });
  } catch (error) {
    console.error('API View profile error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update profile
exports.updateProfile = async (req, res) => {
  try {
    const { name, bio, skillsOffered, skillsWanted } = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.session.user.id,
      { 
        name, 
        bio, 
        skillsOffered: Array.isArray(skillsOffered) ? skillsOffered : skillsOffered.split(',').map(s => s.trim()),
        skillsWanted: Array.isArray(skillsWanted) ? skillsWanted : skillsWanted.split(',').map(s => s.trim())
      },
      { new: true, runValidators: true }
    );

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Update session data if name changed
    req.session.user.name = user.name;

    res.json({ success: true, user });
  } catch (error) {
    console.error('API Update profile error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// Update photo
exports.updatePhoto = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const photoPath = `/uploads/${req.file.filename}`;
    const user = await User.findByIdAndUpdate(
      req.session.user.id,
      { profilePhoto: photoPath },
      { new: true }
    );

    res.json({ success: true, profilePhoto: photoPath });
  } catch (error) {
    console.error('API Update photo error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
