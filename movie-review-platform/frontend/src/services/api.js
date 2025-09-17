import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export const fetchReviews = async (movieId) => {
    try {
        const response = await axios.get(`${API_URL}/reviews/${movieId}`);
        return response.data;
    } catch (error) {
        console.error('Error fetching reviews:', error);
        throw error;
    }
};

export const submitReview = async (reviewData) => {
    try {
        const response = await axios.post(`${API_URL}/reviews`, reviewData);
        return response.data;
    } catch (error) {
        console.error('Error submitting review:', error);
        throw error;
    }
};