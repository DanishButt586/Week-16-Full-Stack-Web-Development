import React, { useState, useEffect } from 'react';
import FeedbackForm from './components/FeedbackForm';
import FeedbackList from './components/FeedbackList';
import FeedbackService from './services/feedbackService';
import './App.css';

/**
 * Main App Component
 * Manages the state and orchestrates communication between components
 * Implements React hooks for state management and side effects
 */
function App() {
    const [feedbacks, setFeedbacks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    /**
     * Fetch all feedback when component mounts
     * Uses useEffect hook for side effects
     */
    useEffect(() => {
        fetchFeedbacks();
    }, []);

    /**
     * Fetch all feedback from the backend
     * Implements error handling with try-catch
     */
    const fetchFeedbacks = async () => {
        try {
            setLoading(true);
            setError('');
            const response = await FeedbackService.getAllFeedback();

            if (response.success) {
                setFeedbacks(response.data);
            }
        } catch (err) {
            setError(err.message);
            console.error('Error fetching feedback:', err);
        } finally {
            setLoading(false);
        }
    };

    /**
     * Handle new feedback submission
     * Updates local state and refreshes feedback list
     * @param {Object} feedbackData - Object containing name and message
     */
    const handleSubmitFeedback = async (feedbackData) => {
        try {
            const response = await FeedbackService.submitFeedback(feedbackData);

            if (response.success) {
                // Refresh feedback list to show new entry
                await fetchFeedbacks();
            }
        } catch (err) {
            throw err; // Re-throw to be handled by FeedbackForm
        }
    };

    /**
     * Handle feedback deletion
     * Removes feedback from database and updates UI
     * @param {string} feedbackId - ID of feedback to delete
     */
    const handleDeleteFeedback = async (feedbackId) => {
        if (!window.confirm('Are you sure you want to delete this feedback?')) {
            return;
        }

        try {
            const response = await FeedbackService.deleteFeedback(feedbackId);

            if (response.success) {
                // Refresh feedback list to remove deleted entry
                await fetchFeedbacks();
            }
        } catch (err) {
            setError(err.message);
            console.error('Error deleting feedback:', err);
        }
    };

    return (
        <div className="app">
            <header className="app-header">
                <div className="header-content">
                    <h1 className="app-title">Student Feedback Tracker</h1>
                    <p className="app-subtitle">Share your thoughts and read feedback from fellow students</p>
                </div>
            </header>

            <main className="app-main">
                <div className="container">
                    {error && (
                        <div className="global-error">
                            <p>{error}</p>
                            <button onClick={fetchFeedbacks} className="retry-btn">
                                Retry
                            </button>
                        </div>
                    )}

                    <FeedbackForm onSubmitSuccess={handleSubmitFeedback} />
                    <FeedbackList
                        feedbacks={feedbacks}
                        loading={loading}
                        onDelete={handleDeleteFeedback}
                    />
                </div>
            </main>

            <footer className="app-footer">
                <p>© 2025 Student Feedback Tracker - MERN Stack Application</p>
            </footer>
        </div>
    );
}

export default App;
