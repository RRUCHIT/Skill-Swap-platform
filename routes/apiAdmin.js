const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const SkillSwap = require('../models/SkillSwap');
const Feedback = require('../models/Feedback');
const Announcement = require('../models/Announcement');
const Contact = require('../models/Contact');
const { requireApiAuth, requireAdmin } = require('../middleware/auth');

const router = express.Router();

// Apply auth and admin checks to all routes
router.use(requireApiAuth);
router.use(requireAdmin);

// GET /api/admin/stats - System statistics for dashboard
router.get('/stats', async (req, res) => {
  try {
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

    const statsArray = await Promise.all([
      User.countDocuments({ role: 'user' }),
      User.countDocuments({ isBanned: true }),
      SkillSwap.countDocuments(),
      SkillSwap.countDocuments({ status: 'pending' }),
      SkillSwap.countDocuments({ status: 'completed' }),
      Feedback.countDocuments(),
      Announcement.countDocuments({ isActive: true }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: 'new' }),
      User.countDocuments({ role: 'user', createdAt: { $gte: oneWeekAgo } })
    ]);

    const [totalUsers, bannedUsers, totalSwaps, pendingSwaps, completedSwaps, totalFeedback, activeAnnouncements, totalContacts, pendingContacts, newUsersThisWeek] = statsArray;

    // Get recent activity
    const recentUsers = await User.find({ role: 'user' })
      .select('name email createdAt isBanned')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentSwaps = await SkillSwap.find()
      .populate('requester', 'name')
      .populate('recipient', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    const recentFeedback = await Feedback.find()
      .populate('reviewer', 'name')
      .populate('reviewee', 'name')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalUsers,
        bannedUsers,
        totalSwaps,
        pendingSwaps,
        completedSwaps,
        totalFeedback,
        activeAnnouncements,
        totalContacts,
        pendingContacts,
        newUsersThisWeek
      },
      recentUsers,
      recentSwaps,
      recentFeedback
    });
  } catch (error) {
    console.error('API Admin stats error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/admin/users - List users with pagination and filters
router.get('/users', async (req, res) => {
  try {
    const { search, status = 'all', role = 'all', page = 1 } = req.query;
    const limit = 20;
    const skip = (page - 1) * limit;

    let query = {};
    if (role !== 'all') query.role = role;
    if (search && search.trim()) {
      query.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { email: { $regex: search.trim(), $options: 'i' } }
      ];
    }
    if (status === 'banned') query.isBanned = true;
    else if (status === 'active') query.isBanned = false;

    const users = await User.find(query)
      .select('name email createdAt isBanned role rating')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalUsers = await User.countDocuments(query);
    const totalPages = Math.ceil(totalUsers / limit);

    res.json({
      success: true,
      users,
      pagination: {
        current: parseInt(page),
        total: totalPages,
        totalItems: totalUsers
      }
    });
  } catch (error) {
    console.error('API Admin users error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/admin/users/:id/toggle-ban - Ban/Unban user
router.post('/users/:id/toggle-ban', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role === 'admin') {
      return res.status(400).json({ success: false, message: 'Invalid user' });
    }
    user.isBanned = !user.isBanned;
    await user.save();
    res.json({ success: true, message: `User ${user.isBanned ? 'banned' : 'unbanned'} successfully` });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/admin/swaps - List swaps with pagination and status filter
router.get('/swaps', async (req, res) => {
  try {
    const { status = 'all', page = 1 } = req.query;
    const limit = 20;
    const skip = (page - 1) * limit;

    let query = {};
    if (status !== 'all') query.status = status;

    const swaps = await SkillSwap.find(query)
      .populate('requester', 'name email')
      .populate('recipient', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalSwaps = await SkillSwap.countDocuments(query);
    const totalPages = Math.ceil(totalSwaps / limit);

    res.json({
      success: true,
      swaps,
      pagination: {
        current: parseInt(page),
        total: totalPages,
        totalItems: totalSwaps
      }
    });
  } catch (error) {
    console.error('API Admin swaps error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/admin/contacts - List contact messages
router.get('/contacts', async (req, res) => {
  try {
    const { status = 'all', page = 1 } = req.query;
    const limit = 20;
    const skip = (page - 1) * limit;

    let query = {};
    if (status !== 'all') query.status = status;

    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const totalContacts = await Contact.countDocuments(query);
    const totalPages = Math.ceil(totalContacts / limit);

    res.json({
      success: true,
      contacts,
      pagination: {
        current: parseInt(page),
        total: totalPages,
        totalItems: totalContacts
      }
    });
  } catch (error) {
    console.error('API Admin contacts error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/admin/announcements - List announcements
router.get('/announcements', async (req, res) => {
  try {
    const announcements = await Announcement.find()
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      announcements
    });
  } catch (error) {
    console.error('API Admin announcements error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/admin/announcements - Create new announcement
router.post('/announcements', [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('content').trim().notEmpty().withMessage('Content is required'),
  body('type').isIn(['info', 'warning', 'important']).withMessage('Invalid type')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() });
    }

    const { title, content, type, isActive } = req.body;
    const announcement = new Announcement({
      title,
      content,
      type,
      isActive: isActive !== undefined ? isActive : true,
      createdBy: req.session.user.id
    });

    await announcement.save();
    res.json({ success: true, announcement, message: 'Announcement created successfully' });
  } catch (error) {
    console.error('API Create announcement error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// DELETE /api/admin/announcements/:id - Delete announcement
router.delete('/announcements/:id', async (req, res) => {
  try {
    await Announcement.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Announcement deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;
