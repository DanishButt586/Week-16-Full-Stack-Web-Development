import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

/**
 * API service for feedback operations
 * Provides reusable functions for communicating with the backend
 */
class FeedbackService {
    /**
     * Fetch all feedback entries from the database
     * @returns {Promise<Array>} Array of feedback objects
     */
    static async getAllFeedback() {
        try {
            const response = await axios.get(`${API_BASE_URL}/feedback`);
            return response.data;
        } catch (error) {
            console.error('Error fetching feedback:', error);
            throw this.handleError(error);
        }
    }

    /**
     * Submit new feedback to the database
     * @param {Object} feedbackData - Object containing name and message
     * @returns {Promise<Object>} Created feedback object
     */
    static async submitFeedback(feedbackData) {
        try {
            const response = await axios.post(`${API_BASE_URL}/feedback`, feedbackData);
            return response.data;
        } catch (error) {
            console.error('Error submitting feedback:', error);
            throw this.handleError(error);
        }
    }

    /**
     * Delete feedback by ID from the database
     * @param {string} feedbackId - ID of the feedback to delete
     * @returns {Promise<Object>} Response object
     */
    static async deleteFeedback(feedbackId) {
        try {
            const response = await axios.delete(`${API_BASE_URL}/feedback/${feedbackId}`);
            return response.data;
        } catch (error) {
            console.error('Error deleting feedback:', error);
            throw this.handleError(error);
        }
    }

    /**
     * Centralized error handler
     * @param {Error} error - Axios error object
     * @returns {Error} Processed error with user-friendly message
     */
    static handleError(error) {
        if (error.response) {
            // Server responded with error status
            return new Error(error.response.data.message || 'Server error occurred');
        } else if (error.request) {
            // Request made but no response received
            return new Error('Unable to connect to server. Please check your connection.');
        } else {
            // Something else happened
            return new Error('An unexpected error occurred');
        }
    }
}

export default FeedbackService;
