import React from 'react';
import './FeedbackList.css';

/**
 * FeedbackList Component
 * Displays all submitted feedback in a clean, organized layout
 * @param {Array} feedbacks - Array of feedback objects
 * @param {boolean} loading - Loading state indicator
 * @param {Function} onDelete - Callback function for deleting feedback
 */
const FeedbackList = ({ feedbacks, loading, onDelete }) => {
    /**
     * Format date to readable string
     * @param {string} dateString - ISO date string
     * @returns {string} Formatted date
     */
    const formatDate = (dateString) => {
        const options = {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    if (loading) {
        return (
            <div className="feedback-list-container">
                <h2 className="list-title">Student Feedback</h2>
                <div className="loading-spinner">
                    <div className="spinner"></div>
                    <p>Loading feedback...</p>
                </div>
            </div>
        );
    }

    if (!feedbacks || feedbacks.length === 0) {
        return (
            <div className="feedback-list-container">
                <h2 className="list-title">Student Feedback</h2>
                <div className="no-feedback">
                    <svg
                        className="empty-icon"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                        />
                    </svg>
                    <p>No feedback yet. Be the first to share your thoughts!</p>
                </div>
            </div>
        );
    }

    return (
        <div className="feedback-list-container">
            <h2 className="list-title">
                Student Feedback
                <span className="feedback-count">({feedbacks.length})</span>
            </h2>

            <div className="feedback-grid">
                {feedbacks.map((feedback) => (
                    <div key={feedback._id} className="feedback-card">
                        <div className="feedback-header">
                            <div className="feedback-avatar">
                                {feedback.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="feedback-meta">
                                <h3 className="feedback-name">{feedback.name}</h3>
                                <span className="feedback-date">
                                    {formatDate(feedback.createdAt)}
                                </span>
                            </div>
                            <button
                                className="delete-btn"
                                onClick={() => onDelete(feedback._id)}
                                title="Delete feedback"
                                aria-label="Delete feedback"
                            >
                                <svg
                                    width="20"
                                    height="20"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                >
                                    <polyline points="3 6 5 6 21 6"></polyline>
                                    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                    <line x1="10" y1="11" x2="10" y2="17"></line>
                                    <line x1="14" y1="11" x2="14" y2="17"></line>
                                </svg>
                            </button>
                        </div>
                        <div className="feedback-body">
                            <p className="feedback-message">{feedback.message}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default FeedbackList;
