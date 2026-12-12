const express = require('express');
const mongoose = require('mongoose');
const { body, validationResult } = require('express-validator');
const SkillSwap = require('../models/SkillSwap');
const User = require('../models/User');
const Feedback = require('../models/Feedback');

const { requireApiAuth, checkBanned } = require('../middleware/auth');

const router = express.Router();

// Apply checkBanned to all swap routes
router.use(requireApiAuth);
router.use(checkBanned);

// Helper function to validate ObjectId
function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// GET /api/swaps - Get all swaps for current user
router.get('/', requireApiAuth, async (req, res) => {
  try {
    const userId = req.session.user.id;
    const { status = 'all', type = 'all', page = 1 } = req.query;
    const limit = 10;
    const skip = (page - 1) * limit;

    let query = {
      $or: [
        { requester: userId },
        { recipient: userId }
      ]
    };

    if (status !== 'all') query.status = status;

    if (type === 'incoming') {
      query = { recipient: userId };
      if (status !== 'all') query.status = status;
    } else if (type === 'outgoing') {
      query = { requester: userId };
      if (status !== 'all') query.status = status;
    }

    const swaps = await SkillSwap.find(query)
      .populate('requester', 'name profilePhoto')
      .populate('recipient', 'name profilePhoto')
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
        hasNext: page < totalPages,
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('API Swaps list error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/swaps - Create a new swap request
router.post('/', requireApiAuth, [
  body('recipientId').notEmpty(),
  body('skillOffered').notEmpty(),
  body('skillWanted').notEmpty()
], async (req, res) => {
  try {
    const { recipientId, skillOffered, skillWanted, message } = req.body;
    const requesterId = req.session.user.id;

    if (requesterId === recipientId) {
      return res.status(400).json({ success: false, message: 'Cannot swap with yourself' });
    }

    const swap = new SkillSwap({
      requester: requesterId,
      recipient: recipientId,
      skillsOffered: Array.isArray(skillOffered) ? skillOffered : [skillOffered],
      skillsWanted: Array.isArray(skillWanted) ? skillWanted : [skillWanted],
      message
    });

    await swap.save();
    res.status(201).json({ success: true, swap });
  } catch (error) {
    console.error('Create swap error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET /api/swaps/:id - View swap details
router.get('/:id', requireApiAuth, async (req, res) => {
  try {
    const swapId = req.params.id;
    if (!isValidObjectId(swapId)) {
      return res.status(400).json({ success: false, message: 'Invalid swap ID' });
    }

    const swap = await SkillSwap.findById(swapId)
      .populate('requester', 'name profilePhoto email')
      .populate('recipient', 'name profilePhoto email');

    if (!swap) {
      return res.status(404).json({ success: false, message: 'Swap not found' });
    }

    const userId = req.session.user.id;
    const isParticipant = swap.requester._id.toString() === userId ||
                         swap.recipient._id.toString() === userId;

    if (!isParticipant && req.session.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Access denied' });
    }

    let feedback = null;
    if (swap.status === 'completed') {
      feedback = await Feedback.find({ skillSwap: swap._id })
        .populate('reviewer', 'name profilePhoto')
        .populate('reviewee', 'name profilePhoto');
    }

    let canLeaveFeedback = false;
    if (swap.status === 'completed') {
      const feedbackCheck = await Feedback.canLeaveFeedback(swap._id, userId);
      canLeaveFeedback = feedbackCheck.canLeave;
    }

    res.json({
      success: true,
      swap,
      feedback,
      canLeaveFeedback,
      isRequester: swap.requester._id.toString() === userId,
      isRecipient: swap.recipient._id.toString() === userId
    });
  } catch (error) {
    console.error('API Swap details error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// POST /api/swaps/:id/accept
router.post('/:id/accept', requireApiAuth, async (req, res) => {
  try {
    const swap = await SkillSwap.findById(req.params.id)
      .populate('requester', 'name profilePhoto email')
      .populate('recipient', 'name profilePhoto email');
    if (!swap || swap.recipient._id.toString() !== req.session.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    await swap.updateStatus('accepted');
    res.json({ success: true, message: 'Swap accepted', swap });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to accept' });
  }
});

// POST /api/swaps/:id/reject
router.post('/:id/reject', requireApiAuth, async (req, res) => {
  try {
    const swap = await SkillSwap.findById(req.params.id)
      .populate('requester', 'name profilePhoto email')
      .populate('recipient', 'name profilePhoto email');
    if (!swap || swap.recipient._id.toString() !== req.session.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    await swap.updateStatus('rejected', req.body.reason);
    res.json({ success: true, message: 'Swap rejected', swap });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to reject' });
  }
});

// POST /api/swaps/:id/complete
router.post('/:id/complete', requireApiAuth, async (req, res) => {
  try {
    const swap = await SkillSwap.findById(req.params.id)
      .populate('requester', 'name profilePhoto email')
      .populate('recipient', 'name profilePhoto email');
    const userId = req.session.user.id;
    if (!swap || (swap.requester._id.toString() !== userId && swap.recipient._id.toString() !== userId)) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    await swap.updateStatus('completed');
    res.json({ success: true, message: 'Swap completed', swap });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to complete' });
  }
});

// POST /api/swaps/:id/cancel
router.post('/:id/cancel', requireApiAuth, async (req, res) => {
  try {
    const swap = await SkillSwap.findById(req.params.id)
      .populate('requester', 'name profilePhoto email')
      .populate('recipient', 'name profilePhoto email');
    if (!swap || swap.requester._id.toString() !== req.session.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized' });
    }
    await swap.updateStatus('cancelled');
    res.json({ success: true, message: 'Swap cancelled', swap });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to cancel' });
  }
});

// POST /api/swaps/:id/feedback
router.post('/:id/feedback', [
  body('rating').isInt({ min: 1, max: 5 }),
  body('comment').optional().trim().isLength({ max: 500 })
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });

    const swapId = req.params.id;
    const userId = req.session.user.id;
    const feedbackCheck = await Feedback.canLeaveFeedback(swapId, userId);
    
    if (!feedbackCheck.canLeave) {
      return res.status(400).json({ success: false, message: feedbackCheck.reason });
    }

    const swap = await SkillSwap.findById(swapId);
    const revieweeId = swap.requester.toString() === userId ? swap.recipient : swap.requester;

    const feedback = new Feedback({
      skillSwap: swapId,
      reviewer: userId,
      reviewee: revieweeId,
      rating: req.body.rating,
      comment: req.body.comment || ''
    });

    await feedback.save();
    res.json({ success: true, message: 'Feedback submitted' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Failed to submit feedback' });
  }
});

module.exports = router;
