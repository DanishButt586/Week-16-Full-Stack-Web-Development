import React, { useState } from 'react';
import './FeedbackForm.css';

/**
 * FeedbackForm Component
 * Provides form interface for users to submit feedback
 * @param {Function} onSubmitSuccess - Callback function called after successful submission
 */
const FeedbackForm = ({ onSubmitSuccess }) => {
    const [formData, setFormData] = useState({
        name: '',
        message: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    /**
     * Handle input field changes
     * @param {Event} e - Input change event
     */
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
        // Clear messages when user starts typing
        setError('');
        setSuccess('');
    };

    /**
     * Validate form data before submission
     * @returns {boolean} True if valid, false otherwise
     */
    const validateForm = () => {
        if (!formData.name.trim()) {
            setError('Please enter your name');
            return false;
        }
        if (formData.name.trim().length < 2) {
            setError('Name must be at least 2 characters long');
            return false;
        }
        if (!formData.message.trim()) {
            setError('Please enter your feedback message');
            return false;
        }
        if (formData.message.trim().length < 5) {
            setError('Message must be at least 5 characters long');
            return false;
        }
        return true;
    };

    /**
     * Handle form submission
     * @param {Event} e - Form submit event
     */
    const handleSubmit = async (e) => {
        e.preventDefault();

        // Clear previous messages
        setError('');
        setSuccess('');

        // Validate form
        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            // Call parent's submit handler
            await onSubmitSuccess(formData);

            // Show success message
            setSuccess('Feedback submitted successfully!');

            // Clear form
            setFormData({
                name: '',
                message: ''
            });

            // Clear success message after 3 seconds
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.message || 'Failed to submit feedback. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="feedback-form-container">
            <h2 className="form-title">Submit Your Feedback</h2>

            {error && (
                <div className="alert alert-error">
                    {error}
                </div>
            )}

            {success && (
                <div className="alert alert-success">
                    {success}
                </div>
            )}

            <form onSubmit={handleSubmit} className="feedback-form">
                <div className="form-group">
                    <label htmlFor="name">Name</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        className="form-control"
                        disabled={loading}
                        maxLength={100}
                    />
                </div>

                <div className="form-group">
                    <label htmlFor="message">Feedback Message</label>
                    <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Share your thoughts..."
                        className="form-control"
                        rows="5"
                        disabled={loading}
                        maxLength={1000}
                    />
                    <small className="char-count">
                        {formData.message.length}/1000 characters
                    </small>
                </div>

                <button
                    type="submit"
                    className="btn-submit"
                    disabled={loading}
                >
                    {loading ? 'Submitting...' : 'Submit Feedback'}
                </button>
            </form>
        </div>
    );
};

export default FeedbackForm;
