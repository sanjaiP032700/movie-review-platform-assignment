const Review = require('../models/reviewModel');

// Submit a review
exports.submitReview = async (req, res) => {
    const { userId, movieId, rating, reviewText } = req.body;

    try {
        const newReview = new Review({
            userId,
            movieId,
            rating,
            reviewText,
            timestamp: new Date()
        });

        await newReview.save();
        res.status(201).json({ message: 'Review submitted successfully', review: newReview });
    } catch (error) {
        res.status(500).json({ message: 'Error submitting review', error: error.message });
    }
};

// Get reviews for a specific movie
exports.getReviewsByMovie = async (req, res) => {
    const { movieId } = req.params;

    try {
        const reviews = await Review.find({ movieId });
        res.status(200).json(reviews);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving reviews', error: error.message });
    }
};