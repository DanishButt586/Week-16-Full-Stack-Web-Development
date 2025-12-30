const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

/**
 * @route   POST /api/feedback
 * @desc    Create a new feedback entry
 * @access  Public
 */
router.post('/', async (req, res) => {
    try {
        const { name, message } = req.body;

        // Validate input
        if (!name || !message) {
            return res.status(400).json({
                success: false,
                message: 'Please provide both name and message'
            });
        }

        // Create new feedback document
        const feedback = new Feedback({
            name,
            message
        });

        // Save to database
        const savedFeedback = await feedback.save();

        res.status(201).json({
            success: true,
            message: 'Feedback submitted successfully',
            data: savedFeedback
        });
    } catch (error) {
        console.error('Error saving feedback:', error);

        // Handle validation errors
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(err => err.message);
            return res.status(400).json({
                success: false,
                message: messages.join(', ')
            });
        }

        res.status(500).json({
            success: false,
            message: 'Server error. Unable to save feedback.'
        });
    }
});

/**
 * @route   GET /api/feedback
 * @desc    Get all feedback entries
 * @access  Public
 */
router.get('/', async (req, res) => {
    try {
        // Retrieve all feedback, sorted by most recent first
        const feedbacks = await Feedback.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: feedbacks.length,
            data: feedbacks
        });
    } catch (error) {
        console.error('Error fetching feedback:', error);
        res.status(500).json({
            success: false,
            message: 'Server error. Unable to fetch feedback.'
        });
    }
});

module.exports = router;
