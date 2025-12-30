const mongoose = require('mongoose');

/**
 * Feedback Schema
 * Defines the structure for student feedback documents in MongoDB
 * @field {String} name - Student's name (required, trimmed)
 * @field {String} message - Feedback message (required, trimmed)
 * @field {Date} createdAt - Timestamp when feedback was submitted
 */
const feedbackSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Name is required'],
            trim: true,
            minlength: [2, 'Name must be at least 2 characters long'],
            maxlength: [100, 'Name cannot exceed 100 characters']
        },
        message: {
            type: String,
            required: [true, 'Message is required'],
            trim: true,
            minlength: [5, 'Message must be at least 5 characters long'],
            maxlength: [1000, 'Message cannot exceed 1000 characters']
        }
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
    }
);

// Create and export the Feedback model
const Feedback = mongoose.model('Feedback', feedbackSchema);

module.exports = Feedback;
